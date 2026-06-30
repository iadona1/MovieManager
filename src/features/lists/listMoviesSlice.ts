import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ListMovieItem } from "../../types/listMovies";
import { getListDetails } from "../../api/tmdb";

export const fetchListMovies = createAsyncThunk(
	"listMovies/fetchListMovies",
	async (listId: number) => {
		const data = await getListDetails(listId);
		return {
			movies: data.items as ListMovieItem[],
			listName: data.name as string,
		};
	},
);

const listMoviesSlice = createSlice({
	name: "listMovies",
	initialState: {
		movies: [] as ListMovieItem[],
		listName: "",
		loading: false,
		error: null as string | null,
		currentListId: null as number | null,
	},
	reducers: {
		addMovieOptimistic(
			state,
			action: { payload: { listId: number; movie: ListMovieItem } },
		) {
			const { listId, movie } = action.payload;
			if (state.currentListId === listId) {
				// prevent duplicates
				if (!state.movies.find((m) => m.id === movie.id))
					state.movies.unshift(movie);
			}
		},
		removeMovieOptimistic(
			state,
			action: { payload: { listId: number; movieId: number } },
		) {
			const { listId, movieId } = action.payload;
			if (state.currentListId === listId) {
				state.movies = state.movies.filter((m) => m.id !== movieId);
			}
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchListMovies.pending, (state, action) => {
				state.loading = true;
				state.error = null;
				// meta.arg is the listId
				// @ts-ignore
				state.currentListId = action.meta.arg as number;
			})
			.addCase(fetchListMovies.fulfilled, (state, action) => {
				state.loading = false;
				state.movies = action.payload.movies;
				state.listName = action.payload.listName;
			})
			.addCase(fetchListMovies.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message ?? "Something went wrong";
			});
	},
});
export const { addMovieOptimistic, removeMovieOptimistic } =
	listMoviesSlice.actions;

export default listMoviesSlice.reducer;
