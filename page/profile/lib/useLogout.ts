import { useRouter } from 'expo-router';

import {
	deleteToken,
	REFRESH_TOKEN_KEY,
	TOKEN_KEY,
} from '@/shared/api/baseQueryWithAuth';

const useLogout = () => {
	const router = useRouter();

	const logout = async () => {
		await Promise.all([
			deleteToken(TOKEN_KEY),
			deleteToken(REFRESH_TOKEN_KEY),
		]);
		router.replace('/(auth)/login');
	};

	return logout;
};

export { useLogout };
