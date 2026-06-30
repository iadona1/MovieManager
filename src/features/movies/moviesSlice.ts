import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Movie } from "../../types/movie";
import { getPopularMovies, searchMovies } from "../../api/tmdb";

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async () => {
	return getPopularMovies();
});

export const fetchSearchMovies = createAsyncThunk(
	"movies/fetchSearchMovies",
	async ({ query, page }: { query: string; page?: number }) => {
		return searchMovies(query, page ?? 1);
	},
	{
		condition: ({ query, page = 1 }, { getState }) => {
			const state: any = getState();
			const cache = state.movies?.searchCache ?? {};
			if (cache[query] && cache[query][page]) {
				// already cached — skip fetching
				return false;
			}
			return true;
		},
	},
);

const moviesSlice = createSlice({
	name: "movies",
	initialState: {
		items: [] as Movie[],
		loading: false,
		error: null as string | null,
		// pagination info for searches
		page: 1,
		totalPages: 1,
		totalResults: 0,
		lastQuery: "",
		// cache: { [query]: { [page]: { results,page,total_pages,total_results } } }
		searchCache: {} as Record<
			string,
			Record<
				number,
				{
					results: Movie[];
					page: number;
					total_pages: number;
					total_results: number;
				}
			>
		>,
	},
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchMovies.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchMovies.fulfilled, (state, action) => {
				state.loading = false;
				state.items = action.payload;
			})
			.addCase(fetchMovies.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message ?? "Something went wrong";
			})
			.addCase(fetchSearchMovies.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchSearchMovies.fulfilled, (state, action) => {
				state.loading = false;
				const payload = action.payload;
				const q = (action.meta.arg as { query: string }).query;
				// cache the page
				if (!state.searchCache[q]) state.searchCache[q] = {};
				state.searchCache[q][payload.page] = payload;

				// if same query and page > 1, append results for infinite scroll / pagination
				if (state.lastQuery === q && payload.page > 1) {
					state.items = [...state.items, ...payload.results];
				} else {
					state.items = payload.results;
				}

				state.page = payload.page ?? 1;
				state.totalPages = payload.total_pages ?? 1;
				state.totalResults = payload.total_results ?? 0;
				state.lastQuery = q;
			})
			.addCase(fetchSearchMovies.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message ?? "Search failed";
			});
	},
});

export default moviesSlice.reducer;
