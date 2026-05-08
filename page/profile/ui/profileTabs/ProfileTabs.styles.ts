import { COLOR_BASE, COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	scroll: { paddingHorizontal: 16, gap: 10 },
	tab: {
		paddingHorizontal: 16,
		paddingVertical: 8,
		marginBottom: 12,
		borderRadius: 20,
		backgroundColor: COLOR_BASE['black-05a'],
	},
	tabActive: {
		backgroundColor: COLOR_TEXT['text-primary'],
	},
	text: { color: COLOR_TEXT['text-secondary'] },
	textActive: { color: '#FFFFFF' },
});

export { styles };
