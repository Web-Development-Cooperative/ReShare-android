const metrics = [
	{
		id: 'wasteSavedG',
		title: 'г',
		value: '0',
		description: 'Будет спасено от захоронения',
	},
	{
		id: 'co2SavedG',
		title: 'г CO2',
		value: '0',
		description: 'Не попадет в атмосферу',
	},
	{
		id: 'waterSavedM3',
		title: 'м³ воды',
		value: '0',
		description: 'будет сохранено',
	},
	{
		id: 'energySavedMWh',
		title: 'МВт•ч',
		value: '0',
		description: 'будет сэкономлено',
	},
];

const PLACEHOLDER_IMG = 'https://placehold.co/600x400?text=No+Photo';
const FALLBACK_TITLE = 'Название объявления';
const FALLBACK_DESCRIPTION = 'Описание объявления отсутствует.';
const FALLBACK_TRANS_METHOD = 'Не указано';
const FALLBACK_FIO = 'Пользователь';
const FALLBACK_RATING = 0;
const FALLBACK_LOCATION = 'Город не указан';
const FALLBACK_DATE = '—';
const FALLBACK_VIEWS = 0;

export {
	FALLBACK_DATE,
	FALLBACK_DESCRIPTION,
	FALLBACK_FIO,
	FALLBACK_LOCATION,
	FALLBACK_RATING,
	FALLBACK_TITLE,
	FALLBACK_TRANS_METHOD,
	FALLBACK_VIEWS,
	metrics,
	PLACEHOLDER_IMG,
};
