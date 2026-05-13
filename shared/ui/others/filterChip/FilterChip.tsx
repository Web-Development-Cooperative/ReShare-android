import { UIText12Reg } from '@/shared/ui/paragraphs';
import { TouchableOpacity } from 'react-native';

import { styles } from './FilterChip.styles';

import type { IFilterChip } from './FilterChip.types';

const FilterChip: IFilterChip = ({ label, isActive, onPress }) => {
	return (
		<TouchableOpacity
			style={[styles.chip, isActive && styles.chipActive]}
			onPress={onPress}
		>
			<UIText12Reg
				style={isActive ? styles.chipTextActive : styles.chipText}
			>
				{label}
			</UIText12Reg>
		</TouchableOpacity>
	);
};

export { FilterChip };
