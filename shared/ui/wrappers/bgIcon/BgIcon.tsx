import type { FC } from 'react';
import { View } from 'react-native';
import { bgIconStyles } from './BgIcon.styles';
import type { BgIconProps } from './BgIcon.types';

const BgIcone: FC<BgIconProps> = ({ children, style }) => {
	return <View style={[bgIconStyles.base, style]}>{children}</View>;
};

export { BgIcone };
