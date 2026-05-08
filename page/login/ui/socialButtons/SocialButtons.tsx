import { ButtonBase } from '@/shared/ui/buttons';
import { UIText14Reg } from '@/shared/ui/paragraphs';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';

import { styles } from './SocialButtons.styles';

const SocialButtons = () => {
	return (
		<View style={styles.socialBlock}>
			<ButtonBase color="shaded" withBorder style={styles.socialBtn}>
				<Ionicons name="logo-google" size={18} color="#4285F4" />
				<UIText14Reg>Войти через Google</UIText14Reg>
			</ButtonBase>

			<ButtonBase color="shaded" withBorder style={styles.socialBtn}>
				<Ionicons
					name="logo-apple"
					size={18}
					color={COLOR_TEXT['text-primary']}
				/>
				<UIText14Reg>Войти через Apple</UIText14Reg>
			</ButtonBase>
		</View>
	);
};

export { SocialButtons };
