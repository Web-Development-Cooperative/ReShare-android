import { StyleSheet } from 'react-native';

import { COLOR_BASE, COLOR_TEXT } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		gap: 40,
		paddingTop: 24,
	},
	top: {
		alignItems: 'center',
		gap: 16,
	},
	checkmark: {
		width: 72,
		height: 72,
		borderRadius: 36,
		backgroundColor: COLOR_BASE['brand-default'],
		alignItems: 'center',
		justifyContent: 'center',
	},
	checkmarkText: {
		fontSize: 36,
		color: '#fff',
		fontWeight: '700',
	},
	topText: {
		alignItems: 'center',
		gap: 8,
	},
	title: {
		fontSize: 20,
		fontWeight: '700',
		color: COLOR_TEXT['text-primary'].trim(),
		textAlign: 'center',
	},
	subtitle: {
		textAlign: 'center',
		color: COLOR_TEXT['text-secondary'].trim(),
	},
	bottom: {
		alignItems: 'center',
		gap: 8,
	},
});

export { styles };
