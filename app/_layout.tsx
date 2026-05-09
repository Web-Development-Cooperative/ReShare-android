import { Stack } from 'expo-router';
import { Provider } from 'react-redux';

import { store } from '@/configuration/store/store';

export default function RootLayout() {
	return (
		<Provider store={store}>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(auth)" />
				<Stack.Screen name="(main)" />
			</Stack>
		</Provider>
	);
}
