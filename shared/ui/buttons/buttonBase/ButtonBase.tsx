import { Pressable } from 'react-native';

import { buttonStyles } from './ButtonBase.styles';
import type { ButtonBaseProps } from './ButtonBase.types';

const ButtonBase = ({
	children,
	color = 'transparent',
	size = 'large',
	withBorder = false,
	stateStyle = 'default',
	disabled = false,
	style,
	...props
}: ButtonBaseProps) => {
	const pressedStyle = {
		transparent: buttonStyles.transparentPressed,
		filled: buttonStyles.filledPressed,
		brand: buttonStyles.brandPressed,
		shaded: buttonStyles.shadedPressed,
		outline: buttonStyles.outlinePressed,
	}[color];

	return (
		<Pressable
			style={({ pressed }) => [
				buttonStyles.base,
				buttonStyles[size],
				buttonStyles[color],
				withBorder && buttonStyles.withBorder,
				stateStyle === 'error' && buttonStyles.errorBorder,
				pressed && pressedStyle,
				disabled && buttonStyles.disabled,
				style,
			]}
			disabled={disabled}
			{...props}
		>
			{children}
		</Pressable>
	);
};

export { ButtonBase };
