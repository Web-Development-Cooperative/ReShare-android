import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase } from '@/shared/ui/inputs';
import { UIText14SB } from '@/shared/ui/paragraphs';
import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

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
					size={18}
					color={
						showFilters
							? COLOR_TEXT['text-primary-inverse']
							: COLOR_TEXT['text-primary']
					}
				/>
				<UIText14SB
					style={
						showFilters
							? styles.filterBtnTextActive
							: styles.filterBtnText
					}
				>
					Фильтры
				</UIText14SB>
			</ButtonBase>
		</View>
	);
};

export { AdsSearchRow };
