import { UIText12Reg, UIText14SB } from '@/shared/ui/paragraphs';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';

import { styles } from './AdListItem.styles';

import type { IAdListItem } from '../../model/adListItem.types';

const AdListItem: IAdListItem = ({ item }) => {
	const isArchive = item.status === 'Завершено';
	const isPending = item.status === 'На рассмотрении';

	return (
		<TouchableOpacity style={styles.container} activeOpacity={0.75}>
			{/* Image Placeholder */}
			<View
				style={[
					styles.image,
					{ backgroundColor: item.colorIdx ? '#EEE' : '#DDD' },
				]}
			>
				<Ionicons
					name="image-outline"
					size={28}
					color="rgba(0,0,0,0.2)"
				/>
			</View>

			{/* Content */}
			<View style={styles.body}>
				<UIText14SB numberOfLines={2}>{item.title}</UIText14SB>
				<UIText12Reg style={styles.desc} numberOfLines={1}>
					{item.description}
				</UIText12Reg>

				<View style={styles.bottomRow}>
					<View style={styles.tagsRow}>
						{item.tags.slice(0, 2).map((tag) => (
							<View key={tag.id} style={styles.tag}>
								<UIText12Reg style={styles.tagText}>
									{tag.name}
								</UIText12Reg>
							</View>
						))}
					</View>

					<View
						style={[
							styles.badge,
							isArchive && styles.badgeArchive,
							isPending && styles.badgePending,
						]}
					>
						<UIText12Reg
							style={[
								styles.badgeText,
								isArchive && styles.badgeTextArchive,
								isPending && styles.badgeTextPending,
							]}
						>
							{item.status}
						</UIText12Reg>
					</View>
				</View>
			</View>
		</TouchableOpacity>
	);
};

export { AdListItem };
