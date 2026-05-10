import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function MainLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: '#22C55E',
				tabBarInactiveTintColor: 'rgba(0,0,0,0.4)',
				tabBarStyle: {
					backgroundColor: '#FFFFFF',
					borderTopColor: 'rgba(0,0,0,0.1)',
					borderTopWidth: 1,
					height: 60,
					paddingBottom: 8,
				},
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: 'Объявления',
					headerShown: false,
					tabBarIcon: ({ color, size }) => (
						<Ionicons
							name="home-outline"
							size={size}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="newPublication"
				options={{
					title: 'Новое объявление',
					headerShown: false,
					tabBarIcon: ({ color, size }) => (
						<Ionicons
							name="add-circle-outline"
							size={size}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="messages"
				options={{
					title: 'Чаты',
					headerShown: false,
					tabBarIcon: ({ color, size }) => (
						<Ionicons
							name="chatbubble-outline"
							size={size}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="profile"
				options={{
					title: 'Профиль',
					headerShown: false,
					tabBarIcon: ({ color, size }) => (
						<Ionicons
							name="person-outline"
							size={size}
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="ad/[id]"
				options={{
					href: null,
					headerShown: false,
				}}
			/>
			<Tabs.Screen
				name="chat/[id]"
				options={{
					href: null,
					headerShown: false,
				}}
			/>
		</Tabs>
	);
}
