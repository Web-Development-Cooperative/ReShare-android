import type { UserProfileDto } from '@/shared/api/generated/users-api';
import type { Ad } from '@/shared/ui/others';

type Icon = 'package-variant-closed' | 'leaf' | 'autorenew';
type Metric = {
	id: string;
	title: string;
	data: string;
	description: string;
	icon: Icon;
};
type Tab = { id: string; label: string };
type ProfileHeaderProps = {
	profile?: UserProfileDto;
	onEditPress: () => void;
	onLogoutPress: () => void;
};

export type { Ad, Metric, ProfileHeaderProps, Tab };
