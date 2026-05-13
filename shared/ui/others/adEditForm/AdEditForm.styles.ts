import { StyleSheet } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	section: {
		gap: 4,
	},
	sectionTitle: {
		fontSize: 15,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'],
	},
	actionsRow: {
		gap: 8,
	},
	actionBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 6,
	},
});

export { styles };
