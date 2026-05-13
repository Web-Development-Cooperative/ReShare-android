import { Text, View } from 'react-native';

import { FC } from 'react';
import { styles } from './AdFooter.styles';

const AdFooter: FC<Record<'createdAt' | 'viewCount', string>> = ({
	createdAt,
	viewCount,
}) => {
	return (
		<View style={styles.footerRow}>
			<Text style={styles.footerText}>Опубликовано {createdAt}</Text>
			<Text style={styles.footerDot}>•</Text>
			<Text style={styles.footerText}>{viewCount} просмотров</Text>
		</View>
	);
};

export { AdFooter };
