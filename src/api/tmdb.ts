import axios from "axios";
import type { Movie } from "../types/movie";
import type { ListResult } from "../types/listresult";
import type { ListDetails } from "../types/listMovies";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL as string;
const BASE4_URL = import.meta.env.VITE_TMDB_BASE4_URL as string;
const ACCOUNT_ID = import.meta.env.VITE_TMDB_ACCOUNT_ID as string;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID as string;

const jsonHeaders = {
	"Content-Type": "application/json;charset=utf-8",
};

export async function getPopularMovies(): Promise<Movie[]> {
	const response = await axios.get(`${BASE_URL}/movie/popular`, {
		params: {
			api_key: API_KEY,
		},
	});
	return response.data.results as Movie[];
}

export async function searchMovies(
	query: string,
	page: number = 1,
): Promise<{
	results: Movie[];
	page: number;
	total_pages: number;
	total_results: number;
}> {
	const response = await axios.get(`${BASE_URL}/search/movie`, {
		params: {
			api_key: API_KEY,
			query,
			include_adult: false,
			page,
		},
	});

	return response.data as {
		results: Movie[];
		page: number;
		total_pages: number;
		total_results: number;
	};
}

export async function getAccountLists(): Promise<ListResult> {
	const response = await axios.get(`${BASE_URL}/account/${ACCOUNT_ID}/lists`, {
		params: {
			api_key: API_KEY,
			session_id: SESSION_ID,
		},
	});
	return response.data as ListResult;
}

export async function createTMDBList({
	name,
	description,
	language,
}: {
	name: string;
	description: string;
	language: string;
}): Promise<number> {
	const response = await axios.post(
		`${BASE4_URL}/list`,
		{ name, description, language },
		{ headers: jsonHeaders },
	);

	if (!response.data.success) {
		throw new Error(response.data.status_message || "Failed to create list");
	}

	return response.data.list_id as number;
}

export async function getListDetails(listId: number): Promise<ListDetails> {
	const response = await axios.get(`${BASE_URL}/list/${listId}`, {
		params: { api_key: API_KEY },
	});

	return response.data as ListDetails;
}

export async function updateTMDBList({
	listId,
	name,
	description,
	language,
}: {
	listId: number;
	name: string;
	description: string;
	language: string;
}): Promise<void> {
	const response = await axios.put(
		`${BASE4_URL}/list/${listId}`,
		{ name, description, iso_639_1: language },
		{
			params: {
				api_key: API_KEY,
				session_id: SESSION_ID,
			},
			headers: jsonHeaders,
		},
	);

	if (!response.data.success) {
		throw new Error(response.data.status_message || "Failed to update list");
	}
}

export async function addMovieToList(listId: number, movieId: number) {
	const response = await axios.post(
		`${BASE4_URL}/list/${listId}/add_item`,
		{ media_id: movieId },
		{
			params: {
				api_key: API_KEY,
				session_id: SESSION_ID,
			},
			headers: jsonHeaders,
		},
	);

	return response.data;
}

export async function deleteTMDBList(listId: number): Promise<void> {
	const response = await axios.delete(`${BASE4_URL}/list/${listId}`, {
		params: {
			api_key: API_KEY,
			session_id: SESSION_ID,
		},
		headers: jsonHeaders,
	});

	if (!response.data.success) {
		throw new Error(response.data.status_message || "Failed to delete list");
	}
}
