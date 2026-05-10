import { View } from 'react-native';

import { Dropdown } from '@/shared/ui/others';
import { UIText14SB } from '@/shared/ui/paragraphs';

import { styles } from './AdsFilterPanel.styles';

import type { IAdsFilterPanel } from '../../model/AdsFilterPanel.types';

const AdsFilterPanel: IAdsFilterPanel = ({ filterGroups, onFilterChange }) => {
	return (
		<View style={styles.filtersPanel}>
			{filterGroups.map((group) => (
				<View key={group.id} style={styles.groupContainer}>
					<UIText14SB style={styles.filterLabel}>
						{group.label}:
					</UIText14SB>
					<Dropdown
						options={group.options.map((opt) => ({
							value: opt.id,
							label: opt.label,
						}))}
						value={group.activeValue ?? ''}
						placeholder="Все"
						onChange={(val) =>
							onFilterChange(group.id, val || null)
						}
					/>
				</View>
			))}
		</View>
	);
};

export { AdsFilterPanel };
