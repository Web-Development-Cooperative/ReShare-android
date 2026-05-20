import { View } from 'react-native';

import { InputBase, TextareaBase } from '@/shared/ui/inputs/';
import { Dropdown } from '@/shared/ui/others';
import { UIText12Reg, UIText14SB } from '@/shared/ui/paragraphs';

import { TRANSFER_METHOD_OPTIONS } from './AdEditForm.consts';

import { styles } from './AdEditForm.styles';

import type { IAdEditForm } from './AdEditForm.types';

const AdEditForm: IAdEditForm = ({ form, errors, isSaving, onChange }) => {
	return (
		<>
			<InputBase
				textLabel="Название"
				value={form.title}
				onChangeText={(v) => onChange('title', v)}
				stateStyle={errors.title ? 'error' : 'default'}
				helper={errors.title}
			/>
			<TextareaBase
				textLabel="Описание"
				value={form.description}
				onChangeText={(v) => onChange('description', v)}
				stateStyle={errors.description ? 'error' : 'default'}
				helper={errors.description}
			/>
			<View style={styles.section}>
				<UIText14SB style={styles.sectionTitle}>
					Способ передачи
				</UIText14SB>
				<Dropdown
					options={TRANSFER_METHOD_OPTIONS}
					value={form.transferMethod}
					onChange={(v) => onChange('transferMethod', v)}
					placeholder="Выберите способ"
				/>
				{errors.transferMethod && (
					<UIText12Reg style={{ color: 'red', marginTop: 4 }}>
						{errors.transferMethod}
					</UIText12Reg>
				)}
			</View>
			<InputBase
				textLabel="Город"
				value={form.city}
				onChangeText={(v) => onChange('city', v)}
				stateStyle={errors.city ? 'error' : 'default'}
				helper={errors.city}
			/>
			<InputBase
				textLabel="Вес (г)"
				value={form.weightGrams.toString()}
				keyboardType="numeric"
				onChangeText={(v) => {
					if (v.includes('.')) return;
					if (isNaN(+v)) return;
					onChange('weightGrams', v);
				}}
				stateStyle={errors.weightGrams ? 'error' : 'default'}
				helper={errors.weightGrams}
			/>
		</>
	);
};

export { AdEditForm };
