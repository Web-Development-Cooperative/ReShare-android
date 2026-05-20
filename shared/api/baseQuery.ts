import { fetchBaseQuery } from '@reduxjs/toolkit/query';

const BASE_URL =
	process.env.EXPO_PUBLIC_GATEWAY_URL ?? 'https://api.share-sphere.ru/api';

export const BASE_API_URL = BASE_URL;

export const baseQuery = fetchBaseQuery({
	baseUrl: BASE_URL,
	prepareHeaders: (headers) => {
		headers.set('Content-Type', 'application/json');
		return headers;
	},
});
