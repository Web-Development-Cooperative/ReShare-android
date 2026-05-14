import { FC } from 'react';

type AdAuthorProps = {
	avatarUrl?: string;
	fio: string;
	rating: number;
	itemsReceived: number;
	itemsGifted: number;
	year: string;
};
type IAdAuthor = FC<AdAuthorProps>;

export type { IAdAuthor };
