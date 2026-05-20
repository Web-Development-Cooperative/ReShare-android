import { FC } from 'react';

type Metric = {
	id: string;
	title: string;
	value: string;
	description: string;
};
type AdEcoMetricsProps = {
	metrics: Metric[];
};
type IAdEcoMetrics = FC<AdEcoMetricsProps>;

export { IAdEcoMetrics };
