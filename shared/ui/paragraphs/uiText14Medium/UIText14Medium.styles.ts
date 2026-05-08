import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { FONTS } from '@/shared/assets/styles/fonts.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	text: {
		...FONTS['UI-text-14-medium'],
		color: COLOR_TEXT['text-primary'],
	},
});

export { styles };
