import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { Heading36 } from '@/shared/ui/paragraphs';

import { styles } from './LoginLogo.styles';

const LoginLogo = () => {
	return (
		<View style={styles.logoBlock}>
			<View style={styles.logoIconWrapper}>
				<MaterialCommunityIcons
					name="tree-outline"
					size={36}
					color={COLOR_TEXT['text-primary-inverse']}
				/>
			</View>
			<Heading36 style={styles.logoText}>ShareSphere</Heading36>
		</View>
	);
};

export { LoginLogo };
