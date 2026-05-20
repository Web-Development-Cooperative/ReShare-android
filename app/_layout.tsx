import { Stack, useRouter, useSegments } from 'expo-router';
import { Provider } from 'react-redux';

import { store } from '@/configuration/store/store';
import { getToken, TOKEN_KEY } from '@/shared/api';
import { useEffect } from 'react';

export default function RootLayout() {
	const router = useRouter();
	const segments = useSegments();

	useEffect(() => {
		getToken(TOKEN_KEY).then((token) => {
			const inAuth = segments[0] === '(auth)';

			if (!token && !inAuth) {
				router.replace('/(auth)/login');
			} else if (token && inAuth) {
				router.replace('/(main)');
			}
		});
	}, [segments]);

	return (
		<Provider store={store}>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(auth)" />
				<Stack.Screen name="(main)" />
			</Stack>
		</Provider>
	);
}
