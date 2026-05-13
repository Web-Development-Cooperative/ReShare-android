import { FC, ReactNode } from 'react';

type Ad = {
	id: string;
	title: string;
	author: string;
	description: string;
	tags: { id: string; name: string }[];
	colorIdx: number;
	thumbnailUrl?: string | null;
};

type AdsListProps = {
	data: Ad[];
	isLoading?: boolean;
	listHeaderComponent?: ReactNode;
};
type IAdsList = FC<AdsListProps>;

export type { Ad, IAdsList };
