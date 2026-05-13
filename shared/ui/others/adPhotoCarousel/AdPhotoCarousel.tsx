import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, Text, View } from 'react-native';

import { styles } from './AdPhotoCarousel.styles';

import type { IAdPhotoCarousel } from './AdPhotoCarousel.types';

const AdPhotoCarousel: IAdPhotoCarousel = ({
	photos,
	photoIndex,
	onPhotoScroll,
	photoScrollRef,
}) => {
	return (
		<View style={styles.parent}>
			{photos.length !== 1 ? (
				<ScrollView
					ref={photoScrollRef}
					horizontal
					pagingEnabled
					showsHorizontalScrollIndicator={false}
					onScroll={onPhotoScroll}
					scrollEventThrottle={16}
				>
					{photos.length > 0 ? (
						photos.map((photo, idx) => (
							<Image
								key={idx}
								source={{ uri: photo.url }}
								style={styles.carouselPhoto}
								resizeMode="cover"
							/>
						))
					) : (
						<View
							style={[
								styles.carouselPhoto,
								styles.photoPlaceholder,
							]}
						/>
					)}
				</ScrollView>
			) : (
				<Image
					key={1}
					source={{ uri: photos[0].url }}
					style={styles.carouselPhoto}
					resizeMode="cover"
				/>
			)}

			{/* Pagination dots */}
			{photos.length > 1 && (
				<View style={styles.dotsRow}>
					{photos.map((_, idx) => (
						<View
							key={idx}
							style={[
								styles.dotIndicator,
								idx === photoIndex && styles.dotIndicatorActive,
							]}
						/>
					))}
				</View>
			)}

			{/* Photo counter badge */}
			{photos.length > 1 && (
				<View style={styles.photoCounter}>
					<Ionicons name="images-outline" size={12} color="#fff" />
					<Text style={styles.photoCounterText}>
						{photoIndex + 1} / {photos.length}
					</Text>
				</View>
			)}
		</View>
	);
};

export { AdPhotoCarousel };
