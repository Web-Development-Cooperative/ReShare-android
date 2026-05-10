import { useCallback, useState } from 'react';

import type { StepProps, TransferMethod } from '../model/newPublication.types';

const useRenderStepTwo = ({ updateFormData, setErrors }: StepProps) => {
	const [savedAddress, setSavedAddress] = useState(false);

	const toggleSavedAddress = useCallback(() => {
		setSavedAddress((prev) => !prev);
	}, []);

	const updateAddress = useCallback(
		(text: string) => {
			updateFormData('location', text);
			setErrors((prev) => ({ ...prev, location: undefined }));
		},
		[updateFormData, setErrors],
	);

	const toggleDeliveryType = useCallback(
		(value: TransferMethod) => {
			updateFormData('transferMethod', value);
			setErrors((prev) => ({ ...prev, transferMethod: undefined }));
		},
		[updateFormData, setErrors],
	);

	return {
		savedAddress,
		toggleSavedAddress,
		updateAddress,
		toggleDeliveryType,
	};
};

export { useRenderStepTwo };
