import { Platform, Share } from 'react-native';

type UseShareListingProps = {
	title: string;
	description?: string;
	url: string;
};

const useShareListing = ({ title, description, url }: UseShareListingProps) => {
	const handleShare = async () => {
		try {
			const shortDescription = description
				? `${description.slice(0, 100)}${description.length > 100 ? '...' : ''}`
				: '';

			const shareMessage =
				Platform.OS === 'ios'
					? `${title}\n\n${shortDescription}`.trim()
					: `${title}\n\n${shortDescription}\n\n🔗 ${url}`.trim();

			const result = await Share.share(
				{
					message: shareMessage,
					title: title,
					url: url,
				},
				{
					subject: title,
				},
			);

			if (result.action === Share.sharedAction) {
				if (result.activityType) {
					console.log('Shared via:', result.activityType);
				} else {
					console.log('Share dialog dismissed');
				}
			} else if (result.action === Share.dismissedAction) {
				console.log('Share dismissed');
			}
		} catch (error) {
			console.error('Error sharing:', error);
		}
	};

	return { handleShare };
};

export { useShareListing };
