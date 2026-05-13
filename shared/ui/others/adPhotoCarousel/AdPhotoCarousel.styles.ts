import { Dimensions, StyleSheet } from 'react-native';

import { COLOR_BASE } from '@/shared/assets/styles/color.styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const styles = StyleSheet.create({
	parent: {
		position: 'relative',
	},
	carouselPhoto: {
		width: SCREEN_WIDTH,
		height: 300,
	},
	photoPlaceholder: {
		backgroundColor: COLOR_BASE['black-15a'],
	},
	dotsRow: {
		position: 'absolute',
		bottom: 36,
		left: 0,
		right: 0,
		flexDirection: 'row',
		justifyContent: 'center',
		gap: 5,
	},
	dotIndicator: {
		width: 6,
		height: 6,
		borderRadius: 3,
		backgroundColor: 'rgba(255,255,255,0.5)',
	},
	dotIndicatorActive: {
		width: 18,
		backgroundColor: '#fff',
	},
	photoCounter: {
		position: 'absolute',
		bottom: 36,
		right: 14,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
		backgroundColor: 'rgba(0,0,0,0.45)',
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 12,
	},
	photoCounterText: {
		color: '#fff',
		fontSize: 12,
		fontWeight: '500',
	},
});

export { styles };
