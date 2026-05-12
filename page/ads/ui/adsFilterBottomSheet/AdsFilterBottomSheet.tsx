import { useEffect, useMemo, useRef } from 'react';
import {
	Animated,
	Modal,
	PanResponder,
	Pressable,
	ScrollView,
	TouchableOpacity,
	View,
} from 'react-native';

import { Paragraph16Reg, UIText14SB } from '@/shared/ui/paragraphs';

import { AdsFilterChip } from '../adsFilterChip/AdsFilterChip';

import { styles } from './AdsFilterBottomSheet.styles';

import type { IAdsFilterBottomSheet } from '../../model/AdsFilterBottomSheet.types';

const SHEET_HEIGHT = 420;
const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY_THRESHOLD = 0.5;

const AdsFilterBottomSheet: IAdsFilterBottomSheet = ({
	visible,
	onClose,
	onReset,
	filterGroups,
	onFilterChange,
	totalCount,
}) => {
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

	return (
		<Modal
			visible={visible}
			transparent
			animationType="none"
			onRequestClose={closeWithAnimation}
			statusBarTranslucent
		>
			<Pressable style={styles.overlay} onPress={closeWithAnimation}>
				<Pressable>
					<Animated.View
						style={[
							styles.sheet,
							{ transform: [{ translateY: combinedY }] },
						]}
					>
						<View
							style={styles.handleArea}
							{...panResponder.panHandlers}
						>
							<View style={styles.handle} />
						</View>

						<View style={styles.header}>
							<Paragraph16Reg style={styles.headerTitle}>
								Фильтры
							</Paragraph16Reg>
							<TouchableOpacity onPress={onReset}>
								<UIText14SB style={styles.resetText}>
									Сбросить
								</UIText14SB>
							</TouchableOpacity>
						</View>

						{filterGroups.map((group) => (
							<View key={group.id} style={styles.group}>
								<UIText14SB style={styles.groupLabel}>
									{group.label}
								</UIText14SB>
								<ScrollView
									horizontal
									showsHorizontalScrollIndicator={false}
								>
									<View style={styles.chips}>
										<AdsFilterChip
											label="Все"
											isActive={
												group.activeValue === null
											}
											onPress={() =>
												onFilterChange(group.id, null)
											}
										/>
										{group.options.map((opt) => (
											<AdsFilterChip
												key={opt.id}
												label={opt.label}
												isActive={
													group.activeValue === opt.id
												}
												onPress={() =>
													onFilterChange(
														group.id,
														opt.id,
													)
												}
											/>
										))}
									</View>
								</ScrollView>
							</View>
						))}

						<TouchableOpacity
							style={styles.applyBtn}
							onPress={closeWithAnimation}
							activeOpacity={0.85}
						>
							<Paragraph16Reg style={styles.applyBtnText}>
								Показать {totalCount} результатов
							</Paragraph16Reg>
						</TouchableOpacity>
					</Animated.View>
				</Pressable>
			</Pressable>
		</Modal>
	);
};

export { AdsFilterBottomSheet };
