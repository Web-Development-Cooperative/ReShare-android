import { FC } from 'react';
import { Ad } from '@/shared/ui/others';

type AdsListProps = {
	data: Ad[];
	isLoading?: boolean;
};
type IAdsList = FC<AdsListProps>;

export type { Ad, IAdsList };
