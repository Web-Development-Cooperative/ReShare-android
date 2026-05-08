import { useState } from 'react';

import {
	ARCHIVE_ADS,
	ECO_METRICS,
	MY_ADS,
	MY_APPLICATIONS,
	PROFILE_TABS,
} from '../model/profilePage.consts';

const useProfilePage = () => {
	const [activeTab, setActiveTab] = useState('ads');

	const getTabContent = () => {
		switch (activeTab) {
			case 'applications':
				return MY_APPLICATIONS;
			case 'archive':
				return ARCHIVE_ADS;
			default:
				return MY_ADS;
		}
	};

	return {
		activeTab,
		setActiveTab,
		tabs: PROFILE_TABS,
		metrics: ECO_METRICS,
		content: getTabContent(),
	};
};

export { useProfilePage };
