import { StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLOR_BG } from '@/shared/assets/styles/color.styles';
import { AdsList, PaginationBar } from '@/shared/ui/others';

import { useEditProfileModal } from '../lib/useEditProfileModal';
import { useLogout } from '../lib/useLogout';
import { useProfilePage } from '../lib/useProfilePage.hook';
import { EcoMetricsSection } from './ecoMetricsSection/EcoMetricsSection';
import { EditProfileModal } from './editProfileModal/EditProfileModal';
import { ProfileHeader } from './profileHeader/ProfileHeader';
import { ProfileTabs } from './profileTabs/ProfileTabs';

import { styles } from './ProfilePage.styles';

function ProfilePage() {
	const {
		profile,
		activeTab,
		setActiveTab,
		tabs,
		metrics,
		content,
		page,
		totalPages,
		onPageChange,
		onPageInc,
		onPageDec,
	} = useProfilePage();

	const editModal = useEditProfileModal(profile);
	const logout = useLogout();

	const ListHeader = (
		<View>
			<ProfileHeader
				profile={profile}
				onEditPress={editModal.open}
				onLogoutPress={logout}
			/>
			<EcoMetricsSection metrics={metrics} />
			<ProfileTabs
				tabs={tabs}
				activeTab={activeTab}
				onTabPress={setActiveTab}
			/>
		</View>
	);

	return (
		<SafeAreaView style={styles.safe}>
			<StatusBar
				barStyle="dark-content"
				backgroundColor={COLOR_BG['bg-default']}
			/>
			<AdsList
				data={content}
				listHeaderComponent={ListHeader}
				listFooterComponent={
					totalPages > 1 && (
						<PaginationBar
							currentPage={page}
							maxPage={totalPages}
							onPageChange={onPageChange}
							onPageInc={onPageInc}
							onPageDec={onPageDec}
						/>
					)
				}
			/>
			<EditProfileModal {...editModal} />
		</SafeAreaView>
	);
}

export { ProfilePage };
