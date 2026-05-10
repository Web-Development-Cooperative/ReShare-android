import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const dropdownStyles = StyleSheet.create({
	wrapper: {
		position: 'relative',
	},
	panel: {
		position: 'absolute',
		top: '100%',
		left: 0,
		right: 0,
		zIndex: 100,
		backgroundColor: COLOR_BG['bg-default'],
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		borderRadius: 8,
		marginTop: 4,
		paddingVertical: 4,
		maxHeight: 220,
		overflow: 'hidden',
	},
	option: {
		paddingVertical: 10,
		paddingHorizontal: 16,
	},
	optionSelected: {
		backgroundColor: COLOR_BASE['brand-default'] + '22',
	},
	optionText: {
		fontSize: 14,
		color: COLOR_TEXT['text-primary'].trim(),
	},
	clearBtn: {
		paddingHorizontal: 8,
		paddingVertical: 4,
	},
	clearOverlay: {
		position: 'absolute',
		right: 2,
		top: 0,
		bottom: 0,
		justifyContent: 'center',
		paddingHorizontal: 8,
		zIndex: 10,
	},
	clearText: {
		fontSize: 14,
		color: COLOR_TEXT['text-secondary'].trim(),
	},
});
