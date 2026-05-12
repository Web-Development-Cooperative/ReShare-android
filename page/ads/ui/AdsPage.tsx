import { ActivityIndicator, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { PaginationBar } from '@/shared/ui/others';
import { UIText14Reg } from '@/shared/ui/paragraphs';

import { useAdsPage } from '../lib/useAdsPage.hook';
import { AdsFilterBottomSheet } from './adsFilterBottomSheet/AdsFilterBottomSheet';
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
		onResetFilters,
		listings,
		isLoading,
		page,
		totalPages,
		totalCount,
		onPageChange,
		onPageInc,
		onPageDec,
	} = useAdsPage();

	return (
		<SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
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
				{isLoading ? (
					<ActivityIndicator style={styles.loader} />
				) : (
					<>
						<UIText14Reg style={styles.resultsCount}>
							{totalCount} объявлений
						</UIText14Reg>
						<AdsList data={listings} />
						{totalPages > 1 && (
							<PaginationBar
								currentPage={page}
								maxPage={totalPages}
								onPageChange={onPageChange}
								onPageInc={onPageInc}
								onPageDec={onPageDec}
							/>
						)}
					</>
				)}
			</View>
			<AdsFilterBottomSheet
				visible={showFilters}
				onClose={() => setShowFilters(false)}
				onReset={onResetFilters}
				filterGroups={filterGroups}
				onFilterChange={onFilterChange}
				totalCount={totalCount}
			/>
		</SafeAreaView>
	);
};

export { AdsPage };
