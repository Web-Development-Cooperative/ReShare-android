import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { COLOR_TEXT } from '@/shared/assets/styles/color.styles';
import { textareaStyles } from './TextareaBase.styles';
import type { TextareaBaseProps } from './TextareaBase.types';

const TextareaBase = ({
	inputStyle = 'outline',
	stateStyle = 'default',
	textLabel,
	helper,
	disabled = false,
	wrapperStyle,
	minHeight = 80,
	maxHeight = 300,
	...props
}: TextareaBaseProps) => {
	const [focused, setFocused] = useState(false);

	const stateSpecificStyle = disabled
		? textareaStyles.disabledState
		: stateStyle === 'error'
			? textareaStyles.errorState
			: stateStyle === 'warning'
				? textareaStyles.warningState
				: stateStyle === 'success'
					? textareaStyles.successState
					: focused
						? textareaStyles.focusedState
						: textareaStyles.defaultState;

	const helperTextStyle =
		stateStyle === 'error'
			? textareaStyles.helperError
			: stateStyle === 'warning'
				? textareaStyles.helperWarning
				: stateStyle === 'success'
					? textareaStyles.helperSuccess
					: null;

	return (
		<View style={[textareaStyles.wrapper, wrapperStyle]}>
			{textLabel && <Text style={textareaStyles.label}>{textLabel}</Text>}
			<TextInput
				style={[
					textareaStyles.input,
					textareaStyles[inputStyle],
					stateSpecificStyle,
					{ minHeight, maxHeight },
				]}
				multiline
				placeholderTextColor={COLOR_TEXT['text-tertiary'].trim()}
				editable={!disabled}
				onFocus={() => setFocused(true)}
				onBlur={() => setFocused(false)}
				{...props}
			/>
			{helper && (
				<Text style={[textareaStyles.helper, helperTextStyle]}>
					{helper}
				</Text>
			)}
		</View>
	);
};

export { TextareaBase };
