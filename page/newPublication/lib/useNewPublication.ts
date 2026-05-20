import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { useUploadFileMutation } from '@/entities/files';
import {
	useAddListingPhotoMutation,
	useCreateListingMutation,
	useUpdateListingStatusMutation,
} from '@/entities/listings';
import { useValidation } from '@/shared/lib/useValidation.hook';
import { STEP_SCHEMAS } from '../model/newPublication.consts';

import type {
	CreateListingDto,
	ListingStatus,
} from '@/shared/api/generated/listings-api';
import type { ListingFormData, Step } from '../model/newPublication.types';

const useNewPublication = () => {
	const router = useRouter();
	const [currentStep, setCurrentStep] = useState<Step>(1);
	const [formData, setFormData] = useState<Partial<ListingFormData>>({});
	const [isPublishing, setIsPublishing] = useState(false);

	const [createListing] = useCreateListingMutation();
	const [updateListingStatus] = useUpdateListingStatusMutation();
	const [addListingPhoto] = useAddListingPhotoMutation();
	const [uploadFile] = useUploadFileMutation();

	const { errors, validate, setErrors } = useValidation<
		ListingFormData & Record<string, unknown>
	>(STEP_SCHEMAS[1]);

	const updateFormData = useCallback(
		(key: keyof ListingFormData, value: string | string[] | null) => {
			setFormData((prev) => ({ ...prev, [key]: value }));
		},
		[],
	);

	const handleNext = useCallback(() => {
		const schema = STEP_SCHEMAS[currentStep];
		const isValid = validate(
			formData as ListingFormData & Record<string, unknown>,
			schema,
		);
		if (!isValid) {
			Alert.alert(
				'Ошибка',
				'Пожалуйста, заполните все обязательные поля',
			);
			return;
		}

		if (currentStep < 4) {
			setCurrentStep((prev) => (prev + 1) as Step);
		}
	}, [currentStep, formData, validate]);

	const handleBack = useCallback(() => {
		if (currentStep > 1) {
			setCurrentStep((prev) => (prev - 1) as Step);
			setErrors({});
		}
	}, [currentStep, setErrors]);

	const handlePublish = useCallback(async () => {
		const schema = STEP_SCHEMAS[currentStep];
		const isValid = validate(
			formData as ListingFormData & Record<string, unknown>,
			schema,
		);
		if (!isValid) {
			Alert.alert(
				'Ошибка',
				'Пожалуйста, заполните все обязательные поля',
			);
			return;
		}

		setIsPublishing(true);

		try {
			const dto: CreateListingDto = {
				title: formData.title || '',
				description: formData.description || '',
				categoryId: formData.categoryId || '',
				condition: formData.condition as CreateListingDto['condition'],
				transferType:
					formData.transferType as CreateListingDto['transferType'],
				transferMethod:
					formData.transferMethod as CreateListingDto['transferMethod'],
				city:
					formData.location?.split(',')[0]?.trim() ||
					formData.location ||
					'',
				weightGrams: formData.weightGrams
					? Math.round(+formData.weightGrams * 1000)
					: 0,
				tags: formData.tags?.filter(Boolean) || [],
			};

			const { id } = await createListing(dto).unwrap();

			if (formData.photos && formData.photos.length > 0) {
				const uploadResults = await Promise.allSettled(
					formData.photos.map(async (uri, index) => {
						const filename =
							uri.split('/').pop() ?? `photo_${index}.jpg`;
						const match = /\.(\w+)$/.exec(filename);
						const mimeType = match
							? `image/${match[1]}`
							: 'image/jpeg';

						const photoForm = new FormData();
						photoForm.append('file', {
							uri,
							name: filename,
							type: mimeType,
						} as unknown as Blob);

						const { url } = await uploadFile(photoForm).unwrap();

						await addListingPhoto({
							id,
							photo: { url, displayOrder: index },
						}).unwrap();
					}),
				);

				const failed = uploadResults.filter(
					(r) => r.status === 'rejected',
				);
				if (failed.length > 0) {
					Alert.alert(
						'Предупреждение',
						`${failed.length} фото не удалось загрузить. Объявление будет опубликовано без них.`,
					);
				}
			}

			await updateListingStatus({
				id,
				status: { status: 'Active' as ListingStatus },
			}).unwrap();

			setCurrentStep(4);
		} catch (e: unknown) {
			const message =
				e &&
				typeof e === 'object' &&
				'data' in e &&
				e.data &&
				typeof e.data === 'object' &&
				'detail' in e.data &&
				typeof (e.data as Record<string, unknown>).detail === 'string'
					? (e.data as Record<string, string>).detail
					: 'Не удалось опубликовать объявление. Попробуйте ещё раз.';

			Alert.alert('Ошибка', message);
		} finally {
			setIsPublishing(false);
		}
	}, [
		currentStep,
		formData,
		validate,
		createListing,
		uploadFile,
		addListingPhoto,
		updateListingStatus,
	]);

	const handleCreateAnother = useCallback(() => {
		setFormData({});
		setErrors({});
		setCurrentStep(1);
	}, [setErrors]);

	const handleGoAll = useCallback(() => {
		setFormData({});
		setErrors({});
		setCurrentStep(1);
		router.back();
	}, [setErrors, router]);

	return {
		currentStep,
		formData,
		errors: errors as Partial<Record<keyof ListingFormData, string>>,
		updateFormData,
		isPublishing,
		handleNext,
		handleBack,
		handlePublish,
		handleCreateAnother,
		handleGoAll,
		setErrors: setErrors as React.Dispatch<
			React.SetStateAction<Partial<Record<keyof ListingFormData, string>>>
		>,
		router,
	};
};

export { useNewPublication };
