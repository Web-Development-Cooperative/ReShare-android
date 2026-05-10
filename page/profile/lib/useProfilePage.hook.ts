import { useMemo, useState } from 'react';

import { useGetMyProfileQuery } from '@/entities/users';

import {
	ARCHIVE_ADS,
	MY_ADS,
	MY_APPLICATIONS,
	PROFILE_TABS,
} from '../model/profilePage.consts';
import type { Metric } from '../model/profilePage.types';

const useProfilePage = () => {
	const [activeTab, setActiveTab] = useState('ads');

	const {
		data: profile,
		isLoading,
		isError,
		refetch,
	} = useGetMyProfileQuery();

	console.log(profile);

	const metrics: Metric[] = useMemo(
		() => [
			{
				id: '1',
				title: 'Объявления',
				data: profile
					? String(
							profile.ecoStats.itemsGifted +
								profile.ecoStats.itemsReceived,
						)
					: '—',
				description: 'Активных и завершённых',
				icon: 'package-variant-closed',
			},
			{
				id: '2',
				title: 'Эко-вклад',
				data: profile
					? `${profile.ecoStats.co2SavedKg.toFixed(1)} кг`
					: '—',
				description: 'CO₂ сэкономлено',
				icon: 'leaf',
			},
			{
				id: '3',
				title: 'Сделки',
				data: profile ? String(profile.ecoStats.itemsGifted) : '—',
				description: 'Успешных обменов',
				icon: 'autorenew',
			},
		],
		[profile],
	);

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
		profile,
		isLoading,
		isError,
		refetch,
		activeTab,
		setActiveTab,
		tabs: PROFILE_TABS,
		metrics,
		content: getTabContent(),
	};
};

export { useProfilePage };
