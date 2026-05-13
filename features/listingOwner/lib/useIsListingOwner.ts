import { useState, useEffect } from 'react';
import { getToken, TOKEN_KEY } from '@/shared/api';

const parseTokenUserId = async (token: string): Promise<string | null> => {
	try {
		const base64Url = token.split('.')[1];
		const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
		const json = decodeURIComponent(
			atob(base64)
				.split('')
				.map(
					(c) =>
						'%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2),
				)
				.join(''),
		);
		return (
			JSON.parse(json)[
				'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
			] ?? null
		);
	} catch {
		return null;
	}
};

const useIsListingOwner = (donorId: string | undefined) => {
	const [isOwner, setIsOwner] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		if (!donorId) {
			setIsOwner(false);
			setIsLoading(false);
			return;
		}

		let mounted = true;

		const checkOwnership = async () => {
			const token = await getToken(TOKEN_KEY);
			if (!token || !mounted) {
				setIsLoading(false);
				return;
			}

			const myId = await parseTokenUserId(token);
			if (mounted) {
				setIsOwner(myId === donorId);
				setIsLoading(false);
			}
		};

		checkOwnership();
		return () => {
			mounted = false;
		};
	}, [donorId]);

	return { isOwner, isLoading };
};

export { useIsListingOwner };
