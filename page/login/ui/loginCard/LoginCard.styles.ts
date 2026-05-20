import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	card: {
		backgroundColor: COLOR_BG['bg-default'],
		borderRadius: 16,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		padding: 20,
		gap: 16,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
		elevation: 3,
		marginHorizontal: 16,
	},
	dividerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginVertical: 10,
	},
	dividerLine: {
		flex: 1,
		height: 1,
		backgroundColor: COLOR_BASE['black-15a'],
	},
	dividerText: {
		marginHorizontal: 10,
		color: COLOR_TEXT['text-secondary'],
	},
	outlineBtnText: {
		color: COLOR_TEXT['text-primary'],
	},
});

export { styles };
