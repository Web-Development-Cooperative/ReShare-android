import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	title: {
		fontSize: 22,
		fontWeight: '700',
		color: COLOR_TEXT['text-black'],
	},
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

	description: {
		color: COLOR_TEXT['text-primary'],
		lineHeight: 22,
	},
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
});

export { styles };
