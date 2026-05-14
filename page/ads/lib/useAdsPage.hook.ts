import { useMemo, useState } from 'react';

import {
	useGetCategoriesQuery,
	useGetListingsQuery,
} from '@/entities/listings';
import {
	ListingStatus,
	TransferType,
} from '@/shared/api/generated/listings-api';
import { TransferTypeRu } from '@/shared/model/translates.consts';

import type { FilterGroup } from '@/widgets/adsFilterBottomSheet';
import {
	CONDITION_FILTER_OPTIONS,
	TRANSFER_TYPE_FILTER_OPTIONS,
} from '../model/AdsPage.consts';

const PAGE_SIZE = 10;

const useAdsPage = () => {
	const [search, setSearch] = useState('');
	const [showFilters, setShowFilters] = useState(false);
	const [categoryId, setCategoryId] = useState<string | null>(null);
	const [transferType, setTransferType] = useState<string | null>(null);
	const [condition, setCondition] = useState<string | null>(null);
	const [page, setPage] = useState(1);

	const { data, isLoading, isError } = useGetListingsQuery(
		{
			categoryId: categoryId ?? undefined,
			condition: condition ?? undefined,
			transferType: transferType ?? undefined,
			searchQuery: search.trim() || undefined,
			pageNumber: page,
			pageSize: PAGE_SIZE,
		},
		{ refetchOnMountOrArgChange: false },
	);

	const { data: categoriesData } = useGetCategoriesQuery(undefined, {
		refetchOnMountOrArgChange: false,
	});

	const resetPage = () => setPage(1);

	const onFilterChange = (groupId: string, value: string | null) => {
		resetPage();
		if (groupId === 'category') setCategoryId(value);
		else if (groupId === 'type') setTransferType(value);
		else if (groupId === 'condition') setCondition(value);
	};

	const onResetFilters = () => {
		resetPage();
		setCategoryId(null);
		setTransferType(null);
		setCondition(null);
	};

	const onSearch = (text: string) => {
		setSearch(text);
		resetPage();
	};

	const filterGroups: FilterGroup[] = useMemo(
		() => [
			{
				id: 'category',
				label: 'Категория',
				options:
					categoriesData?.map((cat) => ({
						id: cat.id,
						label: cat.name,
					})) ?? [],
				activeValue: categoryId,
			},
			{
				id: 'type',
				label: 'Тип',
				options: TRANSFER_TYPE_FILTER_OPTIONS,
				activeValue: transferType,
			},
			{
				id: 'condition',
				label: 'Состояние',
				options: CONDITION_FILTER_OPTIONS,
				activeValue: condition,
			},
		],
		[categoriesData, categoryId, transferType, condition],
	);

	const listings = useMemo(() => {
		const items = data?.items ?? [];
		return items
			.filter((item) => item.status !== ListingStatus.Completed)
			.map((item, idx) => ({
				id: item.id ?? `listing-${idx}`,
				thumbnailUrl: item.thumbnailUrl ?? null,
				title: item.title ?? 'Без названия',
				author: item.donor
					? `${item.donor.firstName} ${item.donor.lastName}`
					: 'Неизвестный автор',
				authorAvatarUrl: item.donor?.avatarUrl ?? undefined,
				description: item.city
					? `Город: ${item.city}`
					: 'Город не указан',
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
			}));
	}, [data]);

	const totalPages = data?.totalPages ?? 1;
	const totalCount = data?.totalCount ?? 0;

	return {
		search,
		setSearch: onSearch,
		showFilters,
		setShowFilters,
		filterGroups,
		onFilterChange,
		onResetFilters,
		listings,
		isLoading,
		isError,
		page,
		totalPages,
		totalCount,
		onPageChange: setPage,
		onPageInc: () => setPage((p) => Math.min(p + 1, totalPages)),
		onPageDec: () => setPage((p) => Math.max(p - 1, 1)),
	};
};

export { useAdsPage };
