import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { inputStyles } from './InputBase.styles';
import type { InputBaseProps } from './InputBase.types';

const InputBase = ({
	inputStyle = 'outline',
	stateStyle = 'default',
	textLabel,
	helper,
	leftIcon,
	rightIcon,
	disabled = false,
	wrapperStyle,
	...props
}: InputBaseProps) => {
	const [focused, setFocused] = useState(false);

	const containerStateStyle = disabled
		? inputStyles.containerDisabled
		: stateStyle === 'error'
			? inputStyles.containerError
			: stateStyle === 'warning'
				? inputStyles.containerWarning
				: stateStyle === 'success'
					? inputStyles.containerSuccess
					: focused
						? inputStyles.containerFocused
						: inputStyles.containerDefault;

	const helperTextStyle =
		stateStyle === 'error'
			? inputStyles.helperError
			: stateStyle === 'warning'
				? inputStyles.helperWarning
				: stateStyle === 'success'
					? inputStyles.helperSuccess
					: null;

	return (
		<View style={[inputStyles.wrapper, wrapperStyle]}>
			{textLabel && <Text style={inputStyles.label}>{textLabel}</Text>}
			<View
				style={[
					inputStyles.container,
					inputStyles[inputStyle],
					containerStateStyle,
				]}
			>
				{leftIcon}
				<TextInput
					style={inputStyles.input}
					placeholderTextColor={COLOR_TEXT['text-tertiary'].trim()}
					editable={!disabled}
					onFocus={() => setFocused(true)}
					onBlur={() => setFocused(false)}
					{...props}
				/>
				{rightIcon}
			</View>
			{helper && (
				<Text style={[inputStyles.helper, helperTextStyle]}>
					{helper}
				</Text>
			)}
		</View>
	);
};

export { InputBase };
