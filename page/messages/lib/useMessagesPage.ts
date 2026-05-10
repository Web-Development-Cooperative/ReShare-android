import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { useGetConversationsQuery } from '@/entities/messages';
import { useGetMyProfileQuery } from '@/entities/users';
import { MessageHub } from '@/shared/api/signalR/messageHub';

import type { MessageDto as SignalRMessageDto } from '@/shared/api/signalR/messageHub';

const useMessagesPage = () => {
	const router = useRouter();
	const [search, setSearch] = useState('');

	const {
		data: conversationsData,
		isLoading,
		refetch,
	} = useGetConversationsQuery({}, { refetchOnMountOrArgChange: true });
	const { data: user } = useGetMyProfileQuery();

	// SignalR: при получении любого нового сообщения — перезапрашиваем список
	// чтобы unreadCount и lastMessage всегда были актуальны с сервера
	const onMessage = useCallback(
		(_message: SignalRMessageDto) => {
			refetch();
		},
		[refetch],
	);

	useEffect(() => {
		const hub = MessageHub.getInstance();
		hub.start();

		hub.onMessageReceived(onMessage);

		return () => {
			hub.offHandler(
				'messagereceived',
				onMessage as (...args: unknown[]) => void,
			);
		};
	}, [onMessage]);

	const filtered = useMemo(() => {
		const conversations = conversationsData?.items ?? [];
		if (!search.trim()) return conversations;
		const q = search.trim().toLowerCase();
		return conversations.filter((c) => {
			const cp =
				c.counterparty ?? c.participants.find((p) => p.id !== user?.id);
			const fullName =
				`${cp?.firstName ?? ''} ${cp?.lastName ?? ''}`.toLowerCase();
			const listingTitle = (c.listing?.title ?? '').toLowerCase();
			return fullName.includes(q) || listingTitle.includes(q);
		});
	}, [conversationsData, search, user?.id]);

	const openChat = (conversationId: string) => {
		router.push({
			pathname: '/(main)/chat/[id]' as any,
			params: { id: conversationId },
		});
	};

	return {
		conversations: filtered,
		isLoading,
		user,
		search,
		setSearch,
		openChat,
	};
};

export { useMessagesPage };
