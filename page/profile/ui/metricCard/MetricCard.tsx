import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import {
	Heading36,
	UIText12Reg,
	UIText14Medium,
	UIText14SB,
} from '@/shared/ui/paragraphs';
import { BgBorderDefault } from '@/shared/ui/wrappers';

import { IMetricCard } from '../../model/metricCard.types';

import { styles } from './MetricCard.styles';

export const MetricCard: IMetricCard = ({ metric }) => {
	return (
		<BgBorderDefault style={styles.card}>
			<View style={styles.topRow}>
				<View style={styles.iconBox}>
					<MaterialCommunityIcons
						name={metric.icon}
						size={20}
						color={COLOR_TEXT['text-positive']}
					/>
				</View>
				<View style={styles.titleCol}>
					<UIText14SB>{metric.title}</UIText14SB>
					<UIText12Reg style={styles.subtitle}>
						По состоянию на май 2026
					</UIText12Reg>
				</View>
			</View>
			<Heading36 style={styles.data}>{metric.data}</Heading36>
			<UIText14Medium style={styles.description}>
				{metric.description}
			</UIText14Medium>
		</BgBorderDefault>
	);
};
