import { ScrollView, TouchableOpacity } from 'react-native';

import { UIText14Reg } from '@/shared/ui/paragraphs';

import { styles } from './ProfileTabs.styles';

import type { IProfileTabs } from '../../model/profileTabs.types';

const ProfileTabs: IProfileTabs = ({ tabs, activeTab, onTabPress }) => {
	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.scroll}
		>
			{tabs.map((tab) => (
				<TouchableOpacity
					key={tab.id}
					style={[
						styles.tab,
						activeTab === tab.id && styles.tabActive,
					]}
					onPress={() => onTabPress(tab.id)}
					activeOpacity={0.7}
				>
					<UIText14Reg
						style={
							activeTab === tab.id
								? styles.textActive
								: styles.text
						}
					>
						{tab.label}
					</UIText14Reg>
				</TouchableOpacity>
			))}
		</ScrollView>
	);
};

export { ProfileTabs };
