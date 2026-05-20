import { Ad, Metric, Tab } from './profilePage.types';

const ECO_METRICS: Metric[] = [
	{
		id: '1',
		title: 'Объявления',
		data: '12',
		description: 'Активных и завершённых',
		icon: 'package-variant-closed' as const,
	},
	{
		id: '2',
		title: 'Эко-вклад',
		data: '87 кг',
		description: 'CO₂ сэкономлено',
		icon: 'leaf' as const,
	},
	{
		id: '3',
		title: 'Сделки',
		data: '8',
		description: 'Успешных обменов',
		icon: 'autorenew' as const,
	},
];

const PROFILE_TABS: Tab[] = [
	{ id: 'ads', label: 'Мои объявления' },
	{ id: 'applications', label: 'Мои заявки' },
	{ id: 'archive', label: 'Архив' },
];

const MY_ADS: Ad[] = [
	{
		id: '1',
		title: 'Велосипед горный 26 дюймов',
		description: 'Хорошее состояние, почти не использовался.',
		tags: [
			{ id: '1', name: 'Велосипед' },
			{ id: '2', name: 'Спорт' },
		],
		status: 'Активно',
		colorIdx: 0,
	},
	{
		id: '2',
		title: 'Учебники по программированию',
		description: 'Набор из 4 книг, все в отличном состоянии.',
		tags: [
			{ id: '3', name: 'Книги' },
			{ id: '4', name: 'IT' },
		],
		status: 'Активно',
		colorIdx: 1,
	},
];

const MY_APPLICATIONS: Ad[] = [
	{
		id: '1',
		title: 'Коллекция настольных игр',
		description: 'Заявка отправлена 5 мая 2026',
		tags: [{ id: '1', name: 'Игры' }],
		status: 'На рассмотрении',
		colorIdx: 2,
	},
];

const ARCHIVE_ADS: Ad[] = [
	{
		id: '1',
		title: 'Зимняя куртка мужская, р. 52',
		description: 'Сделка завершена успешно.',
		tags: [{ id: '1', name: 'Одежда' }],
		status: 'Завершено',
		colorIdx: 4,
	},
];

export { ARCHIVE_ADS, ECO_METRICS, MY_ADS, MY_APPLICATIONS, PROFILE_TABS };
