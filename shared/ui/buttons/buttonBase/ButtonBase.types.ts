import type { ReactNode } from 'react';
import type { StyleProp, PressableProps, ViewStyle } from 'react-native';

export type ButtonColor =
	| 'transparent'
	| 'filled'
	| 'brand'
	| 'shaded'
	| 'outline';

export type ButtonSize = 'large' | 'small';

export type ButtonStateStyle = 'default' | 'error';

export interface ButtonBaseProps extends Omit<PressableProps, 'style'> {
	children?: ReactNode;
	color?: ButtonColor;
	size?: ButtonSize;
	withBorder?: boolean;
	stateStyle?: ButtonStateStyle;
	disabled?: boolean;
	style?: StyleProp<ViewStyle>;
}
