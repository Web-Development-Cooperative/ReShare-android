import { COLOR_BASE } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const ratingStyles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	stars: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 2,
	},
	textLarge: {
		fontSize: 24,
		fontWeight: '700',
		color: 'rgba(0,0,0,0.8)',
	},
	textMedium: {
		fontSize: 14,
		fontWeight: '600',
		color: 'rgba(0,0,0,0.8)',
	},
	textSmall: {
		fontSize: 12,
		fontWeight: '600',
		color: 'rgba(0,0,0,0.8)',
	},
	starFull: {
		color: COLOR_BASE['brand-default'],
	},
	starHollow: {
		color: 'rgba(0,0,0,0.2)',
	},
});

export const STAR_SIZE: Record<'large' | 'medium' | 'small', number> = {
	large: 20,
	medium: 16,
	small: 12,
};
