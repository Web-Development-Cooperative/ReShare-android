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
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '600',
		color: COLOR_TEXT['text-black'],
		marginLeft: 12,
	},

	// Search
	searchWrapper: {
		paddingHorizontal: 16,
		paddingVertical: 10,
		borderBottomWidth: 1,
		borderBottomColor: COLOR_BORDER['border-default'],
	},

	// List
	list: {
		flex: 1,
	},
	listContent: {
		paddingBottom: 20,
	},

	// Chat row
	chatRow: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
	},
	avatarWrapper: {
		position: 'relative',
		marginRight: 12,
	},
	avatar: {
		width: 48,
		height: 48,
		borderRadius: 10,
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
	onlineDot: {
		position: 'absolute',
		bottom: 0,
		right: 0,
		width: 12,
		height: 12,
		borderRadius: 6,
		backgroundColor: COLOR_BASE['brand-default'],
		borderWidth: 2,
		borderColor: COLOR_BG['bg-default'],
	},
	chatContent: {
		flex: 1,
		marginRight: 8,
	},
	chatName: {
		fontSize: 14,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'],
		marginBottom: 2,
	},
	chatListing: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},
	chatMeta: {
		alignItems: 'flex-end',
		gap: 4,
	},
	chatTime: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'],
	},
	unreadBadge: {
		minWidth: 20,
		height: 20,
		borderRadius: 10,
		backgroundColor: COLOR_BASE['brand-default'],
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 5,
	},
	unreadText: {
		fontSize: 11,
		fontWeight: '600',
		color: '#fff',
	},

	// Empty state
	emptyWrapper: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingTop: 80,
	},
	emptyText: {
		marginTop: 12,
		fontSize: 14,
		color: COLOR_TEXT['text-secondary'],
	},

	// Loader
	loader: {
		flex: 1,
		alignSelf: 'center',
	},
});

export { styles };
