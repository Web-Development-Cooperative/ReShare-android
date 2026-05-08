import type { FC } from 'react';
import type { AuthFormType, AuthFormValue } from './loginPage.types';

type LoginCardProps = {
	typeForm: AuthFormType;
	value: AuthFormValue;
	onChange: (field: string, text: string) => void;
	onSubmit: () => void;
	onToggleType: () => void;
};
type ILoginCard = FC<LoginCardProps>;

export type { ILoginCard };
