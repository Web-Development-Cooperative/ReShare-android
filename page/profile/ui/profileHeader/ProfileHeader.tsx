import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { ButtonBase } from '@/shared/ui/buttons';
import { Avatar, Rating } from '@/shared/ui/others';
import { UIText12Reg, UIText14SB } from '@/shared/ui/paragraphs';
import { BgBorderDefault } from '@/shared/ui/wrappers';

import type { ProfileHeaderProps } from '../../model/profilePage.types';
import { styles } from './ProfileHeader.styles';

const ProfileHeader = ({
	profile,
	onEditPress,
	onLogoutPress,
}: ProfileHeaderProps) => {
	const fullName = profile
		? `${profile.firstName} ${profile.lastName}`
		: '...';

	const since = profile ? new Date(profile.createdAt).getFullYear() : '...';

	return (
		<BgBorderDefault style={styles.card}>
			<View style={styles.row}>
				<Avatar
					shape="square"
					size="huge"
					src={profile?.avatarUrl ?? undefined}
				/>
				<View style={styles.info}>
					<UIText14SB>{fullName}</UIText14SB>
					<Rating rating={profile?.rating ?? 0} size="medium" right />
					<TouchableOpacity>
						<UIText12Reg style={styles.link}>
							{profile?.reviewCount ?? 0} отзыва
						</UIText12Reg>
					</TouchableOpacity>
					<UIText12Reg style={styles.date}>
						На платформе с {since}
					</UIText12Reg>
				</View>
			</View>

			<View style={styles.actions}>
				<ButtonBase
					color="brand"
					style={styles.btnEdit}
					onPress={onEditPress}
				>
					<Ionicons name="pencil-outline" size={16} color="#FFF" />
					<UIText14SB style={styles.btnTextEdit}>
						Редактировать профиль
					</UIText14SB>
				</ButtonBase>
				<ButtonBase
					color="transparent"
					withBorder
					style={styles.btnShare}
				>
					<Ionicons
						name="share-social-outline"
						size={18}
						color={COLOR_TEXT['text-primary']}
					/>
				</ButtonBase>
				<ButtonBase
					color="transparent"
					withBorder
					style={styles.btnShare}
					onPress={onLogoutPress}
				>
					<Ionicons
						name="log-out-outline"
						size={18}
						color={COLOR_TEXT['text-primary']}
					/>
				</ButtonBase>
			</View>
		</BgBorderDefault>
	);
};

export { ProfileHeader };
