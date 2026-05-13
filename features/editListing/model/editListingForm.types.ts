import type { ListingDto } from '@/shared/api/generated/listings-api';

type UseEditListingFormProps = {
	initialData?: ListingDto;
	listingId?: string;
	isEnabled: boolean;
};

export type { UseEditListingFormProps };
