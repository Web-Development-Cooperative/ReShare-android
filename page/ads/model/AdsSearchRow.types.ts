import { FC } from 'react';

type AdsSearchRowProps = {
	search: string;
	onSearchChange: (text: string) => void;
	showFilters: boolean;
	onToggleFilters: () => void;
};

type IAdsSearchRow = FC<AdsSearchRowProps>;

export type { IAdsSearchRow };
