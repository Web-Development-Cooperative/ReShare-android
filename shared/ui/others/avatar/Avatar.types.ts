import type { ImageStyle, StyleProp, ViewStyle } from 'react-native';

export type AvatarShape = 'circle' | 'square';
export type AvatarSize =
	| 'huge'
	| 'extra-large'
	| 'large'
	| 'medium'
	| 'small'
	| 'tiny';

export interface AvatarProps {
	src?: string;
	alt?: string;
	size?: AvatarSize;
	shape?: AvatarShape;
	statusDot?: boolean;
	style?: StyleProp<ViewStyle>;
	imageStyle?: StyleProp<ImageStyle>;
}
