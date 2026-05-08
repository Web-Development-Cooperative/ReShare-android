import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { UIText14Reg } from '@/shared/ui/paragraphs';

import { useAdsPage } from '../lib/useAdsPage.hool';
import { FILTER_OPTIONS } from '../model/AdsPage.consts';
import { AdsFilterPanel } from './adsFilterPanel/AdsFilterPanel';
import { AdsList } from './adsList/AdsList';
import { AdsSearchRow } from './searchRow/SearchRow';

import { styles } from './AdsPage.styles';

const AdsPage = () => {
	const {
		search,
		setSearch,
		showFilters,
		setShowFilters,
		activeFilter,
		setActiveFilter,
		filtered,
	} = useAdsPage();

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>
			<View style={styles.container}>
				<AdsSearchRow
					search={search}
					onSearchChange={setSearch}
					showFilters={showFilters}
					onToggleFilters={() => setShowFilters((v) => !v)}
				/>
				{showFilters && (
					<AdsFilterPanel
						activeFilter={activeFilter}
						onFilterChange={setActiveFilter}
						options={FILTER_OPTIONS}
					/>
				)}
				<UIText14Reg style={styles.resultsCount}>
					{filtered.length} объявлений
				</UIText14Reg>
				<AdsList data={filtered} />
			</View>
		</SafeAreaView>
	);
};

export { AdsPage };
