import { fetchBaseQuery } from '@reduxjs/toolkit/query';

const BASE_URL =
	process.env.EXPO_PUBLIC_GATEWAY_URL ?? 'http://10.5.61.102:8080/api';

export const BASE_API_URL = BASE_URL;

export const baseQuery = fetchBaseQuery({
	baseUrl: BASE_URL,
	prepareHeaders: (headers) => {
		headers.set('Content-Type', 'application/json');
		return headers;
	},
});
