import React from 'react';
import { Text } from 'react-native';

import type { ParagraphProps } from '@/shared/model/paragraph.types';
import { styles } from './Heading36.styles';

const Heading36: ParagraphProps = ({ style, children, ...props }) => {
	return (
		<Text style={[styles.text, style]} {...props}>
			{children}
		</Text>
	);
};

export { Heading36 };
