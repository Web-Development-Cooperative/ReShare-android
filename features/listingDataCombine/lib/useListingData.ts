import { useEffect, useMemo, useRef, useState } from 'react';
import {
	NativeScrollEvent,
	NativeSyntheticEvent,
	ScrollView,
} from 'react-native';

import { useGetListingQuery } from '@/entities/listings';

import {
	METRICS,
	PLACEHOLDER_IMG,
	SCREEN_WIDTH,
} from '../model/listingData.consts';

const useListingData = (id: string | undefined) => {
	const { data, isLoading } = useGetListingQuery(id ?? '', {
		skip: !id,
		refetchOnMountOrArgChange: true,
	});

	const photos = useMemo(() => {
		if (!data?.photos) return { main: null, others: [] };

		const main = data.photos
			.find((f) => f.displayOrder === 0)
			?.url.replace(
				'localhost',
				process.env.EXPO_PUBLIC_ADDRESS || '10.5.61.102',
			);

		const others = data.photos
			.filter((f) => f.displayOrder !== 0)
			.map((f) => ({
				id: String(f.displayOrder),
				url: f.url.replace(
					'localhost',
					process.env.EXPO_PUBLIC_ADDRESS || '10.5.61.102',
				),
			}));

		return { main: main ?? PLACEHOLDER_IMG, others };
	}, [data]);

	const tags = useMemo(() => {
		return data?.tags?.length
			? data.tags.map((t) => ({ id: t, tag: t }))
			: [];
	}, [data]);

	const ecoMetrics = useMemo(() => {
		return METRICS.map((m) => ({
			...m,
			value: String(
				(data as any)?.[m.id] != null ? (data as any)[m.id] : m.value,
			),
		}));
	}, [data]);

	const allPhotos = [
		...(photos.main ? [{ url: photos.main }] : []),
		...photos.others,
	];

	const [photoIndex, setPhotoIndex] = useState(0);
	const photoScrollRef = useRef<ScrollView>(null);

	const onPhotoScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
		const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
		setPhotoIndex(idx);
	};

	useEffect(() => {
		setPhotoIndex(0);
	}, [id]);

	return {
		data,
		isLoading,
		photos,
		allPhotos,
		photoIndex,
		photoScrollRef,
		onPhotoScroll,
		tags,
		ecoMetrics,
	};
};

export { useListingData };
