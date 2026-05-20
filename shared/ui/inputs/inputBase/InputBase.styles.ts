import {
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const inputStyles = StyleSheet.create({
	wrapper: {
		flexDirection: 'column',
		gap: 4,
	},
	label: {
		fontSize: 14,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'].trim(),
	},
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		paddingVertical: 8,
		paddingLeft: 16,
		paddingRight: 8,
		borderRadius: 8,
		borderWidth: 1,
	},
	// input styles
	outline: {
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-input-outlined'],
	},
	shaded: {
		borderColor: COLOR_BG['bg-input-shaded'],
		backgroundColor: COLOR_BG['bg-input-shaded'],
	},
	// state styles
	containerDefault: {
		borderColor: COLOR_BORDER['border-default'],
	},
	containerFocused: {
		borderColor: COLOR_BORDER['border-default-active'],
	},
	containerError: {
		borderColor: COLOR_BORDER['border-color-negative'],
		backgroundColor: COLOR_BG['bg-subtle-negative'],
	},
	containerWarning: {
		borderColor: COLOR_BORDER['border-color-warning'],
		backgroundColor: COLOR_BG['bg-subtle-warning'],
	},
	containerSuccess: {
		borderColor: COLOR_BORDER['border-color-success'],
		backgroundColor: COLOR_BG['bg-subtle-positive'],
	},
	containerDisabled: {
		backgroundColor: COLOR_BG['bg-input-disabled'],
		borderColor: COLOR_BORDER['border-default'],
		opacity: 0.6,
	},
	input: {
		flex: 1,
		minWidth: 0,
		paddingVertical: 0,
		fontSize: 14,
		color: COLOR_TEXT['text-primary'].trim(),
	},
	helper: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'].trim(),
	},
	helperError: {
		color: COLOR_TEXT['text-negative'].trim(),
	},
	helperWarning: {
		color: COLOR_TEXT['text-warning'].trim(),
	},
	helperSuccess: {
		color: COLOR_TEXT['text-positive'].trim(),
	},
});
