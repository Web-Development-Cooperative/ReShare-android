import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';

import { COLOR_BASE } from '@/shared/assets/styles/color.styles';
import {
	UIText14Medium,
	UIText14Reg,
	UIText14SB,
} from '@/shared/ui/paragraphs';

import { styles } from './AdDetails.styles';

import type { IAdDetails } from './AdDetails.types';

const AdDetails: IAdDetails = ({
	title,
	description,
	transferMethod,
	tags,
	location,
}) => {
	return (
		<>
			{/* Title */}
			<Text style={styles.title}>{title}</Text>

			{/* Tags */}
			{tags.length > 0 && (
				<View style={styles.tagsRow}>
					{tags.map((item) => (
						<View key={item.id} style={styles.tag}>
							<UIText14Medium>{item.tag}</UIText14Medium>
						</View>
					))}
				</View>
			)}

			{/* Location */}
			<View style={styles.locationRow}>
				<Ionicons
					name="location-outline"
					size={15}
					color={COLOR_BASE['slate-grey']}
				/>
				<UIText14Reg style={styles.locationText}>
					{location}
				</UIText14Reg>
			</View>
			<TouchableOpacity>
				<UIText14SB style={styles.mapLink}>
					Показать на карте
				</UIText14SB>
			</TouchableOpacity>

			{/* Description */}
			<UIText14Reg style={styles.description}>{description}</UIText14Reg>

			{/* Transfer method */}
			<View style={styles.section}>
				<Text style={styles.sectionTitle}>Способы передачи</Text>
				<UIText14Reg style={styles.sectionText}>
					{transferMethod}
				</UIText14Reg>
			</View>
		</>
	);
};

export { AdDetails };
