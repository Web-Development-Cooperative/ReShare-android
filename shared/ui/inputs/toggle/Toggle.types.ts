import type { StyleProp, ViewStyle } from 'react-native';

export type ToggleSize = 'lg' | 'md';

export type ToggleLabelPosition = 'left' | 'right';

export interface ToggleProps {
	value: boolean;
	onChange: (value: boolean) => void;
	size?: ToggleSize;
	error?: boolean;
	label?: string;
	labelPosition?: ToggleLabelPosition;
	disabled?: boolean;
	style?: StyleProp<ViewStyle>;
}
