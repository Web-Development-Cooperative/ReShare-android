import { FC } from 'react';

type AdDetailsProps = {
	title: string;
	description: string;
	transferMethod?: string;
	tags: { id: string; tag: string }[];
	location: string;
};
type IAdDetails = FC<AdDetailsProps>;

export { IAdDetails };
