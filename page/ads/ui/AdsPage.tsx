import { ActivityIndicator, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { PaginationBar } from '@/shared/ui/others';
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
		page,
		totalPages,
		totalCount,
		onPageChange,
		onPageInc,
		onPageDec,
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
		</SafeAreaView>
	);
};

export { AdsPage };
