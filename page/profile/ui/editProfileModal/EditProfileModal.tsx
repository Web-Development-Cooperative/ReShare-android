import { Ionicons } from '@expo/vector-icons';
import {
	ActivityIndicator,
	Image,
	Modal,
	Pressable,
	StyleSheet,
	TouchableOpacity,
	View,
} from 'react-native';

import {
	COLOR_BASE,
	COLOR_BG,
	COLOR_TEXT,
} from '@/shared/assets/styles/color.styles';
import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase } from '@/shared/ui/inputs';
import { UIText12Reg, UIText14SB } from '@/shared/ui/paragraphs';

import type { useEditProfileModal } from '../../lib/useEditProfileModal';

type EditProfileModalProps = ReturnType<typeof useEditProfileModal>;

const EditProfileModal = ({
	visible,
	close,
	form,
	handleChange,
	handlePickAvatar,
	localAvatarUri,
	handleSave,
	isLoading,
	isError,
	profile,
}: EditProfileModalProps) => {
	const avatarSource = localAvatarUri ?? profile?.avatarUrl ?? null;

	return (
		<Modal
			visible={visible}
			transparent
			animationType="fade"
			onRequestClose={close}
		>
			<Pressable style={styles.overlay} onPress={close}>
				<Pressable style={styles.sheet} onPress={() => {}}>
					<View style={styles.header}>
						<UIText14SB>Редактировать профиль</UIText14SB>
						<Pressable onPress={close} hitSlop={12}>
							<UIText14SB style={styles.closeBtn}>✕</UIText14SB>
						</Pressable>
					</View>

					<View style={styles.avatarRow}>
						<TouchableOpacity
							style={styles.avatarWrap}
							onPress={handlePickAvatar}
							activeOpacity={0.75}
						>
							{avatarSource ? (
								<Image
									source={{ uri: avatarSource }}
									style={styles.avatarImg}
								/>
							) : (
								<View style={styles.avatarPlaceholder}>
									<Ionicons
										name="person"
										size={36}
										color={COLOR_BASE['black-25a']}
									/>
								</View>
							)}
							<View style={styles.avatarOverlay}>
								<Ionicons
									name="camera-outline"
									size={20}
									color="#fff"
								/>
							</View>
						</TouchableOpacity>
						{localAvatarUri && (
							<UIText12Reg style={styles.avatarHint}>
								Новое фото выбрано
							</UIText12Reg>
						)}
					</View>

					<InputBase
						textLabel="Имя"
						value={form.firstName}
						onChangeText={(v) => handleChange('firstName', v)}
						placeholder="Иван"
						wrapperStyle={styles.input}
					/>
					<InputBase
						textLabel="Фамилия"
						value={form.lastName}
						onChangeText={(v) => handleChange('lastName', v)}
						placeholder="Иванов"
						wrapperStyle={styles.input}
					/>
					<InputBase
						textLabel="Город"
						value={form.city}
						onChangeText={(v) => handleChange('city', v)}
						placeholder="Москва"
						wrapperStyle={styles.input}
					/>
					<InputBase
						textLabel="О себе"
						value={form.bio}
						onChangeText={(v) => handleChange('bio', v)}
						placeholder="Расскажите о себе"
						multiline
						numberOfLines={3}
						wrapperStyle={styles.input}
					/>

					{isError && (
						<UIText12Reg style={styles.error}>
							Не удалось сохранить. Попробуйте ещё раз.
						</UIText12Reg>
					)}

					<View style={styles.actions}>
						<ButtonBase
							color="transparent"
							withBorder
							style={styles.btnCancel}
							onPress={close}
						>
							<UIText14SB>Отмена</UIText14SB>
						</ButtonBase>
						<ButtonBase
							color="brand"
							style={styles.btnSave}
							onPress={handleSave}
							disabled={isLoading}
						>
							{isLoading ? (
								<ActivityIndicator color="#fff" size="small" />
							) : (
								<UIText14SB style={styles.btnSaveText}>
									Сохранить
								</UIText14SB>
							)}
						</ButtonBase>
					</View>
				</Pressable>
			</Pressable>
		</Modal>
	);
};

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		backgroundColor: 'rgba(0,0,0,0.45)',
		justifyContent: 'center',
		alignItems: 'center',
		padding: 24,
	},
	sheet: {
		backgroundColor: COLOR_BG['bg-default'],
		borderRadius: 16,
		padding: 20,
		width: '100%',
		gap: 4,
	},
	header: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 12,
	},
	closeBtn: { color: COLOR_BASE['black-50a'], fontSize: 18 },
	avatarRow: { alignItems: 'center', marginBottom: 16, gap: 6 },
	avatarWrap: {
		width: 80,
		height: 80,
		borderRadius: 40,
		overflow: 'hidden',
		position: 'relative',
	},
	avatarImg: { width: 80, height: 80, borderRadius: 40 },
	avatarPlaceholder: {
		width: 80,
		height: 80,
		borderRadius: 40,
		backgroundColor: COLOR_BASE['very-pale-blue'],
		alignItems: 'center',
		justifyContent: 'center',
	},
	avatarOverlay: {
		...StyleSheet.absoluteFillObject,
		backgroundColor: 'rgba(0,0,0,0.35)',
		alignItems: 'center',
		justifyContent: 'center',
	},
	avatarHint: { color: COLOR_TEXT['text-positive'] },
	input: { marginBottom: 8 },
	error: { color: COLOR_TEXT['text-negative'], marginTop: 4 },
	actions: { flexDirection: 'row', gap: 10, marginTop: 12 },
	btnCancel: { flex: 1 },
	btnSave: { flex: 1 },
	btnSaveText: { color: '#fff' },
});

export { EditProfileModal };
