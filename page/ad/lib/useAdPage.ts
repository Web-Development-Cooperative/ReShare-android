import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import {
	useGetListingQuery,
	useUpdateListingMutation,
	useUpdateListingStatusMutation,
} from '@/entities/listings';
import { useCreateConversationMutation } from '@/entities/messages';
import { useGetUserProfileQuery } from '@/entities/users';
import { getToken, TOKEN_KEY } from '@/shared/api';
import {
	ListingStatus,
	TransferMethod,
} from '@/shared/api/generated/listings-api';

import { metrics, PLACEHOLDER_IMG } from '../model/adPage.consts';

import type { EditFormData, SettingsButtonsType } from '../model/adPage.types';

const getMyId = async (): Promise<string | null> => {
	const token = await getToken(TOKEN_KEY);
	if (!token) return null;
	try {
		const base64Url = token.split('.')[1];
		const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
		const json = decodeURIComponent(
			atob(base64)
				.split('')
				.map(
					(c) =>
						'%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2),
				)
				.join(''),
		);
		return (
			JSON.parse(json)[
				'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
			] ?? null
		);
	} catch {
		return null;
	}
};

const useAdPage = () => {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();

	const [updateListingStatus] = useUpdateListingStatusMutation();
	const [updateListing, { isLoading: isSaving }] = useUpdateListingMutation();
	const [createConversation, { isLoading: isCreatingChat }] =
		useCreateConversationMutation();

	const [isEditMode, setIsEditMode] = useState(false);
	const [editForm, setEditForm] = useState<EditFormData>({
		title: '',
		description: '',
		transferMethod: '',
		city: '',
		weightGrams: '',
	});
	const [editErrors, setEditErrors] = useState<
		Partial<Record<keyof EditFormData, string>>
	>({});

	const { data, isLoading } = useGetListingQuery(id ?? '', {
		skip: !id,
		refetchOnMountOrArgChange: true,
	});

	const { data: donor } = useGetUserProfileQuery(data?.donor?.id ?? '', {
		skip: !data?.donor?.id,
		refetchOnMountOrArgChange: false,
	});

	// Определяем, моё ли объявление
	const [isMyAd, setIsMyAd] = useState(false);
	if (data?.donor?.id) {
		getMyId().then((myId) => {
			setIsMyAd(myId === data.donor.id);
		});
	}

	// --- Edit form ---
	const handleStartEdit = () => {
		setEditForm({
			title: data?.title ?? '',
			description: data?.description ?? '',
			transferMethod: data?.transferMethod ?? '',
			city: data?.location?.city ?? '',
			weightGrams:
				data?.weightGrams != null ? String(data.weightGrams) : '',
		});
		console.log(33);
		setEditErrors({});
		setIsEditMode(true);
	};

	const handleCancelEdit = () => {
		setIsEditMode(false);
		setEditErrors({});
	};

	const handleEditFormChange = (field: keyof EditFormData, value: string) => {
		setEditForm((prev) => ({ ...prev, [field]: value }));
		setEditErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const validateEdit = (): boolean => {
		const required: (keyof EditFormData)[] = [
			'title',
			'transferMethod',
			'city',
			'weightGrams',
		];
		const errors: Partial<Record<keyof EditFormData, string>> = {};
		required.forEach((key) => {
			if (!editForm[key]?.trim()) errors[key] = 'Обязательное поле';
		});
		setEditErrors(errors);
		return Object.keys(errors).length === 0;
	};

	const handleSaveEdit = async () => {
		if (!validateEdit() || !data || !id) return;
		try {
			await updateListing({
				id,
				data: {
					title: editForm.title,
					description: editForm.description,
					transferMethod: editForm.transferMethod as TransferMethod,
					city: editForm.city,
					categoryId: data.category?.id ?? '',
					condition: data.condition as any,
					transferType: data.transferType as any,
					weightGrams: editForm.weightGrams
						? +editForm.weightGrams
						: 0,
					district: data.location?.district ?? null,
					tags: data.tags ?? null,
				},
			}).unwrap();
			Alert.alert('Готово', 'Изменения сохранены!');
			setIsEditMode(false);
		} catch {
			Alert.alert('Ошибка', 'Не удалось сохранить изменения');
		}
	};

	// --- Settings buttons ---
	const settingsButtons: SettingsButtonsType = isMyAd
		? [
				{
					id: 1,
					color: 'brand',
					text: 'Снять с публикации',
					onPress: async () => {
						if (!id) return;
						try {
							await updateListingStatus({
								id,
								status: { status: ListingStatus.Reserved },
							}).unwrap();
							await updateListingStatus({
								id,
								status: { status: ListingStatus.Completed },
							}).unwrap();
							Alert.alert(
								'Готово',
								'Объявление снято с публикации!',
							);
							router.back();
						} catch {
							Alert.alert(
								'Ошибка',
								'Не удалось снять объявление',
							);
						}
					},
				},
				{
					id: 2,
					color: 'shaded',
					text: 'Редактировать',
					onPress: handleStartEdit,
				},
			]
		: [
				{
					id: 1,
					color: 'brand',
					text: isCreatingChat ? 'Создание...' : 'Написать сообщение',
					onPress: async () => {
						if (!data?.donor?.id || !data?.id) return;
						try {
							const result = await createConversation({
								recipientId: data.donor.id,
								listingId: data.id,
							}).unwrap();
							router.push({
								pathname: '/(main)/chat/[id]' as any,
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
					onPress: () => {},
				},
				{
					id: 3,
					color: 'shaded',
					text: 'Пожаловаться',
					onPress: () => {},
				},
			];

	// --- Eco metrics ---
	const allMetrics = metrics.map((m) => ({
		...m,
		value: String(
			(data as any)?.[m.id] != null ? (data as any)[m.id] : m.value,
		),
	}));

	const mainPhoto =
		data?.photos
			?.find((f) => f.displayOrder === 0)
			?.url.replace(
				'localhost',
				process.env.EXPO_PUBLIC_ADDRESS || '10.5.61.102',
			) ?? PLACEHOLDER_IMG;

	const otherPhotos: { id: string; url: string }[] =
		data?.photos
			?.filter((f) => f.displayOrder !== 0)
			.map((f) => ({
				id: String(f.displayOrder),
				url: f.url.replace(
					'localhost',
					process.env.EXPO_PUBLIC_ADDRESS || '10.5.61.102',
				),
			})) ?? [];

	const tags: { id: string; tag: string }[] = data?.tags?.length
		? data.tags.map((t) => ({ id: t, tag: t }))
		: [];

	return {
		ad: data,
		donor,
		isLoading,
		isSaving,
		settingsButtons,
		allMetrics,
		isEditMode,
		editForm,
		editErrors,
		mainPhoto,
		otherPhotos,
		tags,
		router,
		handleEditFormChange,
		handleSaveEdit,
		handleCancelEdit,
	};
};

export { useAdPage };
