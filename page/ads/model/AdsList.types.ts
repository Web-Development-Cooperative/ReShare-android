import { FC } from 'react';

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
};
type IAdsList = FC<AdsListProps>;

export type { Ad, IAdsList };
