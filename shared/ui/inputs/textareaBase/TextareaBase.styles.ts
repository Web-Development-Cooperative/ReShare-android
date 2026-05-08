import {
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const textareaStyles = StyleSheet.create({
	wrapper: {
		flexDirection: 'column',
		gap: 4,
	},
	label: {
		fontSize: 14,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'].trim(),
	},
	// input style variants
	outline: {
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-input-outlined'],
	},
	shaded: {
		borderWidth: 1,
		borderColor: COLOR_BG['bg-input-shaded'],
		backgroundColor: COLOR_BG['bg-input-shaded'],
	},
	// state variants
	defaultState: {
		borderColor: COLOR_BORDER['border-default'],
	},
	focusedState: {
		borderColor: COLOR_BORDER['border-default-active'],
	},
	errorState: {
		borderColor: COLOR_BORDER['border-color-negative'],
		backgroundColor: COLOR_BG['bg-subtle-negative'],
	},
	warningState: {
		borderColor: COLOR_BORDER['border-color-warning'],
		backgroundColor: COLOR_BG['bg-subtle-warning'],
	},
	successState: {
		borderColor: COLOR_BORDER['border-color-success'],
		backgroundColor: COLOR_BG['bg-subtle-positive'],
	},
	disabledState: {
		backgroundColor: COLOR_BG['bg-input-disabled'],
		borderColor: COLOR_BORDER['border-default'],
		opacity: 0.6,
	},
	input: {
		paddingVertical: 8,
		paddingLeft: 16,
		paddingRight: 8,
		borderRadius: 6,
		fontSize: 14,
		color: COLOR_TEXT['text-primary'].trim(),
		textAlignVertical: 'top',
	},
	helper: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'].trim(),
	},
	helperError: { color: COLOR_TEXT['text-negative'].trim() },
	helperWarning: { color: COLOR_TEXT['text-warning'].trim() },
	helperSuccess: { color: COLOR_TEXT['text-positive'].trim() },
});
