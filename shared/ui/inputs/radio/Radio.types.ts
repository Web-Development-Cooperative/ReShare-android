import type { StyleProp, ViewStyle } from 'react-native';

export type RadioSize = 'lg' | 'md';

export type RadioLabelPosition = 'left' | 'right';

export interface RadioProps {
	selected: boolean;
	onSelect: () => void;
	size?: RadioSize;
	label?: string;
	helper?: string;
	error?: string;
	labelPosition?: RadioLabelPosition;
	disabled?: boolean;
	style?: StyleProp<ViewStyle>;
}
