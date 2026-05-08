import { FC } from 'react';

type AdsFilterPanelProps = {
	activeFilter: string | null;
	onFilterChange: (id: string | null) => void;
	options: Record<'id' | 'label', string>[];
};

type IAdsFilterPanel = FC<AdsFilterPanelProps>;

export type { IAdsFilterPanel };
