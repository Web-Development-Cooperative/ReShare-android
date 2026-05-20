import {
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	card: {
		padding: 14,
		gap: 8,
		borderRadius: 12,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
		elevation: 1,
	},
	topRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
	iconBox: {
		width: 36,
		height: 36,
		borderRadius: 8,
		backgroundColor: COLOR_BG['bg-subtle-positive'],
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-subtle-positive'],
		justifyContent: 'center',
		alignItems: 'center',
	},
	titleCol: { flex: 1, gap: 2 },
	subtitle: { color: COLOR_TEXT['text-secondary'], marginTop: 2 },
	data: {
		color: COLOR_TEXT['text-primary'],
	},
	description: { color: COLOR_TEXT['text-positive'], lineHeight: 18 },
});

export { styles };
