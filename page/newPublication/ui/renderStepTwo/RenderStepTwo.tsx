import { Text, View } from 'react-native';

import { InputBase, Toggle } from '@/shared/ui/inputs';

import { useRenderStepTwo } from '../../lib/useRenderStepTwo';
import { TRANSFER_METHOD_OPTIONS } from '../../model/newPublication.consts';

import { stepStyles } from '../steps.styles';

import type {
	StepProps,
	TransferMethod,
} from '../../model/newPublication.types';

const RenderStepTwo = ({
	formData,
	updateFormData,
	errors,
	setErrors,
}: StepProps) => {
	const {
		savedAddress,
		toggleSavedAddress,
		updateAddress,
		toggleDeliveryType,
	} = useRenderStepTwo({ formData, updateFormData, errors, setErrors });

	return (
		<View style={{ gap: 20 }}>
			{/* Location */}
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Местоположение *</Text>
				<InputBase
					placeholder="Город, район, улица"
					value={formData.location || ''}
					onChangeText={updateAddress}
					stateStyle={errors.location ? 'error' : 'default'}
					helper={errors.location}
				/>
				<Toggle
					label="Сохранить адрес для будущих объявлений"
					value={savedAddress}
					onChange={toggleSavedAddress}
				/>
			</View>

			{/* Transfer Methods */}
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Способы передачи *</Text>
				{TRANSFER_METHOD_OPTIONS.map((opt) => (
					<Toggle
						key={opt.value}
						label={opt.label}
						value={formData.transferMethod === opt.value}
						onChange={(enabled) => {
							if (enabled) {
								toggleDeliveryType(opt.value as TransferMethod);
							}
						}}
						error={!!errors.transferMethod}
					/>
				))}
				{errors.transferMethod && (
					<Text style={stepStyles.errorText}>
						{errors.transferMethod}
					</Text>
				)}
			</View>
		</View>
	);
};

export { RenderStepTwo };
