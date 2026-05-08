import type { FC } from 'react';
import { View } from 'react-native';
import { bgBorderDefaultStyles } from './BgBorderDefault.styles';
import type { BgBorderDefaultProps } from './BgBorderDefault.types';

const BgBorderDefault: FC<BgBorderDefaultProps> = ({
	colorType = 'white',
	children,
	style,
}) => {
	return (
		<View
			style={[
				bgBorderDefaultStyles.base,
				bgBorderDefaultStyles[colorType],
				style,
			]}
		>
			{children}
		</View>
	);
};

export { BgBorderDefault };
