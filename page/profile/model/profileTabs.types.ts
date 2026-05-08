import type { FC } from 'react';
import type { Tab } from './profilePage.types';

type ProfileTabsProps = {
	tabs: Tab[];
	activeTab: string;
	onTabPress: (id: string) => void;
};
type IProfileTabs = FC<ProfileTabsProps>;

export { IProfileTabs };
