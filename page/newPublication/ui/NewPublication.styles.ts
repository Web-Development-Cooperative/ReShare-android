import { StyleSheet } from 'react-native';

import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';

export const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: COLOR_BG['bg-default'],
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingVertical: 12,
		gap: 12,
	},
	closeBtn: {
		padding: 4,
	},
	headerTitle: {
		flex: 1,
		gap: 2,
	},
	headerText: {
		fontSize: 18,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'].trim(),
	},
	stepsRow: {
		flexDirection: 'row',
		paddingHorizontal: 16,
		gap: 6,
		marginBottom: 8,
	},
	stepBar: {
		flex: 1,
		height: 4,
		borderRadius: 2,
	},
	stepBarActive: {
		backgroundColor: COLOR_BASE['brand-default'],
	},
	stepBarInactive: {
		backgroundColor: 'rgba(0,0,0,0.1)',
	},
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		padding: 16,
		paddingBottom: 24,
		gap: 24,
	},
	buttonsRow: {
		flexDirection: 'row',
		gap: 12,

		paddingHorizontal: 16,
		paddingTop: 12,
		borderTopWidth: 1,
		borderTopColor: 'rgba(0,0,0,0.1)',
	},
	buttonFlex: {
		flex: 1,
	},
	buttonLabel: {
		color: '#fff',
	},
	buttonLabelOutline: {
		color: COLOR_TEXT['text-primary'].trim(),
	},
});
