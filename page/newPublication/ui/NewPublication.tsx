import { Ionicons } from '@expo/vector-icons';
import {
	ActivityIndicator,
	ScrollView,
	StatusBar,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG, COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { ButtonBase } from '@/shared/ui/buttons';
import { Paragraph16Reg, UIText14SB } from '@/shared/ui/paragraphs';

import { useNewPublication } from '../lib/useNewPublication';
import { RenderStepFour } from './renderStepFour/RenderStepFour';
import { RenderStepOne } from './renderStepOne/RenderStepOne';
import { RenderStepThree } from './renderStepThree/RenderStepThree';
import { RenderStepTwo } from './renderStepTwo/RenderStepTwo';

import { styles } from './NewPublication.styles';

const NewPublication = () => {
	const {
		currentStep,
		formData,
		errors,
		updateFormData,
		isPublishing,
		handleNext,
		handleBack,
		handlePublish,
		handleCreateAnother,
		handleGoAll,
		setErrors,
		router,
	} = useNewPublication();

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>

			<View style={styles.header}>
				<TouchableOpacity
					onPress={() => router.back()}
					style={styles.closeBtn}
				>
					<Ionicons
						name="close"
						size={24}
						color={COLOR_TEXT['text-primary'].trim()}
					/>
				</TouchableOpacity>
				<View style={styles.headerTitle}>
					<Text style={styles.headerText}>Новое объявление</Text>
					{currentStep <= 3 && (
						<Paragraph16Reg>Шаг {currentStep} из 3</Paragraph16Reg>
					)}
				</View>
			</View>

			{currentStep <= 3 && (
				<View style={styles.stepsRow}>
					{[1, 2, 3].map((step) => (
						<View
							key={step}
							style={[
								styles.stepBar,
								step <= currentStep
									? styles.stepBarActive
									: styles.stepBarInactive,
							]}
						/>
					))}
				</View>
			)}

			<ScrollView
				style={styles.scrollView}
				contentContainerStyle={styles.scrollContent}
				keyboardShouldPersistTaps="handled"
			>
				{currentStep === 1 && (
					<RenderStepOne
						formData={formData}
						updateFormData={updateFormData}
						errors={errors}
						setErrors={setErrors}
					/>
				)}
				{currentStep === 2 && (
					<RenderStepTwo
						formData={formData}
						updateFormData={updateFormData}
						errors={errors}
						setErrors={setErrors}
					/>
				)}
				{currentStep === 3 && <RenderStepThree formData={formData} />}
				{currentStep === 4 && (
					<RenderStepFour weight={formData.weightGrams} />
				)}
			</ScrollView>

			<View style={styles.buttonsRow}>
				{currentStep > 1 && currentStep <= 3 && (
					<ButtonBase
						color="outline"
						onPress={handleBack}
						style={styles.buttonFlex}
					>
						<UIText14SB style={styles.buttonLabelOutline}>
							Назад
						</UIText14SB>
					</ButtonBase>
				)}
				{currentStep < 3 && (
					<ButtonBase
						color="brand"
						onPress={handleNext}
						style={styles.buttonFlex}
					>
						<UIText14SB style={styles.buttonLabel}>
							Далее
						</UIText14SB>
					</ButtonBase>
				)}
				{currentStep === 3 && (
					<ButtonBase
						color="brand"
						onPress={handlePublish}
						disabled={isPublishing}
						style={styles.buttonFlex}
					>
						{isPublishing ? (
							<ActivityIndicator color="#fff" size="small" />
						) : (
							<UIText14SB style={styles.buttonLabel}>
								Опубликовать
							</UIText14SB>
						)}
					</ButtonBase>
				)}
				{currentStep === 4 && (
					<>
						<ButtonBase
							color="brand"
							onPress={handleCreateAnother}
							style={styles.buttonFlex}
						>
							<UIText14SB style={styles.buttonLabel}>
								Создать ещё
							</UIText14SB>
						</ButtonBase>
						<ButtonBase
							color="outline"
							onPress={handleGoAll}
							style={styles.buttonFlex}
						>
							<UIText14SB style={styles.buttonLabelOutline}>
								К объявлениям
							</UIText14SB>
						</ButtonBase>
					</>
				)}
			</View>
		</SafeAreaView>
	);
};

export { NewPublication };
