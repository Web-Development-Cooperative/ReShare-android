import { useUpdateListingMutation } from '@/entities/listings';
import { useCallback, useEffect, useState } from 'react';
import { Alert } from 'react-native';

import type { EditFormData } from '@/page/ad/model/adPage.types';
import type { TransferMethod } from '@/shared/api/generated/listings-api';
import type { UseEditListingFormProps } from '../model/editListingForm.types';

const useEditListingForm = ({
	initialData,
	listingId,
	isEnabled,
}: UseEditListingFormProps) => {
	const [updateListing, { isLoading: isSaving }] = useUpdateListingMutation();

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

	const resetForm = useCallback(() => {
		if (!initialData) return;
		setEditForm({
			title: initialData.title ?? '',
			description: initialData.description ?? '',
			transferMethod: initialData.transferMethod ?? '',
			city: initialData?.location.city ?? '',
			weightGrams:
				initialData.weightGrams != null
					? String(initialData.weightGrams)
					: '',
		});
		setEditErrors({});
	}, [initialData]);

	const handleStartEdit = useCallback(() => {
		resetForm();
		setIsEditMode(true);
	}, [resetForm]);

	const handleCancelEdit = useCallback(() => {
		setIsEditMode(false);
		setEditErrors({});
	}, []);

	const handleEditFormChange = useCallback(
		(field: keyof EditFormData, value: string) => {
			setEditForm((prev) => ({ ...prev, [field]: value }));
			setEditErrors((prev) => ({ ...prev, [field]: undefined }));
		},
		[],
	);

	const validateEdit = useCallback((): boolean => {
		const required: (keyof EditFormData)[] = [
			'title',
			'transferMethod',
			'city',
			'weightGrams',
		];
		const errors: Partial<Record<keyof EditFormData, string>> = {};

		required.forEach((key) => {
			if (!editForm[key]?.trim()) {
				errors[key] = 'Обязательное поле';
			}
		});

		setEditErrors(errors);
		return Object.keys(errors).length === 0;
	}, [editForm]);

	const handleSaveEdit = useCallback(async () => {
		if (!validateEdit() || !initialData || !listingId) return;

		try {
			await updateListing({
				id: listingId,
				data: {
					title: editForm.title,
					description: editForm.description,
					transferMethod: editForm.transferMethod as TransferMethod,
					city: editForm.city,
					categoryId: initialData.category.id ?? '',
					condition: initialData.condition as any,
					transferType: initialData.transferType as any,
					weightGrams: editForm.weightGrams
						? +editForm.weightGrams
						: 0,
					district: initialData.location.district ?? null,
					tags: initialData.tags ?? null,
				},
			}).unwrap();

			Alert.alert('Готово', 'Изменения сохранены!');
			setIsEditMode(false);
		} catch {
			Alert.alert('Ошибка', 'Не удалось сохранить изменения');
		}
	}, [validateEdit, initialData, listingId, editForm, updateListing]);

	useEffect(() => {
		if (listingId) {
			setIsEditMode(false);
			setEditErrors({});
		}
	}, [listingId]);

	if (!isEnabled) {
		return {
			isEditMode: false,
			editForm: {} as EditFormData,
			editErrors: {},
			isSaving: false,
			handlers: {
				handleStartEdit: () => {},
				handleCancelEdit: () => {},
				handleEditFormChange: () => {},
				handleSaveEdit: async () => {},
			},
		};
	}

	return {
		isEditMode,
		editForm,
		editErrors,
		isSaving,
		handlers: {
			handleStartEdit,
			handleCancelEdit,
			handleEditFormChange,
			handleSaveEdit,
		},
	};
};

export { useEditListingForm };
