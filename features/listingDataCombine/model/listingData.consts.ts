import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const METRICS = [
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

export { METRICS, PLACEHOLDER_IMG, SCREEN_WIDTH };
