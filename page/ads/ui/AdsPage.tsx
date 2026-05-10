import { ActivityIndicator, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { UIText14Reg } from '@/shared/ui/paragraphs';

import { useAdsPage } from '../lib/useAdsPage.hool';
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
		filterGroups,
		onFilterChange,
		listings,
		isLoading,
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
						filterGroups={filterGroups}
						onFilterChange={onFilterChange}
					/>
				)}
				{isLoading ? (
					<ActivityIndicator style={styles.loader} />
				) : (
					<>
						<UIText14Reg style={styles.resultsCount}>
							{listings.length} объявлений
						</UIText14Reg>
						<AdsList data={listings} />
					</>
				)}
			</View>
		</SafeAreaView>
	);
};

export { AdsPage };
