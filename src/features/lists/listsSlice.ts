import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ListResult } from "../../types/listresult";
import { getAccountLists, createTMDBList } from "../../api/tmdb";

export const fetchLists = createAsyncThunk("lists/fetchLists", async () => {
	return getAccountLists();
});

export const createList = createAsyncThunk(
	"lists/createList",
	async (
		{
			name,
			description,
			language,
		}: {
			name: string;
			description: string;
			language: string;
		},
		thunkAPI,
	) => {
		const listId = await createTMDBList({ name, description, language });
		thunkAPI.dispatch(fetchLists());
		return listId;
	},
);

const listsSlice = createSlice({
	name: "lists",
	initialState: {
		data: null as ListResult | null,
		loading: false,
		error: null as string | null,
		newListId: null as number | null,
	},
	reducers: {
		addMovieToListOptimistic(
			state,
			action: { payload: { listId: number; movie: any } },
		) {
			const { listId, movie } = action.payload;
			if (!state.data) return;
			const target = state.data.results.find((l) => l.id === listId);
			if (target) {
				target.item_count = (target.item_count || 0) + 1;
				// set poster if missing
				if (!target.poster_path && movie?.poster_path)
					target.poster_path = movie.poster_path;
			}
			state.newListId = null;
		},
		removeMovieFromListOptimistic(
			state,
			action: { payload: { listId: number; movieId: number } },
		) {
			const { listId } = action.payload;
			if (!state.data) return;
			const target = state.data.results.find((l) => l.id === listId);
			if (target) {
				target.item_count = Math.max(0, (target.item_count || 1) - 1);
			}
		},
		addRecentlyPreview(
			state,
			action: { payload: { listId: number; movie: any } },
		) {
			const { listId, movie } = action.payload;
			if (!state.data) return;
			if (!(state.data as any).recentlyAdded)
				(state.data as any).recentlyAdded = {};
			const map = (state.data as any).recentlyAdded as Record<number, any[]>;
			if (!map[listId]) map[listId] = [];
			// keep up to 4 previews
			map[listId] = [
				movie,
				...map[listId].filter((m) => m.id !== movie.id),
			].slice(0, 4);
		},
		removeRecentlyPreview(
			state,
			action: { payload: { listId: number; movieId: number } },
		) {
			const { listId, movieId } = action.payload;
			if (!state.data) return;
			const map = (state.data as any).recentlyAdded as
				| Record<number, any[]>
				| undefined;
			if (!map || !map[listId]) return;
			map[listId] = map[listId].filter((m) => m.id !== movieId);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchLists.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchLists.fulfilled, (state, action) => {
				state.loading = false;
				state.data = action.payload;
			})
			.addCase(fetchLists.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message ?? "Something went wrong";
			})
			.addCase(createList.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(createList.fulfilled, (state, action) => {
				state.loading = false;
				state.newListId = action.payload;
			})
			.addCase(createList.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message ?? "Failed to create list";
			});
	},
});

export const {
	addMovieToListOptimistic,
	removeMovieFromListOptimistic,
	addRecentlyPreview,
	removeRecentlyPreview,
} = listsSlice.actions;

export default listsSlice.reducer;
