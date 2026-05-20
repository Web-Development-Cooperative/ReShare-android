import {
	COLOR_BASE,
	COLOR_BORDER,
	COLOR_BUTTON,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const toggleStyles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 16,
	},
	containerReversed: {
		flexDirection: 'row-reverse',
	},
	// Track
	trackLg: {
		width: 32,
		height: 20,
		borderRadius: 25,
		borderWidth: 1,
		justifyContent: 'center',
	},
	trackMd: {
		width: 28,
		height: 16,
		borderRadius: 25,
		borderWidth: 1,
		justifyContent: 'center',
	},
	trackOff: {
		backgroundColor: 'transparent',
		borderColor: COLOR_BORDER['border-default-contast'],
	},
	trackOn: {
		backgroundColor: COLOR_BASE['brand-default'],
		borderColor: COLOR_BASE['brand-default'],
	},
	trackError: {
		borderColor: COLOR_BORDER['border-color-negative'],
	},
	trackErrorOn: {
		backgroundColor: COLOR_BORDER['border-color-negative'],
		borderColor: COLOR_BORDER['border-color-negative'],
	},
	// Thumb
	thumbLg: {
		width: 16,
		height: 16,
		borderRadius: 8,
		position: 'absolute',
		top: 1,
		left: 1,
	},
	thumbMd: {
		width: 12,
		height: 12,
		borderRadius: 6,
		position: 'absolute',
		top: 1,
		left: 1,
	},
	thumbOff: {
		backgroundColor: COLOR_TEXT['text-primary'].trim(),
	},
	thumbOn: {
		backgroundColor: COLOR_BUTTON['button-primary-active'],
	},
	// Label
	label: {
		fontSize: 14,
		color: COLOR_TEXT['text-primary'].trim(),
	},
	disabled: {
		opacity: 0.5,
	},
});
