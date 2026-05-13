import {
	COLOR_BG,
	COLOR_BORDER,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	authorBlock: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		padding: 12,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BG['bg-surface-1'],
	},
	authorInfo: {
		flex: 1,
		gap: 4,
	},
	authorName: {
		fontSize: 14,
		fontWeight: '500',
		color: COLOR_TEXT['text-primary'],
	},
	authorMeta: {
		gap: 2,
	},
	authorMetaText: {
		fontSize: 12,
		color: COLOR_TEXT['text-secondary'],
	},
});

export { styles };
