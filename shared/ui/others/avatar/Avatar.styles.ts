import { COLOR_BASE, COLOR_BORDER } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const AVATAR_SIZE: Record<string, number> = {
	huge: 96,
	'extra-large': 64,
	large: 48,
	medium: 32,
	small: 24,
	tiny: 16,
};

export const avatarStyles = StyleSheet.create({
	wrapper: {
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BASE['very-pale-blue'],
		overflow: 'hidden',
	},
	circle: {
		borderRadius: 9999,
	},
	square: {
		borderRadius: 6,
	},
	image: {
		width: '100%',
		height: '100%',
	},
	statusDot: {
		position: 'absolute',
		bottom: -4,
		right: -4,
		width: 10,
		height: 10,
		borderRadius: 5,
		backgroundColor: COLOR_BASE['brand-default'],
		borderWidth: 2,
		borderColor: '#FFFFFF',
	},
});
