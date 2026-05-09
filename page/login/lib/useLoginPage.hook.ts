import { useState } from 'react';

import { useLogin } from '@/features/login';
import { useRegistration } from '@/features/registration';

import type { AuthFormType } from '@/shared/ui/others';

const useLoginPage = () => {
	const [typeForm, setTypeForm] = useState<AuthFormType>('login');

	const loginFeature = useLogin();
	const registrationFeature = useRegistration();

	const toggleFormType = () => {
		setTypeForm((t) => (t === 'login' ? 'reg' : 'login'));
		loginFeature.reset();
		registrationFeature.reset();
	};

	const activeFeature =
		typeForm === 'login' ? loginFeature : registrationFeature;

	return {
		typeForm,
		value: activeFeature.value,
		errors: activeFeature.errors,
		isLoading: activeFeature.isLoading,
		handlers: {
			onChange: activeFeature.handleChange,
			onToggleType: toggleFormType,
			onSubmit: activeFeature.handleSubmit,
		},
	};
};

export { useLoginPage };
