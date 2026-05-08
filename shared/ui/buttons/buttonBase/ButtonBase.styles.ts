import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_BUTTON,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const buttonStyles = StyleSheet.create({
	base: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 6,
		gap: 8,
	},
	// sizes
	large: {
		paddingVertical: 10,
		paddingHorizontal: 12,
	},
	small: {
		paddingVertical: 6,
		paddingHorizontal: 8,
	},
	// colors
	transparent: {
		backgroundColor: 'transparent',
	},
	transparentPressed: {
		backgroundColor: COLOR_BUTTON['button-secondary-hover'],
	},
	filled: {
		backgroundColor: COLOR_BUTTON['button-filled'],
	},
	filledPressed: {
		backgroundColor: COLOR_BUTTON['button-filled-hover'],
	},
	brand: {
		backgroundColor: COLOR_BUTTON['button-primary'],
	},
	brandPressed: {
		backgroundColor: COLOR_BUTTON['button-primary-hover'],
	},
	shaded: {
		backgroundColor: COLOR_BUTTON['button-shaded'],
	},
	shadedPressed: {
		backgroundColor: COLOR_BUTTON['button-shaded-hover'],
	},
	outline: {
		backgroundColor: COLOR_BG['bg-default'],
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},
	outlinePressed: {
		backgroundColor: COLOR_BUTTON['button-secondary-hover'],
	},
	// border modifier
	withBorder: {
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},
	// error state
	errorBorder: {
		borderWidth: 1,
		borderColor: COLOR_BASE['brand-default'],
	},
	// disabled
	disabled: {
		opacity: 0.5,
	},
});
