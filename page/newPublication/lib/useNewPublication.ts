import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import { useValidation } from '@/shared/lib/useValidation.hook';
import { STEP_SCHEMAS } from '../model/newPublication.consts';

import type { ListingFormData, Step } from '../model/newPublication.types';

const useNewPublication = () => {
	const router = useRouter();
	const [currentStep, setCurrentStep] = useState<Step>(1);
	const [formData, setFormData] = useState<Partial<ListingFormData>>({});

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
		if (!isValid) return;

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

	const handlePublish = useCallback(() => {
		const schema = STEP_SCHEMAS[currentStep];
		const isValid = validate(
			formData as ListingFormData & Record<string, unknown>,
			schema,
		);
		if (!isValid) return;
		// API call would be placed here
		setCurrentStep(4);
	}, [currentStep, formData, validate]);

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
