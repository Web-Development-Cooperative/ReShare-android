import { Avatar } from '@/shared/ui/others';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './AdCard.styles';

const PLACEHOLDER_COLORS = [
	'#D1FAE5',
	'#DBEAFE',
	'#EDE9FE',
	'#FEF3C7',
	'#FCE7F3',
	'#E0E7FF',
];

function AdCard({ item }: { item: Record<string, any> }) {
	const router = useRouter();

	const handlePress = item.id
		? () =>
				router.push({
					pathname: '/(main)/ads/[id]' as any,
					params: { id: item.id },
				})
		: undefined;
	const inner = (
		<>
			{item.thumbnailUrl ? (
				<Image
					source={{
						uri: item.thumbnailUrl.replace(
							'localhost',
							process.env.EXPO_PUBLIC_ADDRESS || '10.5.61.102',
						),
					}}
					style={styles.cardImage}
					resizeMode="cover"
				/>
			) : (
				<View
					style={[
						styles.cardImage,
						{
							backgroundColor:
								PLACEHOLDER_COLORS[item.colorIdx ?? 0],
						},
					]}
				>
					<Ionicons
						name="image-outline"
						size={40}
						color="rgba(0,0,0,0.2)"
					/>
				</View>
			)}
			<View style={styles.cardBody}>
				<Text style={styles.cardTitle} numberOfLines={2}>
					{item.title}
				</Text>
				<View style={styles.cardAuthorRow}>
					<View style={styles.authorAvatar}>
						{item.authorAvatarUrl && (
							<Avatar
								src={item.authorAvatarUrl.replace(
									'localhost',
									process.env.EXPO_PUBLIC_ADDRESS ||
										'10.5.61.102',
								)}
								size="small"
								shape="circle"
							/>
						)}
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
		</>
	);

	if (item.id) {
		return (
			<TouchableOpacity
				style={styles.card}
				activeOpacity={0.75}
				onPress={handlePress}
			>
				{inner}
			</TouchableOpacity>
		);
	}

	return <View style={styles.card}>{inner}</View>;
}

export { AdCard };
