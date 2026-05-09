import { router } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { useRegisterMutation } from '@/entities/identity';
import { UserRole } from '@/shared/api/generated/identity-api';

import type {
	AuthFormErrors,
	AuthFormValue,
} from '@/shared/ui/others/authForm/AuthForm.types';

interface UseRegistrationOptions {
	onSuccess?: () => void;
}

const useRegistration = ({ onSuccess }: UseRegistrationOptions = {}) => {
	const [value, setValue] = useState<AuthFormValue>({});
	const [errors, setErrors] = useState<AuthFormErrors>({});

	const [register, { isLoading }] = useRegisterMutation();

	const handleChange = (field: string, text: string) => {
		setValue((prev) => ({ ...prev, [field]: text }));
		setErrors((prev) => ({ ...prev, [field]: undefined }));
	};

	const validate = (): boolean => {
		const nextErrors: AuthFormErrors = {};

		if (!value.email?.trim()) {
			nextErrors.email = 'Введите email';
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) {
			nextErrors.email = 'Некорректный email';
		}
		if (!value.firstName?.trim()) {
			nextErrors.firstName = 'Введите имя';
		}
		if (!value.lastName?.trim()) {
			nextErrors.lastName = 'Введите фамилию';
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
			await register({
				email: value.email!.trim(),
				password: value.password!.trim(),
				firstName: value.firstName!.trim(),
				lastName: value.lastName!.trim(),
				phone: value.phone?.trim() || null,
				role: UserRole.Donor,
			}).unwrap();

			router.replace('/');
		} catch (err: unknown) {
			console.log(err);
			const error = err as {
				status?: number;
				data?: { detail?: string; title?: string };
			};

			if (error?.status === 400) {
				setErrors({
					email: error?.data?.detail ?? 'Пользователь уже существует',
				});
			} else {
				Alert.alert(
					'Ошибка',
					error?.data?.detail ??
						error?.data?.title ??
						'Не удалось зарегистрироваться. Попробуйте позже.',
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

export { useRegistration };
