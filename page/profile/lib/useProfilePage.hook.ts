import { useMemo, useState } from 'react';

import { useGetMyListingsQuery } from '@/entities/listings';
import { useGetMyProfileQuery } from '@/entities/users';
import { TransferType } from '@/shared/api/generated/listings-api';
import { TransferTypeRu } from '@/shared/model/translates.consts';

import { PROFILE_TABS } from '../model/profilePage.consts';

import type { ListingPreviewDto } from '@/shared/api/generated/listings-api';
import type { UserProfileDto } from '@/shared/api/generated/users-api';
import type { Ad, Metric } from '../model/profilePage.types';

const ACTIVE_STATUSES = ['Active', 'Draft', 'Moderated'];
const PENDING_STATUSES = ['Reserved'];
const ARCHIVE_STATUSES = ['Completed', 'Cancelled'];
const PAGE_SIZE = 10;

const mapListingToAd = (
	item: ListingPreviewDto,
	idx: number,
	author?: UserProfileDto,
): Ad => {
	return {
		id: item.id ?? `listing-${idx}`,
		thumbnailUrl: item.thumbnailUrl ?? null,
		title: item.title ?? 'Без названия',
		author: author
			? `${author.firstName} ${author.lastName}`
			: 'Неизвестный автор',
		authorAvatarUrl: author?.avatarUrl ?? undefined,
		description: item.city ? `Город: ${item.city}` : 'Город не указан',
		tags: [
			{
				id: `${item.id}-type`,
				name: item.transferType
					? TransferTypeRu[
							item.transferType as keyof typeof TransferType
						]
					: 'без типа',
			},
			{
				id: `${item.id}-category`,
				name: item.category?.name ?? 'Без категории',
			},
		],
		colorIdx: idx % 6,
	};
};

const useProfilePage = () => {
	const [activeTab, setActiveTab] = useState('ads');
	const [page, setPage] = useState(1);

	const handleTabChange = (tab: string) => {
		setActiveTab(tab);
		setPage(1);
	};

	const {
		data: profile,
		isLoading: isProfileLoading,
		isError,
		refetch,
	} = useGetMyProfileQuery();

	const { data: myListings, isLoading: isListingsLoading } =
		useGetMyListingsQuery(
			{ pageNumber: 1, pageSize: 10000 },
			{
				refetchOnMountOrArgChange: false,
			},
		);

	const { adsContent, applicationsContent, archiveContent } = useMemo(() => {
		const allListings = myListings?.items ?? [];
		return {
			adsContent: allListings
				.filter((l) => ACTIVE_STATUSES.includes(l.status))
				.map((l, i) => mapListingToAd(l, i, profile)),
			applicationsContent: allListings
				.filter((l) => PENDING_STATUSES.includes(l.status))
				.map((l, i) => mapListingToAd(l, i, profile)),
			archiveContent: allListings
				.filter((l) => ARCHIVE_STATUSES.includes(l.status))
				.map((l, i) => mapListingToAd(l, i, profile)),
		};
	}, [myListings, profile]);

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
				return applicationsContent;
			case 'archive':
				return archiveContent;
			default:
				return adsContent;
		}
	};

	const fullContent = getTabContent();
	const totalPages = Math.ceil(fullContent.length / PAGE_SIZE);
	const totalCount = fullContent.length ?? 0;
	const pagedContent = fullContent.slice(
		(page - 1) * PAGE_SIZE,
		page * PAGE_SIZE,
	);

	return {
		profile,
		isLoading: isProfileLoading || isListingsLoading,
		isError,
		refetch,
		activeTab,
		setActiveTab: handleTabChange,
		tabs: PROFILE_TABS,
		metrics,
		content: pagedContent,
		page,
		totalPages,
		totalCount,
		onPageChange: setPage,
		onPageInc: () => setPage((p) => Math.min(p + 1, totalPages)),
		onPageDec: () => setPage((p) => Math.max(p - 1, 1)),
	};
};

export { useProfilePage };
