import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	footerText: {
		textAlign: 'center',
		alignSelf: 'center',
		color: COLOR_TEXT['text-secondary'],
		lineHeight: 20,
		maxWidth: 320,
	},
	footerLink: {
		color: COLOR_TEXT['text-colored-brand'],
		textDecorationLine: 'underline',
	},
});

export { styles };
