import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

export const authFormStyles = StyleSheet.create({
	container: {
		alignSelf: 'center',
		width: '100%',
		maxWidth: 360,
		gap: 32,
	},
	textContent: {
		alignItems: 'center',
		gap: 8,
	},
	title: {
		fontSize: 24,
		fontWeight: '700',
		color: COLOR_TEXT['text-primary'].trim(),
		textAlign: 'center',
	},
	subtitle: {
		fontSize: 16,
		color: COLOR_TEXT['text-secondary'].trim(),
		textAlign: 'center',
		lineHeight: 22,
	},
	inputsContent: {
		gap: 16,
	},
	socialButtons: {
		gap: 16,
	},
	linkRow: {
		alignItems: 'center',
	},
	linkText: {
		fontSize: 14,
		color: COLOR_TEXT['text-colored-brand'].trim(),
	},
});
