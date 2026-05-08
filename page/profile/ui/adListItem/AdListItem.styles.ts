import { COLOR_BORDER, COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		padding: 12,
		borderBottomWidth: 1,
		borderColor: COLOR_BORDER['border-default'],
	},
	image: {
		width: 80,
		height: 80,
		borderRadius: 8,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	body: { flex: 1, justifyContent: 'space-between' },
	desc: { color: COLOR_TEXT['text-secondary'], marginTop: 4 },
	bottomRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: 8,
	},
	tagsRow: { flexDirection: 'row', gap: 6 },
	tag: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		backgroundColor: '#F5F5F5',
		borderRadius: 4,
	},
	tagText: { fontSize: 10 },
	badge: {
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 4,
		backgroundColor: '#E3F2FD',
	},
	badgeArchive: { backgroundColor: '#EEEEEE' },
	badgePending: { backgroundColor: '#FFF3E0' },
	badgeText: { fontSize: 10, color: '#1976D2' },
	badgeTextArchive: { color: '#757575' },
	badgeTextPending: { color: '#F57C00' },
});

export { styles };
