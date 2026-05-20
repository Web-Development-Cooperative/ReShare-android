import type { AuthFormErrors } from '@/shared/ui/others/authForm/AuthForm.types';
import type { FC } from 'react';
import type { AuthFormType, AuthFormValue } from './loginPage.types';

type LoginCardProps = {
	typeForm: AuthFormType;
	value: AuthFormValue;
	errors?: AuthFormErrors;
	isLoading?: boolean;
	onChange: (field: string, text: string) => void;
	onSubmit: () => void;
	onToggleType: () => void;
};
type ILoginCard = FC<LoginCardProps>;

export type { ILoginCard };
