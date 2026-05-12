import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase } from '@/shared/ui/inputs';

import { styles } from './AdsSearchRow.styles';

import type { IAdsSearchRow } from '../../model/AdsSearchRow.types';

const AdsSearchRow: IAdsSearchRow = ({
	search,
	onSearchChange,
	showFilters,
	onToggleFilters,
}) => {
	return (
		<View style={styles.searchRow}>
			<InputBase
				wrapperStyle={styles.searchWrapper}
				inputStyle="shaded"
				placeholder="Поиск по объявлениям"
				value={search}
				onChangeText={onSearchChange}
				leftIcon={
					<Ionicons
						name="search-outline"
						size={18}
						color={COLOR_TEXT['text-tertiary']}
					/>
				}
			/>
			<ButtonBase
				color={showFilters ? 'filled' : 'shaded'}
				withBorder={!showFilters}
				style={styles.filterBtn}
				onPress={onToggleFilters}
			>
				<Ionicons
					name="options-outline"
					size={16}
					color={
						showFilters
							? COLOR_TEXT['text-primary-inverse']
							: COLOR_TEXT['text-primary']
					}
				/>
			</ButtonBase>
		</View>
	);
};

export { AdsSearchRow };
