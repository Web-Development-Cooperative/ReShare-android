import { FC } from 'react';

type AdsFilterChipProps = {
	label: string;
	isActive: boolean;
	onPress: () => void;
};

type IAdsFilterChip = FC<AdsFilterChipProps>;

export type { IAdsFilterChip };
