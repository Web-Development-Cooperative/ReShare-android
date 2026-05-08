import { FC } from 'react';

type Ad = {
	id: string;
	title: string;
	author: string;
	description: string;
	tags: { id: string; name: string }[];
	colorIdx: number;
};

type AdsListProps = {
	data: Ad[];
};
type IAdsList = FC<AdsListProps>;

export type { Ad, IAdsList };
