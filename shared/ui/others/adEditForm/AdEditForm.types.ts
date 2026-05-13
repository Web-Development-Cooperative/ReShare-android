import type { CreateListingDto } from '@/shared/api/generated/listings-api';
import type { FC } from 'react';

type EditForm = Pick<CreateListingDto, 'title' | 'description' | 'city'> & {
	transferMethod: string;
	weightGrams: string;
};

type AdEditFormProps = {
	form: EditForm;
	errors: Partial<Record<keyof EditForm, string>>;
	isSaving: boolean;
	onChange: (field: keyof EditForm, value: string) => void;
};

type IAdEditForm = FC<AdEditFormProps>;

export type { EditForm, IAdEditForm };
