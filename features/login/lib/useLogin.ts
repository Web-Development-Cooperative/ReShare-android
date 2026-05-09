import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { useLoginMutation } from '@/entities/identity';

import type {
	AuthFormErrors,
	AuthFormValue,
} from '@/shared/ui/others/authForm/AuthForm.types';

const useLogin = () => {
	const [value, setValue] = useState<AuthFormValue>({});
	const [errors, setErrors] = useState<AuthFormErrors>({});

	const [login, { isLoading }] = useLoginMutation();

	const handleChange = (field: string, text: string) => {
		setValue((prev) => ({ ...prev, [field]: text }));
		setErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const validate = (): boolean => {
		const nextErrors: AuthFormErrors = {};

		if (!value.login?.trim()) {
			nextErrors.login = 'Введите логин или email';
		}
		if (!value.password?.trim()) {
			nextErrors.password = 'Введите пароль';
		}

		setErrors(nextErrors);
		return Object.keys(nextErrors).length === 0;
	};

	const handleSubmit = async () => {
		if (!validate()) return;

		try {
			await login({
				login: value.login!.trim(),
				password: value.password!.trim(),
			}).unwrap();

			router.replace('/');
		} catch (err: unknown) {
			console.log(err);
			const error = err as {
				status?: number;
				data?: { detail?: string; title?: string };
			};

			if (error?.status === 400 || error?.status === 401) {
				setErrors({ login: 'Неверный логин или пароль' });
			} else {
				Alert.alert(
					'Ошибка',
					error?.data?.detail ??
						error?.data?.title ??
						'Не удалось войти. Попробуйте позже.',
				);
			}
		}
	};

	const reset = () => {
		setValue({});
		setErrors({});
	};

	return { value, errors, isLoading, handleChange, handleSubmit, reset };
};

export { useLogin };
