import { useLocalSearchParams, useRouter } from 'expo-router';

import { useGetUserProfileQuery } from '@/entities/users';
import { useEditListingForm } from '@/features/editListing';
import { useListingActions } from '@/features/listingActions';
import { useListingData } from '@/features/listingDataCombine';
import { useIsListingOwner } from '@/features/listingOwner';
import { useShareListing } from '@/features/shareListing';

export const useAdPage = () => {
	const { id } = useLocalSearchParams<{ id: string }>();
	const router = useRouter();

	const {
		data: listing,
		isLoading,
		photos,
		allPhotos,
		photoIndex,
		photoScrollRef,
		onPhotoScroll,
		tags,
		ecoMetrics,
	} = useListingData(id);

	const { handleShare } = useShareListing({
		title: listing?.title ?? 'Title',
		description: listing?.description ?? 'descr',
		url: `http://10.5.57.146/ads/${id}`,
	});

	const { data: donor } = useGetUserProfileQuery(listing?.donor?.id ?? '', {
		skip: !listing?.donor?.id,
	});

	const { isOwner: isMyAd } = useIsListingOwner(listing?.donor?.id);

	const {
		isEditMode,
		editForm,
		editErrors,
		isSaving,
		handlers: editHandlers,
	} = useEditListingForm({
		initialData: listing,
		listingId: id,
		isEnabled: isMyAd,
	});

	const { buttons: settingsButtons } = useListingActions({
		listingId: id,
		donorId: listing?.donor?.id,
		isOwner: isMyAd,
		handleStartEdit: editHandlers.handleStartEdit,
	});

	return {
		ad: listing,
		donor,
		isLoading,
		handleShare,
		mainPhoto: photos.main,
		otherPhotos: photos.others,
		allPhotos,
		photoIndex,
		photoScrollRef,
		onPhotoScroll,
		tags,
		allMetrics: ecoMetrics,
		isEditMode,
		editForm,
		editErrors,
		isSaving,
		settingsButtons,
		router,
		...editHandlers,
	};
};
