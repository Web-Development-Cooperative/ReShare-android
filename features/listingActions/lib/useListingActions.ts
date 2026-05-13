import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert } from 'react-native';

import { useUpdateListingStatusMutation } from '@/entities/listings';
import { useCreateConversationMutation } from '@/entities/messages';
import { ListingStatus } from '@/shared/api/generated/listings-api';
import { ActionButton } from '@/shared/ui/others';

import type { UseListingActionsProps } from '../model/listingActions.types';

const useListingActions = ({
	listingId,
	donorId,
	isOwner,
	handleStartEdit,
}: UseListingActionsProps) => {
	const router = useRouter();
	const [updateListingStatus] = useUpdateListingStatusMutation();
	const [createConversation, { isLoading: isCreatingChat }] =
		useCreateConversationMutation();

	const ownerButtons = useCallback(
		(): ActionButton[] => [
			{
				id: 1,
				color: 'brand',
				text: 'Снять с публикации',
				onPress: async () => {
					if (!listingId) return;
					try {
						await updateListingStatus({
							id: listingId,
							status: { status: ListingStatus.Reserved },
						}).unwrap();
						await updateListingStatus({
							id: listingId,
							status: { status: ListingStatus.Completed },
						}).unwrap();
						Alert.alert('Готово', 'Объявление снято с публикации!');
						router.back();
					} catch {
						Alert.alert('Ошибка', 'Не удалось снять объявление');
					}
				},
			},
			{
				id: 2,
				color: 'shaded',
				text: 'Редактировать',
				onPress: handleStartEdit,
			},
		],
		[listingId, updateListingStatus, router, handleStartEdit],
	);

	const buyerButtons = useCallback(
		(): ActionButton[] => [
			{
				id: 1,
				color: 'brand',
				text: isCreatingChat ? 'Создание...' : 'Написать сообщение',
				onPress: async () => {
					if (!donorId || !listingId) return;
					try {
						const result = await createConversation({
							recipientId: donorId,
							listingId,
						}).unwrap();
						router.push({
							pathname: '/(main)/chat/[id]',
							params: { id: result.conversationId },
						});
					} catch {
						Alert.alert('Ошибка', 'Не удалось создать чат');
					}
				},
			},
			{
				id: 2,
				color: 'shaded',
				text: 'Запросить бронь',
				onPress: () => Alert.alert('Скоро', 'Функция в разработке'),
			},
			{
				id: 3,
				color: 'shaded',
				text: 'Пожаловаться',
				onPress: () => Alert.alert('Скоро', 'Функция в разработке'),
			},
		],
		[donorId, listingId, isCreatingChat, createConversation, router],
	);

	return {
		buttons: isOwner ? ownerButtons() : buyerButtons(),
		isCreatingChat,
	};
};

export { useListingActions };
