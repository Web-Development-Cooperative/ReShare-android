import {
	ItemCondition,
	TransferType,
} from '@/shared/api/generated/listings-api';
import {
	ItemConditionRu,
	TransferTypeRu,
} from '@/shared/model/translates.consts';
import type { FilterOption } from '@/shared/model/types';

const TRANSFER_TYPE_FILTER_OPTIONS: FilterOption[] = (
	Object.keys(TransferType) as (keyof typeof TransferType)[]
).map((key) => ({
	id: TransferType[key],
	label: TransferTypeRu[key],
}));

const CONDITION_FILTER_OPTIONS: FilterOption[] = (
	Object.keys(ItemCondition) as (keyof typeof ItemCondition)[]
).map((key) => ({
	id: ItemCondition[key],
	label: ItemConditionRu[key],
}));

export { CONDITION_FILTER_OPTIONS, TRANSFER_TYPE_FILTER_OPTIONS };
export type { FilterOption };
