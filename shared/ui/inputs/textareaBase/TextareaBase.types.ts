import type { StyleProp, TextInputProps, ViewStyle } from 'react-native';

export type TextareaInputStyle = 'outline' | 'shaded';

export type TextareaStateStyle = 'default' | 'error' | 'warning' | 'success';

export interface TextareaBaseProps extends TextInputProps {
	inputStyle?: TextareaInputStyle;
	stateStyle?: TextareaStateStyle;
	textLabel?: string;
	helper?: string;
	disabled?: boolean;
	wrapperStyle?: StyleProp<ViewStyle>;
	minHeight?: number;
	maxHeight?: number;
}
