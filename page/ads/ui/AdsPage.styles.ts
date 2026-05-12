import { COLOR_BASE, COLOR_BG } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
		margin: 0,
		padding: 0,
	},
	container: { flex: 1, paddingHorizontal: 10 },

	resultsCount: {
		color: COLOR_BASE['black-50a'],
		marginBottom: 8,
	},
	loader: {
		flex: 1,
		alignSelf: 'center',
	},
});

export { styles };
