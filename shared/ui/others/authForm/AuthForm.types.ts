export type AuthFormType = 'login' | 'reg';

export interface AuthFormValue {
	login?: string;
	email?: string;
	password?: string;
	firstName?: string;
	lastName?: string;
	phone?: string;
}

export interface AuthFormErrors {
	login?: string;
	email?: string;
	password?: string;
	firstName?: string;
	lastName?: string;
	phone?: string;
}

export interface AuthFormProps {
	typeForm: AuthFormType;
	value?: AuthFormValue;
	errors?: AuthFormErrors;
	onChange?: (field: string, text: string) => void;
	onSubmit?: () => void;
}
