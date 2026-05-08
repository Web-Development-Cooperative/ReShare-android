import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const radioStyles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'flex-start',
	},
	containerLg: {
		gap: 12,
	},
	containerMd: {
		gap: 8,
	},
	containerReversed: {
		flexDirection: 'row-reverse',
	},
	// Thumb (circle)
	thumbLg: {
		width: 20,
		height: 20,
		borderRadius: 10,
		marginTop: 2,
		borderWidth: 1,
	},
	thumbMd: {
		width: 16,
		height: 16,
		borderRadius: 8,
		marginTop: 4,
		borderWidth: 1,
	},
	thumbOff: {
		backgroundColor: 'transparent',
		borderColor: COLOR_BORDER['border-default-contast'],
	},
	thumbOn: {
		backgroundColor: COLOR_BASE['brand-default'],
		borderColor: COLOR_BASE['brand-default'],
		borderWidth: 6,
	},
	thumbError: {
		borderColor: COLOR_BORDER['border-color-negative'],
		backgroundColor: COLOR_BG['bg-subtle-negative'],
	},
	thumbErrorOn: {
		borderColor: COLOR_BORDER['border-color-negative'],
		borderWidth: 6,
		backgroundColor: COLOR_BG['bg-default'],
	},
	// Label + helper block
	labelHelper: {
		flexDirection: 'column',
		gap: 2,
	},
	label: {
		fontSize: 14,
		color: COLOR_TEXT['text-primary'].trim(),
	},
	helper: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'].trim(),
	},
	errorText: {
		fontSize: 12,
		color: COLOR_TEXT['text-negative'].trim(),
	},
	disabled: {
		opacity: 0.5,
	},
});
