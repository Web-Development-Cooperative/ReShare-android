import type { TextStyle } from 'react-native';

type FontStyle = Pick<
	TextStyle,
	'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing' | 'fontFamily'
>;

const FONTS: Record<string, FontStyle> = {
	'heading-36-bold': {
		fontSize: 36,
		fontWeight: '700',
		lineHeight: 48,
		letterSpacing: -0.79,
		fontFamily: 'Inter',
	},
	'heading-24-sb': {
		fontSize: 24,
		fontWeight: '600',
		lineHeight: 32,
		letterSpacing: -0.46,
		fontFamily: 'Inter',
	},
	'heading-18-sb': {
		fontSize: 18,
		fontWeight: '600',
		lineHeight: 24,
		letterSpacing: -0.25,
		fontFamily: 'Inter',
	},
	'heading-16-sb': {
		fontSize: 16,
		fontWeight: '600',
		lineHeight: 24,
		letterSpacing: -0.22,
		fontFamily: 'Inter',
	},
	'UI-text-14-sb': {
		fontSize: 14,
		fontWeight: '600',
		lineHeight: 24,
		letterSpacing: 0.08,
		fontFamily: 'Inter',
	},
	'UI-text-14-medium': {
		fontSize: 14,
		fontWeight: '500',
		lineHeight: 24,
		letterSpacing: 0.08,
		fontFamily: 'Inter',
	},
	'UI-text-14-reg': {
		fontSize: 14,
		fontWeight: '400',
		lineHeight: 24,
		letterSpacing: 0.08,
		fontFamily: 'Inter',
	},
	'UI-text-12-sb': {
		fontSize: 12,
		fontWeight: '600',
		lineHeight: 16,
		letterSpacing: 0,
		fontFamily: 'Inter',
	},
	'UI-text-12-reg': {
		fontSize: 12,
		fontWeight: '400',
		lineHeight: 16,
		letterSpacing: -0.13,
		fontFamily: 'Inter',
	},
	'paragraph-16-reg': {
		fontSize: 16,
		fontWeight: '400',
		lineHeight: 28,
		letterSpacing: -0.18,
		fontFamily: 'Inter',
	},
	'paragraph-14-reg': {
		fontSize: 14,
		fontWeight: '400',
		lineHeight: 20,
		letterSpacing: -0.08,
		fontFamily: 'Inter',
	},
};

export { FONTS };
