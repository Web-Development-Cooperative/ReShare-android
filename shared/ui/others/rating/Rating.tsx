import type { FC } from 'react';
import { Text, View } from 'react-native';
import { UniList } from '@/shared/ui/others';
import { ratingStyles, STAR_SIZE } from './Rating.styles';
import type { RatingProps } from './Rating.types';

const StarFull: FC<{ size: number }> = ({ size }) => (
	<Text style={[{ fontSize: size }, ratingStyles.starFull]}>★</Text>
);

const StarHollow: FC<{ size: number }> = ({ size }) => (
	<Text style={[{ fontSize: size }, ratingStyles.starHollow]}>☆</Text>
);

const Rating: FC<RatingProps> = ({
	rating,
	size = 'large',
	left = false,
	right = false,
}) => {
	const starPx = STAR_SIZE[size];

	const textStyle =
		size === 'large'
			? ratingStyles.textLarge
			: size === 'medium'
				? ratingStyles.textMedium
				: ratingStyles.textSmall;

	return (
		<View style={ratingStyles.container}>
			{left && <Text style={textStyle}>{rating}</Text>}
			<UniList
				style={ratingStyles.stars}
				items={Array.from({ length: 5 }, (_, i) => ({ id: i + 1 }))}
				renderItem={(item) =>
					Math.round(rating) < item.id ? (
						<StarHollow size={starPx} />
					) : (
						<StarFull size={starPx} />
					)
				}
			/>
			{right && <Text style={textStyle}>{rating}</Text>}
		</View>
	);
};

export { Rating };
