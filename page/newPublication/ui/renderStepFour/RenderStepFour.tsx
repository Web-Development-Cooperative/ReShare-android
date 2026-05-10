import { Text, View } from 'react-native';

import { Heading24, Paragraph14Reg } from '@/shared/ui/paragraphs';

import { styles } from './RenderStepFour.styles';

const RenderStepFour = ({ weight = 200 }: { weight?: number | string }) => {
	return (
		<View style={styles.container}>
			<View style={styles.top}>
				<View style={styles.checkmark}>
					<Text style={styles.checkmarkText}>✓</Text>
				</View>
				<View style={styles.topText}>
					<Text style={styles.title}>Объявление опубликовано</Text>
					<Paragraph14Reg style={styles.subtitle}>
						После небольшой проверки оно станет{'\n'}доступно всем
						пользователям сервиса
					</Paragraph14Reg>
				</View>
			</View>

			<View style={styles.bottom}>
				<Heading24>{weight} кг</Heading24>
				<Paragraph14Reg style={styles.subtitle}>
					Будет спасено от захоронения{'\n'}на полигоне
				</Paragraph14Reg>
			</View>
		</View>
	);
};

export { RenderStepFour };
