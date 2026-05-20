import { StyleSheet } from 'react-native';

const COLORS = {
	brand: '#22C55E',
	brandBlue: '#2563EB',
	textPrimary: 'rgba(0,0,0,0.8)',
	textSecondary: 'rgba(0,0,0,0.5)',
	textTertiary: 'rgba(0,0,0,0.25)',
	bgDefault: '#FFFFFF',
	bgSurface1: 'rgba(0,0,0,0.03)',
	border: 'rgba(0,0,0,0.1)',
	tagBg: 'rgba(0,0,0,0.05)',
	greenSubtle: '#F0FDF4',
	greenBorder: '#86EFAC',
	greenText: '#16A34A',
};

const styles = StyleSheet.create({
	safe: {
		flex: 1,
		backgroundColor: COLORS.bgDefault,
	},
	container: {
		flex: 1,
		paddingHorizontal: 16,
	},
	header: {
		paddingTop: 16,
		paddingBottom: 8,
	},
	pageTitle: {
		fontSize: 24,
		fontWeight: '700',
		color: COLORS.textPrimary,
	},
	searchRow: {
		flexDirection: 'row',
		gap: 10,
		alignItems: 'center',
		marginBottom: 12,
	},
	searchInputWrapper: {
		flex: 1,
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: COLORS.bgSurface1,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.border,
		paddingHorizontal: 12,
		height: 44,
	},
	searchIcon: {
		marginRight: 8,
	},
	searchInput: {
		flex: 1,
		fontSize: 14,
		color: COLORS.textPrimary,
	},
	filterBtn: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 6,
		backgroundColor: COLORS.bgSurface1,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.border,
		paddingHorizontal: 14,
		height: 44,
	},
	filterBtnActive: {
		backgroundColor: COLORS.textPrimary,
		borderColor: COLORS.textPrimary,
	},
	filterBtnText: {
		fontSize: 14,
		fontWeight: '600',
		color: COLORS.textPrimary,
	},
	filterBtnTextActive: {
		color: COLORS.bgDefault,
	},
	filtersPanel: {
		backgroundColor: COLORS.bgSurface1,
		borderWidth: 1,
		borderColor: COLORS.border,
		borderRadius: 10,
		padding: 12,
		marginBottom: 12,
		gap: 8,
	},
	filterLabel: {
		fontSize: 13,
		fontWeight: '600',
		color: COLORS.textSecondary,
	},
	chipsRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	chip: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		backgroundColor: COLORS.bgDefault,
		borderWidth: 1,
		borderColor: COLORS.border,
	},
	chipActive: {
		backgroundColor: COLORS.brand,
		borderColor: COLORS.brand,
	},
	chipText: {
		fontSize: 13,
		color: COLORS.textPrimary,
	},
	chipTextActive: {
		color: '#FFFFFF',
		fontWeight: '600',
	},
	resultsCount: {
		fontSize: 13,
		color: COLORS.textSecondary,
		marginBottom: 8,
	},
	listContent: {
		paddingBottom: 16,
	},
	row: {
		gap: 12,
		marginBottom: 12,
	},
	card: {
		flex: 1,
		backgroundColor: COLORS.bgDefault,
		borderRadius: 10,
		borderWidth: 1,
		borderColor: COLORS.border,
		overflow: 'hidden',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.08,
		shadowRadius: 3,
		elevation: 2,
	},
	cardImage: {
		height: 110,
		justifyContent: 'center',
		alignItems: 'center',
	},
	cardBody: {
		padding: 10,
		gap: 5,
	},
	cardTitle: {
		fontSize: 13,
		fontWeight: '600',
		color: COLORS.textPrimary,
		lineHeight: 18,
	},
	cardAuthorRow: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 5,
	},
	authorAvatar: {
		width: 20,
		height: 20,
		borderRadius: 10,
		backgroundColor: COLORS.bgSurface1,
		justifyContent: 'center',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: COLORS.border,
	},
	cardAuthor: {
		fontSize: 12,
		color: COLORS.textSecondary,
		flex: 1,
	},
	cardDescription: {
		fontSize: 12,
		color: COLORS.textSecondary,
		lineHeight: 16,
	},
	tagsRow: {
		flexDirection: 'row',
		gap: 4,
		marginTop: 2,
		overflow: 'hidden',
	},
	tag: {
		backgroundColor: COLORS.tagBg,
		borderRadius: 4,
		paddingHorizontal: 6,
		paddingVertical: 2,
	},
	tagText: {
		fontSize: 11,
		color: COLORS.textSecondary,
	},
	emptyState: {
		alignItems: 'center',
		paddingVertical: 60,
		gap: 12,
	},
	emptyText: {
		fontSize: 15,
		color: COLORS.textSecondary,
	},
});

export { styles };
