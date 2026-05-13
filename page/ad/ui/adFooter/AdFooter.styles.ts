import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	footerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		flexWrap: 'wrap',
		paddingTop: 4,
	},
	footerText: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},
	footerDot: {
		fontSize: 13,
		color: COLOR_TEXT['text-secondary'],
	},
});

export { styles };
