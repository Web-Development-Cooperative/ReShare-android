import { useEffect, useState } from 'react';
import type { AvatarProps } from './Avatar.types';

const FALLBACK_URI = require('@/shared/assets/images/react-logo.png');

const useAvatar = (src: AvatarProps['src']) => {
	const [imgSrc, setImgSrc] = useState<string | number | undefined>(
		src || FALLBACK_URI,
	);

	useEffect(() => {
		setImgSrc(src || FALLBACK_URI);
	}, [src]);

	const handleError = () => {
		setImgSrc(FALLBACK_URI);
	};

	return { imgSrc, handleError };
};

export { useAvatar };
