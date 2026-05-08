import { UIText14SB } from '@/shared/ui/paragraphs';
import { View } from 'react-native';

import { AdsFilterChip } from '../adsFilterChip/AdsFilterChip';
import { styles } from './AdsFilterPanel.styles';

import type { IAdsFilterPanel } from '../../model/AdsFilterPanel.types';

const AdsFilterPanel: IAdsFilterPanel = ({
	activeFilter,
	onFilterChange,
	options,
}) => {
	return (
		<View style={styles.filtersPanel}>
			<UIText14SB style={styles.filterLabel}>Категория:</UIText14SB>
			<View style={styles.chipsRow}>
				<AdsFilterChip
					label="Все"
					isActive={activeFilter === null}
					onPress={() => onFilterChange(null)}
				/>
				{options.map((opt) => (
					<AdsFilterChip
						key={opt.id}
						label={opt.label}
						isActive={activeFilter === opt.id}
						onPress={() =>
							onFilterChange(
								activeFilter === opt.id ? null : opt.id,
							)
						}
					/>
				))}
			</View>
		</View>
	);
};

export { AdsFilterPanel };
