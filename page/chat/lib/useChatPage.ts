import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { useAppDispatch } from '@/configuration/store/store';
import {
	messagesApi,
	useGetConversationsQuery,
	useGetMessagesQuery,
	useMarkAsReadMutation,
	useSendMessageMutation,
} from '@/entities/messages';
import { useGetMyProfileQuery, useGetUserProfileQuery } from '@/entities/users';
import { MessageHub } from '@/shared/api/signalR/messageHub';

import type { MessageDto as SignalRMessageDto } from '@/shared/api/signalR/messageHub';
import type { Message } from '../model/chatPage.types';

const useChatPage = () => {
	const { id: chatId } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();
	const dispatch = useAppDispatch();

	const [inputValue, setInputValue] = useState('');
	const pendingRef = useRef<Map<string, string>>(new Map());

	const { data: messagesData, isLoading } = useGetMessagesQuery(
		{ conversationId: chatId ?? '' },
		{ skip: !chatId, refetchOnMountOrArgChange: true },
	);

	const { data: allConversations } = useGetConversationsQuery(
		{},
		{ skip: !chatId },
	);

	const { data: myProfile } = useGetMyProfileQuery();

	const conversation = useMemo(
		() => allConversations?.items?.find((c) => c.id === chatId),
		[allConversations, chatId],
	);

	const otherParticipantId = useMemo(
		() =>
			conversation?.counterparty?.id ??
			conversation?.participants?.find((p) => p.id !== myProfile?.id)?.id,
		[conversation, myProfile?.id],
	);

	const { data: otherProfile } = useGetUserProfileQuery(
		otherParticipantId ?? '',
		{ skip: !otherParticipantId },
	);

	const [markAsRead] = useMarkAsReadMutation();
	const [sendMessage] = useSendMessageMutation();

	const listing = conversation?.listing?.title ?? '';

	const otherParticipant =
		conversation?.counterparty ??
		conversation?.participants?.find((p) => p.id !== myProfile?.id);

	// --- SignalR ---
	useEffect(() => {
		if (!chatId) return;
		const hub = MessageHub.getInstance();

		hub.start().then(() => {
			hub.joinConversation(chatId);
			markAsRead({ conversationId: chatId });
		});

		const onMessage = (message: SignalRMessageDto) => {
			if (message.conversationId !== chatId) return;

			dispatch(
				messagesApi.util.updateQueryData(
					'getMessages',
					{ conversationId: chatId },
					(draft) => {
						// Заменяем optimistic-запись реальной при echo
						const tempId = pendingRef.current.get(message.content);
						if (tempId && message.senderId === myProfile?.id) {
							const idx = draft.items.findIndex(
								(m) => m.id === tempId,
							);
							if (idx !== -1) {
								draft.items[idx] = {
									id: message.id,
									conversationId: message.conversationId,
									senderId: message.senderId,
									content: message.content,
									sentAt: message.createdAt,
									isRead: message.isRead,
								};
								pendingRef.current.delete(message.content);
								return;
							}
						}
						// Входящее сообщение — добавляем
						if (!draft.items.find((m) => m.id === message.id)) {
							draft.items.push({
								id: message.id,
								conversationId: message.conversationId,
								senderId: message.senderId,
								content: message.content,
								sentAt: message.createdAt,
								isRead: message.isRead,
							});
							if (message.senderId !== myProfile?.id) {
								markAsRead({ conversationId: chatId });
							}
						}
					},
				),
			);
		};

		hub.onMessageReceived(onMessage);

		return () => {
			hub.offHandler(
				'messagereceived',
				onMessage as (...args: unknown[]) => void,
			);
			hub.leaveConversation(chatId);
		};
	}, [chatId, dispatch, markAsRead, myProfile?.id]);

	// --- Messages list ---
	const messages: Message[] = useMemo(() => {
		const items = messagesData?.items ? [...messagesData.items] : [];
		items.sort(
			(a, b) =>
				new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime(),
		);
		return items.map((m) => ({
			id: m.id,
			senderId: m.senderId,
			senderName:
				m.senderId === myProfile?.id
					? 'Вы'
					: otherParticipant
						? `${otherParticipant.firstName} ${otherParticipant.lastName}`
						: 'Собеседник',
			senderAvatar:
				m.senderId === myProfile?.id
					? (myProfile?.avatarUrl ?? null)
					: (otherProfile?.avatarUrl ?? null),
			time: new Date(m.sentAt).toLocaleTimeString('ru-RU', {
				hour: '2-digit',
				minute: '2-digit',
			}),
			text: m.content,
			isOwn: m.senderId === myProfile?.id,
		}));
	}, [messagesData, myProfile, otherProfile, otherParticipant]);

	// --- Send ---
	const handleSend = useCallback(async () => {
		const content = inputValue.trim();
		if (!content || !chatId || !myProfile?.id) return;

		const tempId = `temp-${Date.now()}`;
		pendingRef.current.set(content, tempId);

		// Optimistic update
		dispatch(
			messagesApi.util.updateQueryData(
				'getMessages',
				{ conversationId: chatId },
				(draft) => {
					draft.items.push({
						id: tempId,
						conversationId: chatId,
						senderId: myProfile.id,
						content,
						sentAt: new Date().toISOString(),
						isRead: false,
					});
				},
			),
		);

		setInputValue('');

		try {
			const hub = MessageHub.getInstance();
			await hub.sendMessage(chatId, content);
			pendingRef.current.delete(content);
		} catch {
			// откат
			dispatch(
				messagesApi.util.updateQueryData(
					'getMessages',
					{ conversationId: chatId },
					(draft) => {
						const idx = draft.items.findIndex(
							(m) => m.id === tempId,
						);
						if (idx !== -1) draft.items.splice(idx, 1);
					},
				),
			);
			pendingRef.current.delete(content);
			setInputValue(content);
		}
	}, [chatId, inputValue, dispatch, myProfile]);

	const handleMarkRead = useCallback(() => {
		if (chatId) markAsRead({ conversationId: chatId });
	}, [chatId, markAsRead]);

	return {
		messages,
		isLoading,
		inputValue,
		setInputValue,
		handleSend,
		handleMarkRead,
		otherProfile,
		otherParticipant,
		listing,
		router,
	};
};

export { useChatPage };
