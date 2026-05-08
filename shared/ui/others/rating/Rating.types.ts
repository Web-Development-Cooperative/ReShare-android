export type RatingSize = 'large' | 'medium' | 'small';

export interface RatingProps {
	rating: number;
	size?: RatingSize;
	left?: boolean;
	right?: boolean;
}
