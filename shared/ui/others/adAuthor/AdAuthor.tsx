import { Text, View } from 'react-native';

import { Avatar, Rating } from '@/shared/ui/others';
import { UIText12Reg } from '@/shared/ui/paragraphs';

import { styles } from './AdAuthor.styles';

import type { IAdAuthor } from './AdAuthor.types';

const AdAuthor: IAdAuthor = ({
	avatarUrl,
	fio,
	rating,
	itemsReceived = 0,
	itemsGifted = 0,
	year,
}) => {
	const totalDeals = itemsReceived + itemsGifted;

	return (
		<View style={styles.authorBlock}>
			<Avatar src={avatarUrl} size="medium" shape="circle" />
			<View style={styles.authorInfo}>
				<Text style={styles.authorName}>{fio ?? 'Пользователь'}</Text>
				<View style={styles.authorMeta}>
					<Rating rating={rating ?? 0} size="small" right />
					<UIText12Reg style={styles.authorMetaText}>
						{totalDeals} завершённых сделок
					</UIText12Reg>
					{year && (
						<UIText12Reg style={styles.authorMetaText}>
							На ShareSphere с {year} года
						</UIText12Reg>
					)}
				</View>
			</View>
		</View>
	);
};

export { AdAuthor };
