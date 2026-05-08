export interface PaginationBarProps {
	minPage?: number;
	maxPage: number;
	name?: string;
	totalElements?: number;
	cardinality?: number;
	currentPage: number;
	onPageChange: (page: number) => void;
	onPageInc: () => void;
	onPageDec: () => void;
}
