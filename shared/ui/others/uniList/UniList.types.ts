import type { StyleProp, ViewStyle } from 'react-native';

export interface UniListProps<T extends { id: number | string }> {
	items: T[];
	renderItem: (item: T, index: number) => React.ReactNode;
	style?: StyleProp<ViewStyle>;
	itemStyle?: StyleProp<ViewStyle>;
}
