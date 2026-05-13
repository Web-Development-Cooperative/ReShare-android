import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: '#000',
	},
	scroll: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
	},
	scrollContent: {
		paddingBottom: 40,
	},
	contentCard: {
		backgroundColor: COLOR_BG['bg-default'],
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
		marginTop: -20,
		paddingHorizontal: 16,
		paddingTop: 20,
		paddingBottom: 8,
		gap: 14,
	},
});

export { styles };
