import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const paginationStyles = StyleSheet.create({
	wrapper: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
	},
	infoText: {
		fontSize: 14,
		fontWeight: '500',
		color: COLOR_TEXT['text-primary'].trim(),
	},
	pagination: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
	},
	pageBtn: {
		width: 36,
		height: 36,
	},
	dotsText: {
		fontSize: 14,
		color: COLOR_TEXT['text-secondary'].trim(),
		paddingHorizontal: 4,
	},
});
