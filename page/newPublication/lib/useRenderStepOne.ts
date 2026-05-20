import * as ImagePicker from 'expo-image-picker';
import { useCallback } from 'react';
import { Alert } from 'react-native';

import { useGetCategoriesQuery } from '@/entities/listings';

import type {
	ItemCondition,
	StepProps,
	TransferType,
} from '../model/newPublication.types';

const useRenderStepOne = ({
	formData,
	updateFormData,
	setErrors,
}: StepProps) => {
	const { data: categories } = useGetCategoriesQuery();
	const optionsCategory =
		categories?.map((c) => ({ value: c.id, label: c.name })) ?? [];

	const updateType = useCallback(
		(type: TransferType) => {
			updateFormData('transferType', type);
			setErrors((prev) => ({ ...prev, transferType: undefined }));
		},
		[updateFormData, setErrors],
	);

	const addPhoto = useCallback(async () => {
		if ((formData.photos?.length ?? 0) >= 4) {
			Alert.alert('Максимум 4 фото на объявление');
			return;
		}

		const { status } =
			await ImagePicker.requestMediaLibraryPermissionsAsync();
		if (status !== 'granted') {
			Alert.alert(
				'Нет доступа',
				'Разрешите доступ к галерее в настройках',
			);
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsMultipleSelection: true,
			selectionLimit: 4 - (formData.photos?.length ?? 0),
			quality: 0.8,
		});

		if (result.canceled) return;

		const newUris = result.assets.map((a) => a.uri);
		updateFormData('photos', [...(formData.photos || []), ...newUris]);
		setErrors((prev) => ({ ...prev, photos: undefined }));
	}, [formData.photos, updateFormData, setErrors]);

	const removePhoto = useCallback(
		(index: number) => {
			const nextPhotos = (formData.photos || []).filter(
				(_, idx) => idx !== index,
			);
			updateFormData('photos', nextPhotos);
		},
		[formData.photos, updateFormData],
	);

	const updateTitle = useCallback(
		(text: string) => {
			updateFormData('title', text);
			setErrors((prev) => ({ ...prev, title: undefined }));
		},
		[updateFormData, setErrors],
	);

	const updateWeight = useCallback(
		(text: string) => {
			if (text !== '' && isNaN(+text)) return;
			updateFormData('weightGrams', text);
			setErrors((prev) => ({ ...prev, weightGrams: undefined }));
		},
		[updateFormData, setErrors],
	);

	const updateCategory = useCallback(
		(val: string) => {
			updateFormData('categoryId', val);
			setErrors((prev) => ({ ...prev, categoryId: undefined }));
		},
		[updateFormData, setErrors],
	);

	const updateCondition = useCallback(
		(val: string) => {
			updateFormData('condition', val as ItemCondition);
			setErrors((prev) => ({ ...prev, condition: undefined }));
		},
		[updateFormData, setErrors],
	);

	const updateDescription = useCallback(
		(text: string) => {
			updateFormData('description', text);
			setErrors((prev) => ({ ...prev, description: undefined }));
		},
		[updateFormData, setErrors],
	);

	const updateTags = useCallback(
		(text: string) => {
			const parsed =
				text.slice(-2) === ', ' ? text.slice(0, -2) : text;
			updateFormData(
				'tags',
				parsed.split(',').map((t) => t.trim()),
			);
		},
		[updateFormData],
	);

	return {
		optionsCategory,
		updateType,
		addPhoto,
		removePhoto,
		updateTitle,
		updateWeight,
		updateCategory,
		updateCondition,
		updateDescription,
		updateTags,
	};
};

export { useRenderStepOne };
