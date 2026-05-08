import type { ReactNode } from 'react';
import type { StyleProp, TextInputProps, ViewStyle } from 'react-native';

export type InputStyle = 'outline' | 'shaded';

export type InputStateStyle = 'default' | 'error' | 'warning' | 'success';

export interface InputBaseProps extends TextInputProps {
	inputStyle?: InputStyle;
	stateStyle?: InputStateStyle;
	textLabel?: string;
	helper?: string;
	leftIcon?: ReactNode;
	rightIcon?: ReactNode;
	disabled?: boolean;
	wrapperStyle?: StyleProp<ViewStyle>;
}
