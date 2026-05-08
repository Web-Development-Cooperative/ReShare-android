import { View } from 'react-native';

import { MetricCard } from '../metricCard/MetricCard';

import { styles } from './EcoMetricsSection.styles';

import type { IEcoMetricsSection } from '../../model/ecoMetricsSection.types';

const EcoMetricsSection: IEcoMetricsSection = ({ metrics }) => {
	return (
		<View style={styles.section}>
			{metrics.map((m) => (
				<MetricCard key={m.id} metric={m} />
			))}
		</View>
	);
};

export { EcoMetricsSection };
