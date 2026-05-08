import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { UIText14Reg } from '@/shared/ui/paragraphs';

import { styles } from './EmptyState.styles';

import type { IEmptyState } from './EmptyState.types';

const EmptyState: IEmptyState = ({ text }) => {
	return (
		<View style={styles.emptyState}>
			<Ionicons
				name="search-outline"
				size={48}
				color={COLOR_TEXT['text-tertiary']}
			/>
			<UIText14Reg style={styles.emptyText}>{text}</UIText14Reg>
		</View>
	);
};

export { EmptyState };
