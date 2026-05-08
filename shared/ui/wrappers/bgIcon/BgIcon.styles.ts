import { COLOR_BUTTON } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const bgIconStyles = StyleSheet.create({
	base: {
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 6,
		padding: 8,
		backgroundColor: COLOR_BUTTON['button-shaded'],
	},
});
