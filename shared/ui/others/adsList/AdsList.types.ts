import { FC, ReactNode } from 'react';

type Ad = {
	id: string;
	title: string;
	author: string;
	authorAvatarUrl?: string;
	description: string;
	tags: { id: string; name: string }[];
	colorIdx: number;
	thumbnailUrl?: string | null;
};

type AdsListProps = {
	data: Ad[];
	isLoading?: boolean;
	listHeaderComponent?: ReactNode;
	listFooterComponent?: ReactNode;
};
type IAdsList = FC<AdsListProps>;

export type { Ad, IAdsList };
