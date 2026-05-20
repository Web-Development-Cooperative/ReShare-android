import { FC } from 'react';

type FilterChipProps = {
	label: string;
	isActive: boolean;
	onPress: () => void;
};

type IFilterChip = FC<FilterChipProps>;

export type { IFilterChip };
