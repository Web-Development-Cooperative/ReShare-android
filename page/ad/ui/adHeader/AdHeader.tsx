import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { styles } from './AdHeader.styles';

const AdHeader = () => {
	const insets = useSafeAreaInsets();
	return (
		<View style={[styles.headerOverlay, { paddingTop: insets.top + 12 }]}>
			<TouchableOpacity
				style={styles.headerIconBtn}
				onPress={() => router.back()}
			>
				<Ionicons name="arrow-back" size={22} color="#fff" />
			</TouchableOpacity>
			<View style={styles.headerRight}>
				<TouchableOpacity style={styles.headerIconBtn}>
					<Ionicons name="share-outline" size={22} color="#fff" />
				</TouchableOpacity>
				<TouchableOpacity style={styles.headerIconBtn}>
					<Ionicons name="heart-outline" size={22} color="#fff" />
				</TouchableOpacity>
			</View>
		</View>
	);
};

export { AdHeader };
