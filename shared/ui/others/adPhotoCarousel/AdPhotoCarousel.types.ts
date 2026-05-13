import { FC, Ref } from 'react';
import { ScrollView } from 'react-native';

type AdPhotoCarouselProps = {
	photos: { url: string }[];
	photoIndex: number;
	photoScrollRef: Ref<ScrollView>;
	onPhotoScroll: (e: any) => void;
};
type IAdPhotoCarousel = FC<AdPhotoCarouselProps>;

export type { IAdPhotoCarousel };
