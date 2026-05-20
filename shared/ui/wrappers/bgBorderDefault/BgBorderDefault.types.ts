import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface BgBorderDefaultProps extends PropsWithChildren {
	colorType?: 'white' | 'surface-1';
	style?: StyleProp<ViewStyle>;
}
