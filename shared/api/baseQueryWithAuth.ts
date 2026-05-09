import * as SecureStore from 'expo-secure-store';
import { fetchBaseQuery } from '@reduxjs/toolkit/query';

import type {
	BaseQueryFn,
	FetchArgs,
	FetchBaseQueryError,
	FetchBaseQueryMeta,
} from '@reduxjs/toolkit/query';

import { BASE_API_URL } from './baseQuery';

export const TOKEN_KEY = 'accessToken';
export const REFRESH_TOKEN_KEY = 'refreshToken';

export const saveToken = (key: string, value: string): Promise<void> =>
	SecureStore.setItemAsync(key, value);

export const getToken = (key: string): Promise<string | null> =>
	SecureStore.getItemAsync(key);

export const deleteToken = (key: string): Promise<void> =>
	SecureStore.deleteItemAsync(key);

const baseQueryWithoutAuth = fetchBaseQuery({
	baseUrl: BASE_API_URL,
	prepareHeaders: async (headers) => {
		headers.set('Content-Type', 'application/json');

		const token = await SecureStore.getItemAsync(TOKEN_KEY);
		if (token) {
			headers.set('Authorization', `Bearer ${token}`);
		}

		return headers;
	},
});

let onUnauthorized: (() => void) | null = null;

export const setUnauthorizedHandler = (handler: () => void) => {
	onUnauthorized = handler;
};

const baseQueryWithAuth: BaseQueryFn<
	FetchArgs | string,
	unknown,
	FetchBaseQueryError,
	object,
	FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
	let result = await baseQueryWithoutAuth(args, api, extraOptions);

	if (result.error && result.error.status === 401) {
		const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);

		if (refreshToken) {
			const refreshResult = await baseQueryWithoutAuth(
				{
					url: '/auth/refresh',
					method: 'POST',
					headers: { Authorization: `Bearer ${refreshToken}` },
				},
				api,
				extraOptions,
			);

			if (refreshResult.data) {
				const data = refreshResult.data as { accessToken?: string; refreshToken?: string };

				if (data.accessToken) {
					await saveToken(TOKEN_KEY, data.accessToken);
				}
				if (data.refreshToken) {
					await saveToken(REFRESH_TOKEN_KEY, data.refreshToken);
				}

				result = await baseQueryWithoutAuth(args, api, extraOptions);
			} else {
				await deleteToken(TOKEN_KEY);
				await deleteToken(REFRESH_TOKEN_KEY);
				onUnauthorized?.();
			}
		} else {
			onUnauthorized?.();
		}
	}

	return result;
};

export { baseQueryWithAuth };
