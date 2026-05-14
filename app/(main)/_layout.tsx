import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
} from '@/shared/assets/styles/color.styles';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function MainLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: COLOR_BASE['brand-default'],
				tabBarInactiveTintColor: COLOR_BASE['black-50a'],
				tabBarStyle: {
					backgroundColor: COLOR_BG['bg-default'],
					borderTopColor: COLOR_BORDER['border-default'],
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
				name="ads/[id]"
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
