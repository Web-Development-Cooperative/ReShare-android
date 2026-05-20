import type { FilterOption } from '@/shared/model/types';
import type { FC } from 'react';

type FilterGroup = {
	id: 'category' | 'type' | 'condition';
	label: string;
	options: FilterOption[];
	activeValue: string | null;
};

type AdsFilterBottomSheetProps = {
	visible: boolean;
	onClose: () => void;
	onReset: () => void;
	filterGroups: FilterGroup[];
	onFilterChange: (groupId: string, value: string | null) => void;
	totalCount: number;
};

type IAdsFilterBottomSheet = FC<AdsFilterBottomSheetProps>;

export type { IAdsFilterBottomSheet, AdsFilterBottomSheetProps, FilterGroup };
