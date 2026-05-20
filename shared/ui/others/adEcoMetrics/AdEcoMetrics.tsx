import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { COLOR_BASE } from '@/shared/assets/styles/color.styles';
import { Heading24 } from '@/shared/ui/paragraphs';

import { styles } from './AdEcoMetrics.styles';

import type { IAdEcoMetrics } from '@/shared/ui/others/adEcoMetrics/AdEcoMetrics.types';

const AdEcoMetrics: IAdEcoMetrics = ({ metrics }) => {
	return (
		<View style={styles.ecoBlock}>
			<View style={styles.ecoHeader}>
				<View style={styles.ecoIconWrapper}>
					<Ionicons
						name="leaf"
						size={20}
						color={COLOR_BASE['green-600']}
					/>
				</View>
				<View style={styles.ecoHeaderTexts}>
					<Text style={styles.ecoTitle}>Экологический эффект</Text>
					<Text style={styles.ecoSubtitle}>Примерный расчет</Text>
				</View>
			</View>
			<View style={styles.ecoMetrics}>
				{metrics.map((m) => (
					<View key={m.id} style={styles.metricItem}>
						<Heading24
							style={{
								color: COLOR_BASE['green-600'],
							}}
						>
							{m.value} {m.title}
						</Heading24>
						<Text style={styles.metricDesc}>{m.description}</Text>
					</View>
				))}
			</View>
		</View>
	);
};

export { AdEcoMetrics };
