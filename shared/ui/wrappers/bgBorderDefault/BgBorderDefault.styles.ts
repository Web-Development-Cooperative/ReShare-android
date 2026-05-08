import { COLOR_BG, COLOR_BORDER } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const bgBorderDefaultStyles = StyleSheet.create({
	base: {
		padding: 12,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},
	white: {
		backgroundColor: COLOR_BG['bg-default'],
	},
	'surface-1': {
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
});
