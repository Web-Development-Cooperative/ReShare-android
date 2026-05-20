import React from 'react';
import { Text } from 'react-native';

import type { ParagraphProps } from '@/shared/model/paragraph.types';
import { styles } from './Heading24.styles';

const Heading24: ParagraphProps = ({ style, children, ...props }) => {
	return (
		<Text style={[styles.text, style]} {...props}>
			{children}
		</Text>
	);
};

export { Heading24 };
