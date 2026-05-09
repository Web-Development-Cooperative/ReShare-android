export const apiTags = {
	Auth: 'Auth',
	User: 'User',
	Profile: 'Profile',
	Messages: 'Messages',
	Posts: 'Posts',
	Listings: 'Listings',
	Files: 'Files',
} as const;

export type ApiTag = (typeof apiTags)[keyof typeof apiTags];
