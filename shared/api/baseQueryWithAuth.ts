import { fetchBaseQuery } from '@reduxjs/toolkit/query';
import * as SecureStore from 'expo-secure-store';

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

/**
 * Имена кук, которые кладёт бэкенд в Set-Cookie.
 * Поменяй на реальные имена, если бэкенд использует другие.
 */
const COOKIE_ACCESS_NAME = 'accessToken';
const COOKIE_REFRESH_NAME = 'refreshToken';

/** Парсит значение куки по имени из строки Set-Cookie. */
const parseCookieValue = (cookieHeader: string, name: string): string | null => {
	// Несколько Set-Cookie склеиваются через запятую, но только
	// когда запятая не является частью значения (напр. expires).
	const parts = cookieHeader.split(/,(?=\s*[\w-]+=)/);
	for (const part of parts) {
		const [pair] = part.trim().split(';');
		const eqIdx = pair.indexOf('=');
		if (eqIdx === -1) continue;
		const key = pair.slice(0, eqIdx).trim();
		const val = pair.slice(eqIdx + 1).trim();
		if (key === name) return val;
	}
	return null;
};

/**
 * Извлекает токены из заголовка Set-Cookie и сохраняет в SecureStore.
 * Вызывай после успешного логина, регистрации или обновления токена.
 */
export const saveTokensFromResponse = async (
	response: Response | undefined,
): Promise<void> => {
	if (!response) return;

	const cookieHeader =
		response.headers.get('set-cookie') ??
		response.headers.get('Set-Cookie');

	if (!cookieHeader) return;

	const accessToken = parseCookieValue(cookieHeader, COOKIE_ACCESS_NAME);
	const refreshToken = parseCookieValue(cookieHeader, COOKIE_REFRESH_NAME);

	if (accessToken) await saveToken(TOKEN_KEY, accessToken);
	if (refreshToken) await saveToken(REFRESH_TOKEN_KEY, refreshToken);
};

const baseQueryWithoutAuth = fetchBaseQuery({
	baseUrl: BASE_API_URL,
	prepareHeaders: async (headers) => {
		headers.set('Content-Type', 'application/json');
		console.log(3);

		const token = await SecureStore.getItemAsync(TOKEN_KEY);

		console.log(token);
		if (token) {
			console.log(4);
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
	console.log(1);

	if (result.error && result.error.status === 401) {
		const refreshToken = await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);

		console.log(2);
		console.log(refreshToken);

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
				// Токены приходят в Set-Cookie — сохраняем из заголовков
				await saveTokensFromResponse(refreshResult.meta?.response);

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
