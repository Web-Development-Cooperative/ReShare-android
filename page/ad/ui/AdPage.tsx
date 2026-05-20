import { ScrollView, StatusBar, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
	AdActions,
	AdAuthor,
	AdDetails,
	AdEcoMetrics,
	AdEditForm,
	AdPhotoCarousel,
} from '@/shared/ui/others';

import { useAdPage } from '../lib/useAdPage';
import {
	FALLBACK_DATE,
	FALLBACK_DESCRIPTION,
	FALLBACK_FIO,
	FALLBACK_LOCATION,
	FALLBACK_RATING,
	FALLBACK_TITLE,
	FALLBACK_TRANS_METHOD,
	FALLBACK_VIEWS,
} from '../model/adPage.consts';
import { AdFooter } from './adFooter/AdFooter';
import { AdHeader } from './adHeader/AdHeader';

import { styles } from './AdPage.styles';

const AdPage = () => {
	const {
		ad: data,
		donor,
		settingsButtons,
		allMetrics,
		allPhotos,
		photoIndex,
		photoScrollRef,
		onPhotoScroll,
		tags,
		isEditMode,
		editForm,
		editErrors,
		isSaving,
		handleShare,
		handleEditFormChange,
		handleSaveEdit,
		handleCancelEdit,
	} = useAdPage();

	return (
		<SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
			<StatusBar
				barStyle="light-content"
				backgroundColor="transparent"
				translucent
			/>
			<AdHeader onShare={handleShare} />
			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}
			>
				<AdPhotoCarousel
					photos={allPhotos}
					photoIndex={photoIndex}
					photoScrollRef={photoScrollRef}
					onPhotoScroll={onPhotoScroll}
				/>
				<View style={styles.contentCard}>
					{isEditMode ? (
						<AdEditForm
							form={editForm}
							errors={editErrors}
							isSaving={isSaving}
							onChange={handleEditFormChange}
						/>
					) : (
						<AdDetails
							title={data?.title ?? FALLBACK_TITLE}
							description={
								data?.description ?? FALLBACK_DESCRIPTION
							}
							location={data?.location.city ?? FALLBACK_LOCATION}
							transferMethod={
								data?.transferMethod ?? FALLBACK_TRANS_METHOD
							}
							tags={tags}
						/>
					)}
					<AdActions
						buttons={settingsButtons}
						isEdit={isEditMode}
						isSaving={isSaving}
						onSave={handleSaveEdit}
						onCancel={handleCancelEdit}
					/>
					<AdEcoMetrics metrics={allMetrics} />
					{donor?.avatarUrl && (
						<AdAuthor
							avatarUrl={donor.avatarUrl}
							fio={
								donor?.firstName && donor?.lastName
									? `${donor.firstName} ${donor.lastName}`
									: FALLBACK_FIO
							}
							rating={donor?.rating ?? FALLBACK_RATING}
							itemsReceived={donor?.ecoStats?.itemsReceived ?? 0}
							itemsGifted={donor?.ecoStats?.itemsGifted ?? 0}
							year={
								donor?.createdAt.split('-')[0] || FALLBACK_DATE
							}
						/>
					)}
					<AdFooter
						createdAt={
							data?.createdAt?.split('T')[0] ?? FALLBACK_DATE
						}
						viewCount={
							data?.viewCount.toString() ??
							FALLBACK_VIEWS.toString()
						}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
};

export { AdPage };
