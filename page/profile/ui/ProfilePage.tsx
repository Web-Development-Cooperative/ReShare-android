import { ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { UniList } from '@/shared/ui/others';

import { useProfilePage } from '../lib/useProfilePage.hook';
import { AdListItem } from './adListItem/AdListItem';
import { EcoMetricsSection } from './ecoMetricsSection/EcoMetricsSection';
import { ProfileHeader } from './profileHeader/ProfileHeader';
import { ProfileTabs } from './profileTabs/ProfileTabs';

import { styles } from './ProfilePage.styles';

function ProfilePage() {
	const { profile, activeTab, setActiveTab, tabs, metrics, content } =
		useProfilePage();

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
			>
				<ProfileHeader profile={profile} />
				<EcoMetricsSection metrics={metrics} />
				<ProfileTabs
					tabs={tabs}
					activeTab={activeTab}
					onTabPress={setActiveTab}
				/>
				<UniList
					style={styles.list}
					items={content}
					renderItem={(item) => <AdListItem item={item} />}
				/>
			</ScrollView>
		</SafeAreaView>
	);
}

export { ProfilePage };
