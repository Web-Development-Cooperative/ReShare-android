import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase } from '@/shared/ui/inputs';
import type { FC } from 'react';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { authFormStyles } from './AuthForm.styles';
import type { AuthFormProps } from './AuthForm.types';

const AuthForm: FC<AuthFormProps> = ({
	typeForm,
	value,
	errors,
	onChange,
	onSubmit,
}) => {
	const [showPassword, setShowPassword] = useState(false);

	const title = typeForm === 'login' ? 'Войти' : 'Регистрация';
	const submitLabel = typeForm === 'login' ? 'Войти' : 'Зарегистрироваться';

	return (
		<View style={authFormStyles.container}>
			<View style={authFormStyles.textContent}>
				<Text style={authFormStyles.title}>{title}</Text>
				<Text style={authFormStyles.subtitle}>
					Станьте частью сообщества, где хорошие вещи находят новых
					владельцев.
				</Text>
			</View>

			<View style={authFormStyles.inputsContent}>
				<InputBase
					value={value?.login ?? value?.email ?? ''}
					onChangeText={(t) =>
						onChange?.(typeForm === 'login' ? 'login' : 'email', t)
					}
					textLabel="Email"
					placeholder="Email"
					keyboardType="email-address"
					autoCapitalize="none"
					stateStyle={
						errors?.login || errors?.email ? 'error' : 'default'
					}
					helper={errors?.login || errors?.email}
				/>

				{typeForm === 'reg' && (
					<>
						<InputBase
							value={value?.firstName ?? ''}
							onChangeText={(t) => onChange?.('firstName', t)}
							textLabel="Имя"
							placeholder="Имя"
							stateStyle={errors?.firstName ? 'error' : 'default'}
							helper={errors?.firstName}
						/>
						<InputBase
							value={value?.lastName ?? ''}
							onChangeText={(t) => onChange?.('lastName', t)}
							textLabel="Фамилия"
							placeholder="Фамилия"
							stateStyle={errors?.lastName ? 'error' : 'default'}
							helper={errors?.lastName}
						/>
						<InputBase
							value={value?.phone ?? ''}
							onChangeText={(t) => onChange?.('phone', t)}
							textLabel="Телефон"
							placeholder="Телефон"
							keyboardType="phone-pad"
							stateStyle={errors?.phone ? 'error' : 'default'}
							helper={errors?.phone}
						/>
					</>
				)}

				<InputBase
					value={value?.password ?? ''}
					onChangeText={(t) => onChange?.('password', t)}
					textLabel="Пароль"
					placeholder="Пароль"
					secureTextEntry={!showPassword}
					stateStyle={errors?.password ? 'error' : 'default'}
					helper={errors?.password}
					rightIcon={
						<Text
							onPress={() => setShowPassword((p) => !p)}
							style={{ fontSize: 16 }}
						>
							{showPassword ? '🚧' : '👁️'}
						</Text>
					}
				/>
			</View>

			<ButtonBase color="brand" onPress={onSubmit}>
				<Text
					style={{ color: '#fff', fontWeight: '600', fontSize: 16 }}
				>
					{submitLabel}
				</Text>
			</ButtonBase>
		</View>
	);
};

export { AuthForm };
