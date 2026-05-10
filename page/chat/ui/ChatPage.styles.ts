import { StyleSheet } from 'react-native';

import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
	},

	// Header
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 12,
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
		gap: 10,
	},
	backBtn: {
		padding: 4,
	},
	headerAvatar: {
		width: 42,
		height: 42,
		borderRadius: 8,
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
	headerInfo: {
		flex: 1,
		gap: 2,
	},
	headerName: {
		fontSize: 14,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'],
	},
	headerSubject: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'],
	},
	headerBadge: {
		paddingHorizontal: 8,
		paddingVertical: 3,
		borderRadius: 8,
		backgroundColor: COLOR_BG['bg-subtle-positive'],
	},
	headerBadgeText: {
		fontSize: 12,
		fontWeight: '600',
		color: COLOR_BASE['green-600'],
	},

	// Messages list
	messagesList: {
		flex: 1,
	},
	messagesContent: {
		padding: 12,
		gap: 12,
	},

	// Message bubble
	msgRow: {
		flexDirection: 'row',
		alignItems: 'flex-end',
		gap: 8,
	},
	msgRowOwn: {
		flexDirection: 'row-reverse',
	},
	msgAvatar: {
		width: 32,
		height: 32,
		borderRadius: 6,
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
	msgBody: {
		flex: 1,
		maxWidth: '75%',
		gap: 2,
	},
	msgBodyOwn: {
		alignItems: 'flex-end',
	},
	msgHeader: {
		flexDirection: 'row',
		alignItems: 'baseline',
		gap: 6,
	},
	msgHeaderOwn: {
		flexDirection: 'row-reverse',
	},
	msgSender: {
		fontSize: 13,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'],
	},
	msgTime: {
		fontSize: 11,
		color: COLOR_TEXT['text-secondary'],
	},
	msgBubble: {
		backgroundColor: COLOR_BG['bg-surface-1'],
		borderRadius: 12,
		borderBottomLeftRadius: 2,
		paddingHorizontal: 12,
		paddingVertical: 8,
	},
	msgBubbleOwn: {
		backgroundColor: COLOR_BASE['green-200'],
		borderBottomLeftRadius: 12,
		borderBottomRightRadius: 2,
	},
	msgText: {
		fontSize: 14,
		color: COLOR_TEXT['text-primary'],
		lineHeight: 20,
	},

	// Footer / input
	footer: {
		borderTopWidth: 1,
		borderTopColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
		paddingHorizontal: 12,
		paddingVertical: 8,
		gap: 8,
	},
	inputRow: {
		flexDirection: 'row',
		alignItems: 'flex-end',
		gap: 8,
	},
	textInput: {
		flex: 1,
		minHeight: 40,
		maxHeight: 120,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		borderRadius: 12,
		paddingHorizontal: 12,
		paddingVertical: 8,
		fontSize: 14,
		color: COLOR_TEXT['text-primary'],
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
	sendBtn: {
		width: 40,
		height: 40,
		borderRadius: 12,
		backgroundColor: COLOR_BASE['brand-default'],
		alignItems: 'center',
		justifyContent: 'center',
	},
	sendBtnDisabled: {
		backgroundColor: COLOR_BASE['black-15a'],
	},

	// Loader / empty
	loader: {
		flex: 1,
		alignSelf: 'center',
	},
});

export { styles };
