import { FC } from 'react';
import { Metric } from './profilePage.types';

type MetricCardProps = {
	metric: Metric;
};
type IMetricCard = FC<MetricCardProps>;

export type { IMetricCard };
