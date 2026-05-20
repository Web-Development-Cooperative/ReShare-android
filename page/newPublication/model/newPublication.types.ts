import type { Dispatch, SetStateAction } from 'react';

type TransferType = 'Gift' | 'Exchange' | 'Charity';
type TransferMethod = 'InPerson' | 'Delivery' | 'Both';
type ItemCondition = 'New' | 'LikeNew' | 'Good' | 'Fair' | 'Poor';

type ListingFormData = {
	transferType: TransferType;
	photos: string[];
	title: string;
	categoryId: string;
	condition: ItemCondition;
	description: string;
	tags: string[];
	weightGrams: string;
	location: string;
	transferMethod: TransferMethod;
};

type Step = 1 | 2 | 3 | 4;

type StepProps = {
	formData: Partial<ListingFormData>;
	updateFormData: (
		key: keyof ListingFormData,
		value: string | string[] | null,
	) => void;
	errors: Partial<Record<keyof ListingFormData, string>>;
	setErrors: Dispatch<
		SetStateAction<Partial<Record<keyof ListingFormData, string>>>
	>;
};

export type {
	ItemCondition,
	ListingFormData,
	Step,
	StepProps,
	TransferMethod,
	TransferType,
};
