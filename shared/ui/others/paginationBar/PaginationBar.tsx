import { AntDesign } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { ButtonBase } from '@/shared/ui/buttons';
import { UniList } from '@/shared/ui/others';
import { BgBorderDefault } from '@/shared/ui/wrappers';

import { paginationStyles } from './PaginationBar.styles';

import type { FC } from 'react';
import type { PaginationBarProps } from './PaginationBar.types';

const MAX_VISIBLE_PAGES = 3;
const HALF_VISIBLE = Math.floor(MAX_VISIBLE_PAGES / 2);
const PAGE_WINDOW_OFFSET = MAX_VISIBLE_PAGES - 1;
const GAP_LEFT_THRESHOLD = MAX_VISIBLE_PAGES - HALF_VISIBLE;
const LEFT_REMAINS = GAP_LEFT_THRESHOLD - HALF_VISIBLE;
const GAP_RIGHT_THRESHOLD = GAP_LEFT_THRESHOLD - 1;
const RIGHT_REMAINS = 1;

type PageItem = { id: number | string; val: number | string; desc?: string };

const buildPages = (currentPage: number, maxPage: number): PageItem[] => {
	const pages: PageItem[] = [];

	if (maxPage > MAX_VISIBLE_PAGES && currentPage - GAP_LEFT_THRESHOLD > 0) {
		pages.push({ id: 1, val: 1 });
		if (currentPage - GAP_LEFT_THRESHOLD !== LEFT_REMAINS) {
			pages.push({ id: 'dots_start', val: '...', desc: 'dots' });
		}
	}

	const windowLength =
		maxPage > MAX_VISIBLE_PAGES ? MAX_VISIBLE_PAGES : maxPage;
	const start = Math.max(
		1,
		Math.min(currentPage - HALF_VISIBLE, maxPage - PAGE_WINDOW_OFFSET),
	);
	for (let i = 0; i < windowLength; i++) {
		pages.push({ id: start + i, val: start + i });
	}

	if (
		maxPage > MAX_VISIBLE_PAGES &&
		maxPage - currentPage - GAP_RIGHT_THRESHOLD > 0
	) {
		if (maxPage - currentPage - GAP_RIGHT_THRESHOLD !== RIGHT_REMAINS) {
			pages.push({ id: 'dots_end', val: '...', desc: 'dots' });
		}
		pages.push({ id: maxPage, val: maxPage });
	}

	return pages;
};

const PaginationBar: FC<PaginationBarProps> = ({
	minPage = 1,
	maxPage,
	name,
	totalElements,
	cardinality,
	currentPage,
	onPageChange,
	onPageInc,
	onPageDec,
}) => {
	const pages = buildPages(currentPage, maxPage);

	return (
		<BgBorderDefault colorType="surface-1">
			<View style={paginationStyles.wrapper}>
				{totalElements != null && (
					<Text style={paginationStyles.infoText}>
						Показано {name || 'элементов'}: {cardinality} из{' '}
						{totalElements}
					</Text>
				)}

				<View style={paginationStyles.pagination}>
					<ButtonBase
						size="small"
						color="shaded"
						disabled={currentPage <= minPage}
						onPress={onPageDec}
						style={paginationStyles.pageBtn}
					>
						<AntDesign name="arrow-left" size={10} color="black" />
					</ButtonBase>

					<UniList
						style={paginationStyles.pagination}
						items={pages}
						renderItem={(item) =>
							'desc' in item ? (
								<Text style={paginationStyles.dotsText}>
									{item.val}
								</Text>
							) : (
								<ButtonBase
									size="small"
									color={
										item.val === currentPage
											? 'brand'
											: 'outline'
									}
									onPress={() =>
										typeof item.val === 'number' &&
										onPageChange(item.val)
									}
									style={paginationStyles.pageBtn}
								>
									<Text
										style={{
											color:
												item.val === currentPage
													? '#fff'
													: 'rgba(0,0,0,0.8)',
											fontSize: 14,
										}}
									>
										{item.val}
									</Text>
								</ButtonBase>
							)
						}
					/>

					<ButtonBase
						size="small"
						color="shaded"
						disabled={maxPage <= currentPage}
						onPress={onPageInc}
						style={paginationStyles.pageBtn}
					>
						<AntDesign name="arrow-right" size={10} color="black" />
					</ButtonBase>
				</View>
			</View>
		</BgBorderDefault>
	);
};

export { PaginationBar };
