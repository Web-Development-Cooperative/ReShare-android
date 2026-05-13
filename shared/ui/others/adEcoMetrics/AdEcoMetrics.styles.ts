import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	ecoBlock: {
		borderRadius: 12,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-subtle-positive'],
		backgroundColor: COLOR_BG['bg-subtle-positive'],
		padding: 14,
		gap: 12,
	},
	ecoHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 10,
	},
	ecoIconWrapper: {
		width: 36,
		height: 36,
		borderRadius: 8,
		backgroundColor: COLOR_BASE['green-200'],
		alignItems: 'center',
		justifyContent: 'center',
	},
	ecoHeaderTexts: {
		gap: 2,
	},
	ecoTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: COLOR_BASE['green-600'],
	},
	ecoSubtitle: {
		fontSize: 12,
		color: COLOR_BASE['green-600'],
		opacity: 0.75,
	},
	ecoMetrics: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 12,
	},
	metricItem: {
		flex: 1,
		minWidth: '40%',
		gap: 2,
	},
	metricDesc: {
		fontSize: 12,
		color: COLOR_BASE['green-600'],
		opacity: 0.8,
	},
});

export { styles };
