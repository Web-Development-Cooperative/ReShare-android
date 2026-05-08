import { COLOR_BASE } from '@/shared/assets/styles/color.styles';
import { FONTS } from '@/shared/assets/styles/fonts.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	text: {
		...FONTS['UI-text-14-reg'],
		color: COLOR_BASE['slate-grey'],
	},
});

export { styles };
