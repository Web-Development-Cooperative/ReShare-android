import { InputBase } from '@/shared/ui/inputs';
import type { FC } from 'react';
import {
	Pressable,
	ScrollView,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { UniList } from '@/shared/ui/others';
import { dropdownStyles } from './Dropdown.styles';
import type { DropdownOption, DropdownProps } from './Dropdown.types';
import { useDropdown } from './useDropdown.hook';

const Dropdown: FC<DropdownProps> = ({
	options,
	multiple = false,
	value,
	onChange,
	placeholder = 'Выберите',
	disabled = false,
}) => {
	const {
		open,
		setOpen,
		selected,
		toggleOption,
		renderValueText,
		optionsWithId,
	} = useDropdown({ options, multiple, value, onChange, disabled });

	const displayText = renderValueText();

	return (
		<View style={dropdownStyles.wrapper}>
			<InputBase
				value={displayText}
				placeholder={placeholder}
				editable={false}
				disabled={disabled}
				onPressIn={() => !disabled && setOpen((s) => !s)}
				rightIcon={
					displayText !== '' ? (
						<TouchableOpacity
							onPress={() => !disabled && onChange?.('')}
							style={dropdownStyles.clearBtn}
						>
							<Text style={dropdownStyles.clearText}>✕</Text>
						</TouchableOpacity>
					) : (
						<Text style={{ fontSize: 12 }}>▼</Text>
					)
				}
			/>

			{open && (
				<View style={dropdownStyles.panel}>
					<ScrollView
						keyboardShouldPersistTaps="handled"
						nestedScrollEnabled
					>
						<UniList
							items={optionsWithId}
							renderItem={(
								opt: DropdownOption & { id: string | number },
							) => {
								const isSelected = selected.includes(opt.value);
								return (
									<Pressable
										onPress={() => toggleOption(opt)}
										style={[
											dropdownStyles.option,
											isSelected &&
												dropdownStyles.optionSelected,
											opt.bgColor
												? {
														backgroundColor:
															opt.bgColor,
													}
												: undefined,
										]}
									>
										<Text
											style={[
												dropdownStyles.optionText,
												opt.textColor
													? { color: opt.textColor }
													: undefined,
											]}
										>
											{multiple
												? isSelected
													? '☑ '
													: '☐ '
												: ''}
											{opt.label}
										</Text>
									</Pressable>
								);
							}}
						/>
					</ScrollView>
				</View>
			)}
		</View>
	);
};

export { Dropdown };
export type { DropdownOption };
