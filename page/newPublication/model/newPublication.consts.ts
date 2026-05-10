import type { ValidationSchema } from '@/shared/lib/validateFields';
import type {
	ItemCondition,
	ListingFormData,
	Step,
	TransferMethod,
	TransferType,
} from './newPublication.types';

const TYPE_OPTIONS = ['Дарение', 'Запрос', 'Обмен'] as const;

const TYPE_OPTIONS_EN: Record<(typeof TYPE_OPTIONS)[number], TransferType> = {
	Дарение: 'Gift',
	Обмен: 'Exchange',
	Запрос: 'Charity',
};

const CONDITION_OPTIONS: { value: ItemCondition; label: string }[] = [
	{ value: 'New', label: 'Новый' },
	{ value: 'LikeNew', label: 'Как новый' },
	{ value: 'Good', label: 'Хороший' },
	{ value: 'Fair', label: 'Удовлетворительный' },
	{ value: 'Poor', label: 'Плохой' },
];

const TRANSFER_METHOD_OPTIONS: {
	value: TransferMethod;
	label: string;
}[] = [
	{ value: 'InPerson', label: 'Личная встреча' },
	{ value: 'Delivery', label: 'Доставка' },
	{ value: 'Both', label: 'Оба способа' },
];

const CATEGORY_OPTIONS: { value: string; label: string }[] = [
	{ value: '1', label: 'Одежда' },
	{ value: '2', label: 'Электроника' },
	{ value: '3', label: 'Мебель' },
	{ value: '4', label: 'Книги' },
	{ value: '5', label: 'Игрушки' },
	{ value: '6', label: 'Спорт' },
	{ value: '7', label: 'Посуда' },
	{ value: '8', label: 'Другое' },
];

const STEP_SCHEMAS: Record<
	Step,
	ValidationSchema<ListingFormData & Record<string, unknown>>
> = {
	1: {
		transferType: { required: true },
		photos: { required: true },
		title: { required: true },
		categoryId: { required: true },
		condition: { required: true },
		description: { required: true },
		weightGrams: { required: true },
	},
	2: {
		location: { required: true },
		transferMethod: { required: true },
	},
	3: {},
	4: {},
};

export {
	CATEGORY_OPTIONS,
	CONDITION_OPTIONS,
	STEP_SCHEMAS,
	TRANSFER_METHOD_OPTIONS,
	TYPE_OPTIONS,
	TYPE_OPTIONS_EN,
};
