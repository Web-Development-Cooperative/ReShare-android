import { Ionicons } from '@expo/vector-icons';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';

import { ButtonBase } from '@/shared/ui/buttons';
import { InputBase, TextareaBase } from '@/shared/ui/inputs';
import { Dropdown } from '@/shared/ui/others';
import { UIText12Reg, UIText14Reg, UIText14SB } from '@/shared/ui/paragraphs';

import { useRenderStepOne } from '../../lib/useRenderStepOne';
import {
	CONDITION_OPTIONS,
	TYPE_OPTIONS,
	TYPE_OPTIONS_EN,
} from '../../model/newPublication.consts';

import { stepStyles } from '../steps.styles';

import type { StepProps } from '../../model/newPublication.types';

const RenderStepOne = ({
	formData,
	updateFormData,
	errors,
	setErrors,
}: StepProps) => {
	const {
		optionsCategory,
		updateType,
		addPhoto,
		removePhoto,
		updateTitle,
		updateWeight,
		updateCategory,
		updateCondition,
		updateDescription,
		updateTags,
	} = useRenderStepOne({ formData, updateFormData, errors, setErrors });

	return (
		<View style={{ gap: 20 }}>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Тип объявления *</Text>
				<View style={stepStyles.typeButtonsRow}>
					{TYPE_OPTIONS.map((type) => {
						const isActive =
							formData.transferType === TYPE_OPTIONS_EN[type];
						return (
							<ButtonBase
								key={type}
								color={isActive ? 'brand' : 'outline'}
								stateStyle={
									errors.transferType ? 'error' : 'default'
								}
								onPress={() =>
									updateType(TYPE_OPTIONS_EN[type])
								}
								style={stepStyles.typeButton}
							>
								<UIText14SB
									style={
										isActive ? { color: '#fff' } : undefined
									}
								>
									{type}
								</UIText14SB>
							</ButtonBase>
						);
					})}
				</View>
				{errors.transferType && (
					<Text style={stepStyles.errorText}>
						{errors.transferType}
					</Text>
				)}
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Фотографии *</Text>
				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					contentContainerStyle={stepStyles.photosRow}
				>
					{(formData.photos?.length ?? 0) < 4 && (
						<TouchableOpacity
							style={[
								stepStyles.photoAdd,
								errors.photos
									? stepStyles.photoAddError
									: undefined,
							]}
							onPress={addPhoto}
						>
							<Ionicons
								name="camera-outline"
								size={28}
								color="rgba(0,0,0,0.3)"
							/>
							<UIText14Reg
								style={{
									color: 'rgba(0,0,0,0.4)',
									marginTop: 2,
								}}
							>
								Добавить
							</UIText14Reg>
						</TouchableOpacity>
					)}
					{(formData.photos || []).map((uri, index) => (
						<View key={index} style={stepStyles.photoItem}>
							<Image
								source={{ uri }}
								style={stepStyles.photoPreview}
							/>
							<TouchableOpacity
								style={stepStyles.photoRemove}
								onPress={() => removePhoto(index)}
							>
								<Ionicons name="close" size={14} color="#fff" />
							</TouchableOpacity>
						</View>
					))}
				</ScrollView>
				<UIText14Reg style={stepStyles.helperText}>
					До 4 штук
				</UIText14Reg>
				{errors.photos && (
					<Text style={stepStyles.errorText}>{errors.photos}</Text>
				)}
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Название *</Text>
				<InputBase
					placeholder="Что вы хотите отдать?"
					value={formData.title || ''}
					onChangeText={updateTitle}
					stateStyle={errors.title ? 'error' : 'default'}
					helper={errors.title}
				/>
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Вес (кг) *</Text>
				<InputBase
					placeholder="Введите вес вещи"
					value={formData.weightGrams || ''}
					onChangeText={updateWeight}
					keyboardType="numeric"
					stateStyle={errors.weightGrams ? 'error' : 'default'}
					helper={errors.weightGrams}
				/>
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Категория *</Text>
				<Dropdown
					options={optionsCategory}
					value={formData.categoryId}
					onChange={updateCategory}
					placeholder="Выберите категорию"
				/>
				{errors.categoryId && (
					<Text style={stepStyles.errorText}>
						{errors.categoryId}
					</Text>
				)}
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Состояние вещи</Text>
				<Dropdown
					options={CONDITION_OPTIONS}
					value={formData.condition}
					onChange={updateCondition}
					placeholder="Выберите состояние вещи"
				/>
				{errors.condition && (
					<Text style={stepStyles.errorText}>{errors.condition}</Text>
				)}
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Описание *</Text>
				<TextareaBase
					placeholder="Опишите вашу вещь и важные детали"
					value={formData.description || ''}
					onChangeText={updateDescription}
					stateStyle={errors.description ? 'error' : 'default'}
					helper={errors.description}
				/>
			</View>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>Теги</Text>
				<InputBase
					placeholder="Например: одежда, книги, электроника"
					value={formData.tags?.join(', ') || ''}
					onChangeText={updateTags}
					stateStyle="default"
					helper="Введите теги через запятую"
				/>
				{(formData.tags?.filter(Boolean).length ?? 0) > 0 && (
					<View style={stepStyles.tagsList}>
						{(formData.tags!.slice(-1)[0] !== ''
							? formData.tags!
							: formData.tags!.slice(0, -1)
						).map((tag, i) => (
							<View key={i} style={stepStyles.tag}>
								<UIText12Reg>{tag}</UIText12Reg>
							</View>
						))}
					</View>
				)}
			</View>
		</View>
	);
};

export { RenderStepOne };
