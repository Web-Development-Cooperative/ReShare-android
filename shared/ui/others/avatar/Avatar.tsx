import type { FC } from 'react';
import { Image, View } from 'react-native';
import { AVATAR_SIZE, avatarStyles } from './Avatar.styles';
import type { AvatarProps } from './Avatar.types';
import { useAvatar } from './useAvatar.hook';

const Avatar: FC<AvatarProps> = ({
	src,
	size = 'medium',
	shape = 'circle',
	statusDot = false,
	style,
	imageStyle,
}) => {
	const { imgSrc, handleError } = useAvatar(src);
	const sizePx = AVATAR_SIZE[size];
	return (
		<View
			style={[
				avatarStyles.wrapper,
				shape === 'circle' ? avatarStyles.circle : avatarStyles.square,
				{ width: sizePx, height: sizePx },
				style,
			]}
		>
			<Image
				source={
					typeof imgSrc === 'string'
						? {
								uri: imgSrc.replace(
									'localhost',
									process.env.EXPO_PUBLIC_ADDRESS ||
										'10.5.61.102',
								),
							}
						: imgSrc
				}
				style={[avatarStyles.image, imageStyle]}
				onError={handleError}
			/>
			{statusDot && <View style={avatarStyles.statusDot} />}
		</View>
	);
};

export { Avatar };
