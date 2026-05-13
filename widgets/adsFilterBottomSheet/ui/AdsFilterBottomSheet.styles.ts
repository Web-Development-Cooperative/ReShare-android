import { StyleSheet } from 'react-native';

import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		backgroundColor: 'rgba(0,0,0,0.4)',
		justifyContent: 'flex-end',
	},
	sheet: {
		backgroundColor: COLOR_BG['bg-default'],
		borderTopLeftRadius: 20,
		borderTopRightRadius: 20,
		paddingHorizontal: 20,
		paddingBottom: 32,
		paddingTop: 12,
	},
	handle: {
		width: 40,
		height: 4,
		borderRadius: 2,
		backgroundColor: COLOR_BASE['black-25a'],
		alignSelf: 'center',
	},
	handleArea: {
		width: '100%',
		paddingVertical: 12,
		alignItems: 'center',
		marginBottom: 4,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 20,
	},
	headerTitle: {
		color: COLOR_TEXT['text-black'],
	},
	resetText: {
		color: COLOR_BASE['slate-grey'],
	},
	group: {
		marginBottom: 18,
	},
	groupLabel: {
		color: COLOR_BASE['black-50a'],
		marginBottom: 10,
	},
	chips: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	applyBtn: {
		backgroundColor: COLOR_BASE['brand-default'],
		borderRadius: 12,
		paddingVertical: 16,
		alignItems: 'center',
		marginTop: 8,
	},
	applyBtnText: {
		color: COLOR_BG['bg-default'],
	},
});

export { styles };
