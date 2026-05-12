import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { Dimensions, StyleSheet } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: '#000',
	},
	scroll: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
	},
	scrollContent: {
		paddingBottom: 40,
	},

	// Photo carousel
	carouselPhoto: {
		width: SCREEN_WIDTH,
		height: 300,
	},
	photoPlaceholder: {
		backgroundColor: COLOR_BASE['black-15a'],
	},

	// Header overlay on photo
	headerOverlay: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingTop: 12,
		paddingBottom: 8,
	},
	headerRight: {
		flexDirection: 'row',
		gap: 8,
	},
	headerIconBtn: {
		width: 36,
		height: 36,
		borderRadius: 18,
		backgroundColor: 'rgba(0,0,0,0.35)',
		alignItems: 'center',
		justifyContent: 'center',
	},

	// Pagination dots
	dotsRow: {
		position: 'absolute',
		bottom: 10,
		left: 0,
		right: 0,
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 5,
	},
	dotIndicator: {
		width: 6,
		height: 6,
		borderRadius: 3,
		backgroundColor: 'rgba(255,255,255,0.5)',
	},
	dotIndicatorActive: {
		width: 18,
		backgroundColor: '#fff',
	},

	// Photo counter badge
	photoCounter: {
		position: 'absolute',
		bottom: 36,
		right: 14,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
		backgroundColor: 'rgba(0,0,0,0.45)',
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 12,
	},
	photoCounterText: {
		color: '#fff',
		fontSize: 12,
		fontWeight: '500',
	},

	// Content card (white block below photo)
	contentCard: {
		backgroundColor: COLOR_BG['bg-default'],
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
		marginTop: -20,
		paddingHorizontal: 16,
		paddingTop: 20,
		paddingBottom: 8,
		gap: 14,
	},

	title: {
		fontSize: 22,
		fontWeight: '700',
		color: COLOR_TEXT['text-black'],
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

	// Location
	locationRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	locationText: {
		color: COLOR_BASE['slate-grey'],
	},
	mapLink: {
		color: COLOR_TEXT['text-colored-brand'],
	},

	// Description
	description: {
		color: COLOR_TEXT['text-primary'],
		lineHeight: 22,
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

	// Eco block
	ecoBlock: {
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
	metricDesc: {
		fontSize: 12,
		color: COLOR_BASE['green-600'],
		opacity: 0.8,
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
		backgroundColor: COLOR_BG['bg-surface-1'],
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
		paddingTop: 4,
	},
	footerText: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},
	footerDot: {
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
