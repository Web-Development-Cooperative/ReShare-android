import { Ad } from './AdsList.types';

const MOCK_ADS: Ad[] = [
	{
		id: '1',
		title: 'Велосипед горный 26 дюймов',
		author: 'Аполлинария В.',
		description:
			'Хорошее состояние, почти не использовался. Продаю недорого.',
		tags: [
			{ id: '1', name: 'Велосипед' },
			{ id: '2', name: 'Спорт' },
		],
		colorIdx: 0,
	},
	{
		id: '2',
		title: 'Учебники по программированию Python 3',
		author: 'Максим К.',
		description: 'Набор из 4 книг, все в отличном состоянии.',
		tags: [
			{ id: '3', name: 'Книги' },
			{ id: '4', name: 'IT' },
		],
		colorIdx: 1,
	},
	{
		id: '3',
		title: 'Домашние растения: плющ и монстера',
		author: 'Наталья П.',
		description: 'Отдам в хорошие руки, ухоженные растения.',
		tags: [
			{ id: '5', name: 'Растения' },
			{ id: '6', name: 'Бесплатно' },
		],
		colorIdx: 2,
	},
	{
		id: '4',
		title: 'Ноутбук Lenovo ThinkPad б/у',
		author: 'Дмитрий С.',
		description: 'Intel Core i5, 8 ГБ RAM, 256 SSD. Работает отлично.',
		tags: [
			{ id: '7', name: 'Техника' },
			{ id: '8', name: 'Ноутбук' },
		],
		colorIdx: 3,
	},
	{
		id: '5',
		title: 'Коллекция настольных игр',
		author: 'Ирина М.',
		description: 'Манчкин, Каркассон, Колонизаторы — все комплектные.',
		tags: [
			{ id: '9', name: 'Игры' },
			{ id: '10', name: 'Хобби' },
		],
		colorIdx: 4,
	},
	{
		id: '6',
		title: 'Зимняя куртка мужская, р. 52',
		author: 'Олег В.',
		description: 'Тёплая пуховая куртка, носилась один сезон.',
		tags: [{ id: '11', name: 'Одежда' }],
		colorIdx: 5,
	},
];

const FILTER_OPTIONS = [
	{ id: '1', label: 'Техника' },
	{ id: '2', label: 'Одежда' },
	{ id: '3', label: 'Книги' },
	{ id: '4', label: 'Спорт' },
	{ id: '5', label: 'Растения' },
	{ id: '6', label: 'Игры' },
];

export { FILTER_OPTIONS, MOCK_ADS };
