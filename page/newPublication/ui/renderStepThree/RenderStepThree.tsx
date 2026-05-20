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
		tags: formData.transferType
			? [
					{
						id: 'transferType',
						name: formData.transferType,
					},
					{
						id: formData.categoryId || 1,
						name: 'Ваша категория',
					},
					...(formData.tags ?? [])
						.filter(Boolean)
						.map((tag, i) => ({ id: `tag-${i}`, name: tag })),
				]
			: [],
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
