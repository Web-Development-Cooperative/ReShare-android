import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './AdCard.styles';
import { Ionicons } from '@expo/vector-icons';

const PLACEHOLDER_COLORS = [
	'#D1FAE5',
	'#DBEAFE',
	'#EDE9FE',
	'#FEF3C7',
	'#FCE7F3',
	'#E0E7FF',
];

function AdCard({ item }: { item: Record<string, any> }) {
	return (
		<TouchableOpacity style={styles.card} activeOpacity={0.75}>
			<View
				style={[
					styles.cardImage,
					{ backgroundColor: PLACEHOLDER_COLORS[item.colorIdx] },
				]}
			>
				<Ionicons
					name="image-outline"
					size={40}
					color="rgba(0,0,0,0.2)"
				/>
			</View>
			<View style={styles.cardBody}>
				<Text style={styles.cardTitle} numberOfLines={2}>
					{item.title}
				</Text>
				<View style={styles.cardAuthorRow}>
					<View style={styles.authorAvatar}>
						<Ionicons
							name="person"
							size={12}
							color="rgba(0,0,0,0.4)"
						/>
					</View>
					<Text style={styles.cardAuthor}>{item.author}</Text>
				</View>
				<Text style={styles.cardDescription} numberOfLines={2}>
					{item.description}
				</Text>
				<View style={styles.tagsRow}>
					{item.tags.slice(0, 2).map((tag: Record<string, any>) => (
						<View key={tag.id} style={styles.tag}>
							<Text style={styles.tagText}>{tag.name}</Text>
						</View>
					))}
				</View>
			</View>
		</TouchableOpacity>
	);
}

export { AdCard };
