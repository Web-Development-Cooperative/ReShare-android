import { useEffect, useMemo, useRef } from 'react';
import { Animated, PanResponder } from 'react-native';

import {
	SHEET_HEIGHT,
	SWIPE_THRESHOLD,
	SWIPE_VELOCITY_THRESHOLD,
} from '../model/adsFilterBottomSheet.conts';

import type { AdsFilterBottomSheetProps } from '../model/adsFilterBottomSheet.types';

const useAdsFilterBottomSheet = ({
	onClose,
	visible,
}: Pick<AdsFilterBottomSheetProps, 'onClose' | 'visible'>) => {
	const slideY = useRef(new Animated.Value(SHEET_HEIGHT)).current;
	const dragY = useRef(new Animated.Value(0)).current;

	const combinedY = useMemo(
		() => Animated.add(slideY, dragY),
		[slideY, dragY],
	);

	const closeWithAnimation = () => {
		Animated.timing(slideY, {
			toValue: SHEET_HEIGHT,
			duration: 220,
			useNativeDriver: true,
		}).start(() => {
			dragY.setValue(0);
			onClose();
		});
	};

	useEffect(() => {
		if (visible) {
			dragY.setValue(0);
			Animated.timing(slideY, {
				toValue: 0,
				duration: 300,
				useNativeDriver: true,
			}).start();
		} else {
			slideY.setValue(SHEET_HEIGHT);
		}
	}, [visible, slideY, dragY]);

	const panResponder = useRef(
		PanResponder.create({
			onStartShouldSetPanResponder: () => true,
			onMoveShouldSetPanResponder: (_, gs) => gs.dy > 5,
			onPanResponderMove: (_, gs) => {
				if (gs.dy > 0) {
					dragY.setValue(gs.dy);
				}
			},
			onPanResponderRelease: (_, gs) => {
				if (
					gs.dy > SWIPE_THRESHOLD ||
					gs.vy > SWIPE_VELOCITY_THRESHOLD
				) {
					closeWithAnimation();
				} else {
					Animated.spring(dragY, {
						toValue: 0,
						useNativeDriver: true,
					}).start();
				}
			},
		}),
	).current;

	return { combinedY, panResponder, closeWithAnimation };
};

export { useAdsFilterBottomSheet };
