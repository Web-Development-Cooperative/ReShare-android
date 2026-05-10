import { FC } from 'react';
import { FilterOption } from './AdsPage.consts';

type FilterGroup = {
	id: 'category' | 'type' | 'condition';
	label: string;
	options: FilterOption[];
	activeValue: string | null;
};

type AdsFilterPanelProps = {
	filterGroups: FilterGroup[];
	onFilterChange: (groupId: string, value: string | null) => void;
};

type IAdsFilterPanel = FC<AdsFilterPanelProps>;

export type { IAdsFilterPanel, FilterGroup };
