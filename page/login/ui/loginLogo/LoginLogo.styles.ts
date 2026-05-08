import { COLOR_BASE, COLOR_BG } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	logoBlock: {
		alignItems: 'center',
		gap: 10,
	},
	logoIconWrapper: {
		width: 60,
		height: 60,
		borderRadius: 16,
		backgroundColor: COLOR_BG['bg-color-positive'],
		justifyContent: 'center',
		alignItems: 'center',
	},
	logoText: {
		color: COLOR_BASE['deep-purple-blue'],
	},
});

export { styles };
