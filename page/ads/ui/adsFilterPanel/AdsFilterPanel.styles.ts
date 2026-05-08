import { StyleSheet } from 'react-native';

import { COLOR_BASE, COLOR_BORDER } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	filtersPanel: {
		gap: 8,

		padding: 12,
		marginBottom: 8,
		borderBottomWidth: 1,
		borderRadius: 10,
		borderBottomColor: COLOR_BORDER['border-default'],

		backgroundColor: COLOR_BASE['black-05a'],
	},
	filterLabel: {
		marginBottom: 4,
		color: COLOR_BASE['black-50a'],
	},
	chipsRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
});

export { styles };
