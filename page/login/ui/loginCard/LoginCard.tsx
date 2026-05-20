import { View } from 'react-native';

import { ButtonBase } from '@/shared/ui/buttons';
import { AuthForm } from '@/shared/ui/others';
import { UIText14Reg } from '@/shared/ui/paragraphs';

import { SocialButtons } from '../socialButtons/SocialButtons';

import { styles } from './LoginCard.styles';

import type { ILoginCard } from '../../model/loginCard.types';

const LoginCard: ILoginCard = ({
	typeForm,
	value,
	errors,
	onChange,
	onSubmit,
	onToggleType,
}) => {
	return (
		<View style={styles.card}>
			<AuthForm
				typeForm={typeForm}
				value={value}
				errors={errors}
				onChange={onChange}
				onSubmit={onSubmit}
			/>
			<View style={styles.dividerRow}>
				<View style={styles.dividerLine} />
				<UIText14Reg style={styles.dividerText}>Или</UIText14Reg>
				<View style={styles.dividerLine} />
			</View>
			<ButtonBase color="outline" withBorder onPress={onToggleType}>
				<UIText14Reg style={styles.outlineBtnText}>
					{typeForm === 'login'
						? 'Нет аккаунта? Зарегистрироваться'
						: 'Уже есть аккаунт? Войти'}
				</UIText14Reg>
			</ButtonBase>
			<SocialButtons />
		</View>
	);
};
export { LoginCard };
