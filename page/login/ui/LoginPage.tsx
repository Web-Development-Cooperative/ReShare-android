import {
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLoginPage } from '../lib/useLoginPage.hook';
import { LoginCard } from './loginCard/LoginCard';
import { LoginFooter } from './loginFooter/LoginFooter';
import { LoginLogo } from './loginLogo/LoginLogo';

import { styles } from './LoginPage.styles';

const LoginPage = () => {
	const { typeForm, value, errors, isLoading, handlers } = useLoginPage();
	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
			<KeyboardAvoidingView
				style={styles.flex}
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			>
				<ScrollView
					contentContainerStyle={styles.scroll}
					showsVerticalScrollIndicator={false}
					keyboardShouldPersistTaps="handled"
				>
					<LoginLogo />
					<LoginCard
						typeForm={typeForm}
						value={value}
						errors={errors}
						isLoading={isLoading}
						onSubmit={handlers.onSubmit}
						onChange={handlers.onChange}
						onToggleType={handlers.onToggleType}
					/>
					<LoginFooter />
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
};

export { LoginPage };
