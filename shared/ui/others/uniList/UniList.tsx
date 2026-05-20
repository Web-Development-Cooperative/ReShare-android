import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { UniListProps } from './UniList.types';

const UniList = <T extends { id: number | string }>({
	items,
	renderItem,
	style,
	itemStyle,
}: UniListProps<T>): ReactNode => {
	return (
		<View style={style}>
			{items.map((item, index) => (
				<View key={item.id} style={itemStyle}>
					{renderItem(item, index)}
				</View>
			))}
		</View>
	);
};
export { UniList };
