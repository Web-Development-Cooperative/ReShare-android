import { StyleSheet } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

export const stepStyles = StyleSheet.create({
	section: {
		gap: 8,
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: COLOR_TEXT['text-primary'].trim(),
	},
	typeButtonsRow: {
		flexDirection: 'row',
		gap: 8,
	},
	typeButton: {
		flex: 1,
	},
	photosRow: {
		flexDirection: 'row',
		gap: 8,
		paddingBottom: 4,
	},
	photoAdd: {
		width: 80,
		height: 80,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: 'rgba(0,0,0,0.15)',
		borderStyle: 'dashed',
		alignItems: 'center',
		justifyContent: 'center',
	},
	photoAddError: {
		borderColor: '#EF4444',
	},
	photoItem: {
		width: 80,
		height: 80,
		borderRadius: 8,
		overflow: 'hidden',
		position: 'relative',
	},
	photoPreview: {
		width: 80,
		height: 80,
		borderRadius: 8,
	},
	photoRemove: {
		position: 'absolute',
		top: 4,
		right: 4,
		backgroundColor: 'rgba(0,0,0,0.5)',
		borderRadius: 10,
		width: 20,
		height: 20,
		alignItems: 'center',
		justifyContent: 'center',
	},
	helperText: {
		color: 'rgba(0,0,0,0.4)',
	},
	errorText: {
		fontSize: 12,
		color: '#DC2626',
		marginTop: 2,
	},
	tagsList: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
		marginTop: 4,
	},
	tag: {
		paddingHorizontal: 10,
		paddingVertical: 4,
		borderRadius: 999,
		borderWidth: 1,
		borderColor: 'rgba(0,0,0,0.15)',
		backgroundColor: 'rgba(0,0,0,0.05)',
		fontSize: 13,
	},
});
