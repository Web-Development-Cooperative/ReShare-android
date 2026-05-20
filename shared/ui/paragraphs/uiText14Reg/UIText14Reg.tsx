import React from 'react';
import { Text } from 'react-native';

import type { ParagraphProps } from '@/shared/model/paragraph.types';
import { styles } from './UIText14Reg.styles';

const UIText14Reg: ParagraphProps = ({ style, children, ...props }) => {
	return (
		<Text style={[styles.text, style]} {...props}>
			{children}
		</Text>
	);
};

export { UIText14Reg };
