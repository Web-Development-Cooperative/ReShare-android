import { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

import { toggleStyles } from './Toggle.styles';
import type { ToggleProps } from './Toggle.types';

const Toggle = ({
	value,
	onChange,
	size = 'lg',
	error = false,
	label,
	labelPosition = 'right',
	disabled = false,
	style,
}: ToggleProps) => {
	const translateX = useRef(new Animated.Value(value ? 1 : 0)).current;

	const thumbOffset = size === 'lg' ? 12 : 10;

	useEffect(() => {
		Animated.timing(translateX, {
			toValue: value ? thumbOffset : 0,
			duration: 150,
			useNativeDriver: true,
		}).start();
	}, [value, thumbOffset, translateX]);

	const trackSizeStyle =
		size === 'lg' ? toggleStyles.trackLg : toggleStyles.trackMd;
	const thumbSizeStyle =
		size === 'lg' ? toggleStyles.thumbLg : toggleStyles.thumbMd;

	const trackColorStyle = error
		? value
			? toggleStyles.trackErrorOn
			: toggleStyles.trackError
		: value
			? toggleStyles.trackOn
			: toggleStyles.trackOff;

	return (
		<TouchableOpacity
			activeOpacity={0.8}
			onPress={() => !disabled && onChange(!value)}
			style={[
				toggleStyles.container,
				labelPosition === 'left' && toggleStyles.containerReversed,
				disabled && toggleStyles.disabled,
				style,
			]}
		>
			<View style={[trackSizeStyle, trackColorStyle]}>
				<Animated.View
					style={[
						thumbSizeStyle,
						value ? toggleStyles.thumbOn : toggleStyles.thumbOff,
						{ transform: [{ translateX }] },
					]}
				/>
			</View>
			{label && <Text style={toggleStyles.label}>{label}</Text>}
		</TouchableOpacity>
	);
};

export { Toggle };
