import { Text, TouchableOpacity, View } from 'react-native';

import { radioStyles } from './Radio.styles';
import type { RadioProps } from './Radio.types';

const Radio = ({
	selected,
	onSelect,
	size = 'lg',
	label,
	helper,
	error,
	labelPosition = 'right',
	disabled = false,
	style,
}: RadioProps) => {
	const thumbSizeStyle =
		size === 'lg' ? radioStyles.thumbLg : radioStyles.thumbMd;

	const thumbColorStyle = error
		? selected
			? radioStyles.thumbErrorOn
			: radioStyles.thumbError
		: selected
			? radioStyles.thumbOn
			: radioStyles.thumbOff;

	return (
		<TouchableOpacity
			activeOpacity={0.75}
			onPress={() => !disabled && onSelect()}
			style={[
				radioStyles.container,
				size === 'lg'
					? radioStyles.containerLg
					: radioStyles.containerMd,
				labelPosition === 'left' && radioStyles.containerReversed,
				disabled && radioStyles.disabled,
				style,
			]}
		>
			<View style={[thumbSizeStyle, thumbColorStyle]} />
			{(label || helper || error) && (
				<View style={radioStyles.labelHelper}>
					{label && <Text style={radioStyles.label}>{label}</Text>}
					{helper && <Text style={radioStyles.helper}>{helper}</Text>}
					{error && (
						<Text style={radioStyles.errorText}>{error}</Text>
					)}
				</View>
			)}
		</TouchableOpacity>
	);
};

export { Radio };
