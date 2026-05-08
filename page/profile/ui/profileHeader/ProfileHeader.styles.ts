import { COLOR_BASE, COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	card: {
		gap: 16,

		padding: 16,
		marginHorizontal: 16,
		marginBottom: 24,
		borderRadius: 12,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.1,
		shadowRadius: 3,
		elevation: 2,
	},
	row: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
	info: { marginLeft: 16, flex: 1, gap: 6 },
	link: {
		color: COLOR_TEXT['text-colored-brand'],
		textDecorationLine: 'underline',
		marginTop: 4,
	},
	date: { color: COLOR_BASE['black-50a'], marginTop: 2 },
	actions: { flexDirection: 'row', gap: 10, alignItems: 'stretch' },
	btnEdit: {
		flex: 1,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		gap: 6,
	},
	btnTextEdit: { color: COLOR_TEXT['text-primary-inverse'] },
	btnShare: {
		paddingHorizontal: 12,
		justifyContent: 'center',
		alignItems: 'center',
		borderRadius: 10,
	},
});

export { styles };
