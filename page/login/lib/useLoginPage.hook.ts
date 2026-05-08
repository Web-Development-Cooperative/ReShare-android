import { router } from 'expo-router';
import { useState } from 'react';

const useLoginPage = () => {
	const [typeForm, setTypeForm] = useState<'login' | 'reg'>('login');
	const [value, setValue] = useState<{ [key: string]: string }>({});

	const handleChange = (field: string, text: string) => {
		setValue((prev) => ({ ...prev, [field]: text }));
	};

	const toggleFormType = () => {
		setTypeForm((t) => (t === 'login' ? 'reg' : 'login'));
	};

	const handleSubmit = () => {
		// Здесь будет вызов API логина/регистрации
		console.log('Submitting:', value);
		router.replace('/');
	};

	return {
		typeForm,
		value,
		handlers: {
			onChange: handleChange,
			onToggleType: toggleFormType,
			onSubmit: handleSubmit,
		},
	};
};

export { useLoginPage };
