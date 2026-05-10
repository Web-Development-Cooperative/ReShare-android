import {
	ItemCondition,
	TransferType,
} from '@/shared/api/generated/listings-api';

const TransferTypeRu: Record<keyof typeof TransferType, string> = {
	Gift: 'Дарение',
	Exchange: 'Обмен',
	Charity: 'Запрос',
} as const;

const ItemConditionRu: Record<keyof typeof ItemCondition, string> = {
	New: 'Новое',
	LikeNew: 'Как новое',
	Good: 'Хорошее',
	Fair: 'Удовлетворительное',
	Poor: 'Плохое',
} as const;

export { ItemConditionRu, TransferTypeRu };
