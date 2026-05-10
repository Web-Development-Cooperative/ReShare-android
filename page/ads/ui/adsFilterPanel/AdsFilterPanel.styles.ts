import { StyleSheet } from 'react-native';

import { COLOR_BASE, COLOR_BORDER } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	filtersPanel: {
		padding: 12,
		marginBottom: 8,
		borderBottomWidth: 1,
		borderRadius: 10,
		borderBottomColor: COLOR_BORDER['border-default'],
		backgroundColor: COLOR_BASE['black-05a'],
		gap: 8,
	},
	groupContainer: {
		gap: 4,
	},
	filterLabel: {
		color: COLOR_BASE['black-50a'],
	},
});

export { styles };
