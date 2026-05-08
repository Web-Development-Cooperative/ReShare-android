import { useState } from 'react';
import { FILTER_OPTIONS, MOCK_ADS } from '../model/AdsPage.consts';

const useAdsPage = () => {
	const [search, setSearch] = useState('');
	const [showFilters, setShowFilters] = useState(false);
	const [activeFilter, setActiveFilter] = useState<string | null>(null);

	const filtered = MOCK_ADS.filter((ad) => {
		const q = search.toLowerCase();
		const matchSearch =
			ad.title.toLowerCase().includes(q) ||
			ad.description.toLowerCase().includes(q);
		const matchFilter =
			activeFilter === null ||
			ad.tags.some((t) => {
				const opt = FILTER_OPTIONS.find((f) => f.id === activeFilter);
				return opt ? t.name === opt.label : true;
			});
		return matchSearch && matchFilter;
	});

	return {
		search,
		setSearch,
		showFilters,
		setShowFilters,
		activeFilter,
		setActiveFilter,
		filtered,
	};
};
export { useAdsPage };
