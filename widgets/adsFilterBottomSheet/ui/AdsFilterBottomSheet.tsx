import {
	Animated,
	Modal,
	Pressable,
	ScrollView,
	TouchableOpacity,
	View,
} from 'react-native';

import { FilterChip } from '@/shared/ui/others';
import { Paragraph16Reg, UIText14SB } from '@/shared/ui/paragraphs';

import { useAdsFilterBottomSheet } from '../lib/useAdsFilterBottomSheet.hook';

import { styles } from './AdsFilterBottomSheet.styles';

import type { IAdsFilterBottomSheet } from '../model/adsFilterBottomSheet.types';

const AdsFilterBottomSheet: IAdsFilterBottomSheet = ({
	visible,
	onClose,
	onReset,
	filterGroups,
	onFilterChange,
	totalCount,
}) => {
	const { combinedY, panResponder, closeWithAnimation } =
		useAdsFilterBottomSheet({
			onClose,
			visible,
		});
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
										<FilterChip
											label="Все"
											isActive={
												group.activeValue === null
											}
											onPress={() =>
												onFilterChange(group.id, null)
											}
										/>
										{group.options.map((opt) => (
											<FilterChip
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
