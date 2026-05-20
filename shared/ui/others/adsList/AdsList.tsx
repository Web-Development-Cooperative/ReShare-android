import { AdCard, EmptyState } from '@/shared/ui/others';
import { FlatList } from 'react-native';

import { styles } from './AdsList.styles';

import type { IAdsList } from './AdsList.types';

const AdsList: IAdsList = ({
	data,
	listHeaderComponent,
	listFooterComponent,
}) => {
	return (
		<FlatList
			data={data}
			keyExtractor={(item) => item.id.toString()}
			renderItem={({ item }) => <AdCard item={item} />}
			numColumns={2}
			columnWrapperStyle={styles.row}
			showsVerticalScrollIndicator={false}
			contentContainerStyle={styles.listContent}
			ListHeaderComponent={
				listHeaderComponent
					? () => <>{listHeaderComponent}</>
					: undefined
			}
			ListFooterComponent={
				listFooterComponent
					? () => <>{listFooterComponent}</>
					: undefined
			}
			ListEmptyComponent={
				<EmptyState text="Нет объявлений по данному запросу" />
			}
		/>
	);
};

export { AdsList };
