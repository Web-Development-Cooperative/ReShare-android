import { AdCard, EmptyState } from '@/shared/ui/others';
import { FlatList } from 'react-native';

import { styles } from './AdsList.styles';

import type { IAdsList } from '../../model/AdsList.types';

const AdsList: IAdsList = ({ data }) => {
	return (
		<FlatList
			data={data}
			keyExtractor={(item) => item.id.toString()}
			renderItem={({ item }) => <AdCard item={item} />}
			numColumns={2}
			columnWrapperStyle={styles.row}
			showsVerticalScrollIndicator={false}
			contentContainerStyle={styles.listContent}
			ListEmptyComponent={
				<EmptyState text="Нет объявлений по данному запросу" />
			}
		/>
	);
};

export { AdsList };
