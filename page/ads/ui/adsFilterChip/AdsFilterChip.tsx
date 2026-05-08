import { UIText12Reg } from '@/shared/ui/paragraphs';
import { TouchableOpacity } from 'react-native';

import { styles } from './AdsFilterChip.styles';

import type { IAdsFilterChip } from '../../model/AdsFilterChip.types';

export const AdsFilterChip: IAdsFilterChip = ({ label, isActive, onPress }) => {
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
