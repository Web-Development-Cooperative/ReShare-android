import type { UserProfileDto } from '@/shared/api/generated/users-api';

type Icon = 'package-variant-closed' | 'leaf' | 'autorenew';
type Metric = {
	id: string;
	title: string;
	data: string;
	description: string;
	icon: Icon;
};
type Tab = { id: string; label: string };
type Ad = {
	id: string;
	title: string;
	author: string;
	description: string;
	tags: { id: string; name: string }[];
	colorIdx: number;
	thumbnailUrl?: string | null;
};

type ProfileHeaderProps = {
	profile?: UserProfileDto;
};

export type { Ad, Metric, ProfileHeaderProps, Tab };
