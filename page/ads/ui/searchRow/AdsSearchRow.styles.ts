import { StyleSheet } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	searchRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 10,
		paddingVertical: 12,
	},
	searchWrapper: { flex: 1 },
	filterBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		borderRadius: 8,
	},
	filterBtnText: { color: COLOR_TEXT['text-primary'] },
	filterBtnTextActive: { color: COLOR_TEXT['text-primary-inverse'] },

	// searchRow: {
	// 	flexDirection: 'row',
	// 	gap: 10,
	// 	alignItems: 'center',
	// 	marginBottom: 12,
	// },
});

export { styles };
