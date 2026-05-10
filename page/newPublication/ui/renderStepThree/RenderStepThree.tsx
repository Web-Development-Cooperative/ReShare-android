import { Text, View } from 'react-native';

import { AdCard } from '@/shared/ui/others';

import { stepStyles } from '../steps.styles';

import type { ListingFormData } from '../../model/newPublication.types';

const RenderStepThree = ({
	formData,
}: {
	formData: Partial<ListingFormData>;
}) => {
	const item = {
		title: formData.title || 'Без названия',
		author: 'Вы',
		description: formData.description || '',
		tags: [{ id: 1, name: formData.categoryId || 'Категория' }],
		colorIdx: 0,
	};

	return (
		<View style={{ gap: 20 }}>
			<View style={stepStyles.section}>
				<Text style={stepStyles.sectionTitle}>
					Предпросмотр объявления
				</Text>
				<AdCard item={item} />
			</View>
		</View>
	);
};

export { RenderStepThree };
