import { FC } from 'react';
import type { FilterGroup } from './AdsFilterPanel.types';

type AdsFilterBottomSheetProps = {
	visible: boolean;
	onClose: () => void;
	onReset: () => void;
	filterGroups: FilterGroup[];
	onFilterChange: (groupId: string, value: string | null) => void;
	totalCount: number;
};

type IAdsFilterBottomSheet = FC<AdsFilterBottomSheetProps>;

export type { IAdsFilterBottomSheet };
