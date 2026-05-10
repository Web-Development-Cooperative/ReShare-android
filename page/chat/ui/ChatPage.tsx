import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import {
	ActivityIndicator,
	FlatList,
	Image,
	KeyboardAvoidingView,
	Platform,
	StatusBar,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BASE, COLOR_BG } from '@/shared/assets/styles/color.styles';

import { useChatPage } from '../lib/useChatPage';
import { FALLBACK_NAME, FALLBACK_SUBJECT } from '../model/chatPage.consts';
import type { Message } from '../model/chatPage.types';

import { styles } from './ChatPage.styles';

const ChatPage = () => {
	const {
		messages,
		isLoading,
		inputValue,
		setInputValue,
		handleSend,
		handleMarkRead,
		otherProfile,
		otherParticipant,
		listing,
		router,
	} = useChatPage();

	const flatListRef = useRef<FlatList<Message>>(null);

	// Прокрутка вниз при появлении новых сообщений
	useEffect(() => {
		if (messages.length > 0) {
			setTimeout(
				() => flatListRef.current?.scrollToEnd({ animated: true }),
				100,
			);
		}
	}, [messages.length]);

	// Отмечаем прочитанным при открытии
	useEffect(() => {
		handleMarkRead();
	}, [handleMarkRead]);

	const otherName = otherParticipant
		? `${otherParticipant.firstName} ${otherParticipant.lastName}`
		: otherProfile
			? `${otherProfile.firstName} ${otherProfile.lastName}`
			: FALLBACK_NAME;

	const renderMessage = ({ item }: { item: Message }) => (
		<View style={[styles.msgRow, item.isOwn && styles.msgRowOwn]}>
			{/* Avatar */}
			{item.senderAvatar ? (
				<Image
					source={{ uri: item.senderAvatar }}
					style={styles.msgAvatar}
					resizeMode="cover"
				/>
			) : (
				<View style={styles.msgAvatar} />
			)}

			{/* Body */}
			<View style={[styles.msgBody, item.isOwn && styles.msgBodyOwn]}>
				<View
					style={[
						styles.msgHeader,
						item.isOwn && styles.msgHeaderOwn,
					]}
				>
					<Text style={styles.msgSender}>{item.senderName}</Text>
					<Text style={styles.msgTime}>{item.time}</Text>
				</View>
				<View
					style={[
						styles.msgBubble,
						item.isOwn && styles.msgBubbleOwn,
					]}
				>
					<Text style={styles.msgText}>{item.text}</Text>
				</View>
			</View>
		</View>
	);

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>

			{/* Header */}
			<View style={styles.header}>
				<TouchableOpacity
					style={styles.backBtn}
					onPress={() => router.back()}
				>
					<Ionicons name="arrow-back" size={22} color="#000" />
				</TouchableOpacity>

				{otherProfile?.avatarUrl ? (
					<Image
						source={{ uri: otherProfile.avatarUrl }}
						style={styles.headerAvatar}
						resizeMode="cover"
					/>
				) : (
					<View style={styles.headerAvatar} />
				)}

				<View style={styles.headerInfo}>
					<Text style={styles.headerName} numberOfLines={1}>
						{otherName}
					</Text>
					<Text style={styles.headerSubject} numberOfLines={1}>
						{listing || FALLBACK_SUBJECT}
					</Text>
				</View>

				<View style={styles.headerBadge}>
					<Text style={styles.headerBadgeText}>В сети</Text>
				</View>
			</View>

			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				keyboardVerticalOffset={0}
			>
				{/* Messages */}
				{isLoading ? (
					<ActivityIndicator
						style={styles.loader}
						size="large"
						color={COLOR_BASE['brand-default']}
					/>
				) : (
					<FlatList
						ref={flatListRef}
						style={styles.messagesList}
						contentContainerStyle={styles.messagesContent}
						data={messages}
						keyExtractor={(item) => item.id}
						renderItem={renderMessage}
						onContentSizeChange={() =>
							flatListRef.current?.scrollToEnd({
								animated: false,
							})
						}
					/>
				)}

				{/* Footer */}
				<View style={styles.footer}>
					<View style={styles.inputRow}>
						<TextInput
							style={styles.textInput}
							placeholder="Написать сообщение"
							placeholderTextColor="rgba(0,0,0,0.35)"
							value={inputValue}
							onChangeText={setInputValue}
							multiline
							returnKeyType="default"
						/>
						<TouchableOpacity
							style={[
								styles.sendBtn,
								!inputValue.trim() && styles.sendBtnDisabled,
							]}
							onPress={handleSend}
							disabled={!inputValue.trim()}
							activeOpacity={0.7}
						>
							<Ionicons name="arrow-up" size={20} color="#fff" />
						</TouchableOpacity>
					</View>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
};

export { ChatPage };
