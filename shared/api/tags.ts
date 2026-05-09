export const apiTags = {
	Auth: 'Auth',
	User: 'User',
	Profile: 'Profile',
	Messages: 'Messages',
	Posts: 'Posts',
	Listings: 'Listings',
	Files: 'Files',
	Leaderboard: 'Leaderboard',
} as const;

export type ApiTag = (typeof apiTags)[keyof typeof apiTags];
