import { Paragraph14Reg } from '@/shared/ui/paragraphs';
import { Text } from 'react-native';

import { styles } from './LoginFooter.styles';

const LoginFooter = () => {
	return (
		<Paragraph14Reg style={styles.footerText}>
			Продолжая, вы соглашаетесь{' '}
			<Text style={styles.footerLink}>с условиями</Text> сервиса и
			подтверждаете, что ознакомились{' '}
			<Text style={styles.footerLink}>
				с политикой конфиденциальности
			</Text>
			.
		</Paragraph14Reg>
	);
};

export { LoginFooter };
