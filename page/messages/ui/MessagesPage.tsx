import { Ionicons } from '@expo/vector-icons';
import {
	ActivityIndicator,
	FlatList,
	Image,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BASE, COLOR_BG } from '@/shared/assets/styles/color.styles';
import { InputBase } from '@/shared/ui/inputs';

import { useMessagesPage } from '../lib/useMessagesPage';
import type { ConversationDto } from '../model/messagesPage.types';

import { styles } from './MessagesPage.styles';

const MessagesPage = () => {
	const { conversations, isLoading, user, search, setSearch, openChat } =
		useMessagesPage();

	const renderItem = ({ item }: { item: ConversationDto }) => {
		const cp =
			item.counterparty ??
			item.participants.find((p) => p.id !== user?.id);

		const name = cp
			? `${cp.firstName} ${cp.lastName}`
			: 'Неизвестный пользователь';

		// const avatarSrc = cp?.avatarUrl ?? PLACEHOLDER_AVATAR;

		const time = item.lastMessageAt
			? new Date(item.lastMessageAt).toLocaleTimeString('ru-RU', {
					hour: '2-digit',
					minute: '2-digit',
				})
			: '';

		console.log(item.lastMessage, user?.firstName);

		return (
			<TouchableOpacity
				style={styles.chatRow}
				activeOpacity={0.7}
				onPress={() => openChat(item.id)}
			>
				{/* Avatar */}
				<View style={styles.avatarWrapper}>
					<Image
						// source={{ uri: avatarSrc }}
						source={require('@/shared/assets/images/react-logo.png')}
						style={styles.avatar}
						resizeMode="cover"
					/>
					<View style={styles.onlineDot} />
				</View>

				{/* Content */}
				<View style={styles.chatContent}>
					<Text style={styles.chatName} numberOfLines={1}>
						{name}
					</Text>
					{item.listing?.title ? (
						<Text style={styles.chatListing} numberOfLines={1}>
							{item.listing.title}
						</Text>
					) : item.lastMessage?.content ? (
						<Text style={styles.chatListing} numberOfLines={1}>
							{item.lastMessage.content}
						</Text>
					) : null}
				</View>

				{/* Meta: time + badge */}
				<View style={styles.chatMeta}>
					{!!time && <Text style={styles.chatTime}>{time}</Text>}
					{item.unreadCount > 0 && (
						<View style={styles.unreadBadge}>
							<Text style={styles.unreadText}>
								{item.unreadCount > 99
									? '99+'
									: item.unreadCount}
							</Text>
						</View>
					)}
				</View>
			</TouchableOpacity>
		);
	};

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>

			{/* Header */}
			<View style={styles.header}>
				<Ionicons
					name="chatbubbles-outline"
					size={22}
					color={COLOR_BASE['brand-default']}
				/>
				<Text style={styles.headerTitle}>Сообщения</Text>
			</View>

			{/* Search */}
			<View style={styles.searchWrapper}>
				<InputBase
					placeholder="Поиск по чатам"
					value={search}
					onChangeText={setSearch}
					leftIcon={
						<Ionicons
							name="search-outline"
							size={16}
							color={COLOR_BASE['black-50a']}
						/>
					}
				/>
			</View>

			{/* List */}
			{isLoading ? (
				<ActivityIndicator
					style={styles.loader}
					size="large"
					color={COLOR_BASE['brand-default']}
				/>
			) : (
				<FlatList
					style={styles.list}
					contentContainerStyle={
						conversations.length === 0
							? { flex: 1 }
							: styles.listContent
					}
					data={conversations}
					keyExtractor={(item) => item.id}
					renderItem={renderItem}
					ListEmptyComponent={
						<View style={styles.emptyWrapper}>
							<Ionicons
								name="chatbubble-ellipses-outline"
								size={48}
								color={COLOR_BASE['black-25a']}
							/>
							<Text style={styles.emptyText}>
								{search
									? 'Ничего не найдено'
									: 'У вас пока нет чатов'}
							</Text>
						</View>
					}
				/>
			)}
		</SafeAreaView>
	);
};

export { MessagesPage };
