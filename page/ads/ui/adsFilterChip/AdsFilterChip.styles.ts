import {
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	chip: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		backgroundColor: COLOR_BG['bg-default'],
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},
	chipActive: {
		backgroundColor: COLOR_BG['bg-color-positive'],
		borderColor: COLOR_BORDER['border-color-success'],
	},
	chipText: { color: COLOR_TEXT['text-primary'] },
	chipTextActive: { color: COLOR_TEXT['text-primary-on-color'] },
});

export { styles };
