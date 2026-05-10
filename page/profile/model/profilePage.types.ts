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
	description: string;
	tags: { id: string; name: string }[];
	status: string;
	colorIdx: number;
};

type ProfileHeaderProps = {
	profile?: UserProfileDto;
};

export type { Ad, Metric, ProfileHeaderProps, Tab };
