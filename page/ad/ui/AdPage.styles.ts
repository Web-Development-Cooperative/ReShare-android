import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
	},
	scroll: {
		flex: 1,
	},
	scrollContent: {
		paddingBottom: 32,
	},

	// Header
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderBottomWidth: 1,
		borderBottomColor: COLOR_BORDER['border-default'],
	},
	headerRight: {
		flexDirection: 'row',
		gap: 8,
	},
	headerBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},

	// Photos
	mainPhoto: {
		width: '100%',
		height: 260,
	},
	photoStrip: {
		paddingHorizontal: 16,
		paddingVertical: 10,
		gap: 8,
	},
	miniPhoto: {
		width: 64,
		height: 64,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},

	// Eco block
	ecoBlock: {
		marginHorizontal: 16,
		marginTop: 12,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-subtle-positive'],
		backgroundColor: COLOR_BG['bg-subtle-positive'],
		padding: 14,
		gap: 12,
	},
	ecoHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 10,
	},
	ecoIconWrapper: {
		width: 36,
		height: 36,
		borderRadius: 8,
		backgroundColor: COLOR_BASE['green-200'],
		alignItems: 'center',
		justifyContent: 'center',
	},
	ecoHeaderTexts: {
		gap: 2,
	},
	ecoTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: COLOR_BASE['green-600'],
	},
	ecoSubtitle: {
		fontSize: 12,
		color: COLOR_BASE['green-600'],
		opacity: 0.75,
	},
	ecoMetrics: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 12,
	},
	metricItem: {
		flex: 1,
		minWidth: '40%',
		gap: 2,
	},
	metricValue: {
		fontSize: 18,
		fontWeight: '700',
		color: COLOR_BASE['green-600'],
	},
	metricDesc: {
		fontSize: 12,
		color: COLOR_BASE['green-600'],
		opacity: 0.8,
	},

	// Main card
	card: {
		marginHorizontal: 16,
		marginTop: 14,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-surface-1'],
		padding: 16,
		gap: 14,
	},
	title: {
		fontSize: 20,
		fontWeight: '700',
		color: COLOR_TEXT['text-primary'],
	},

	// Tags
	tagsRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 6,
	},
	tag: {
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
	},

	// Section
	section: {
		gap: 4,
	},
	sectionTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'],
	},
	sectionText: {
		fontSize: 14,
		color: COLOR_TEXT['text-secondary'],
		lineHeight: 20,
	},

	// Author
	authorBlock: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		padding: 12,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-default'],
	},
	authorInfo: {
		flex: 1,
		gap: 4,
	},
	authorName: {
		fontSize: 14,
		fontWeight: '500',
		color: COLOR_TEXT['text-primary'],
	},
	authorMeta: {
		gap: 2,
	},
	authorMetaText: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'],
	},

	// Footer
	footerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		flexWrap: 'wrap',
	},
	footerText: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},
	dot: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},

	// Action buttons
	actionsRow: {
		gap: 8,
	},
	actionBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
	},
});

export { styles };
