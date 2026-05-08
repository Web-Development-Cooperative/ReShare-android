import { StyleSheet } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	emptyState: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 60,
		gap: 12,
	},
	emptyText: {
		color: COLOR_TEXT['text-secondary'],
		textAlign: 'center',
	},
});

export { styles };
