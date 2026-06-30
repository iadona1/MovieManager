import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../features/movies/moviesSlice";
import listsReducer from "../features/lists/listsSlice";
import listMoviesReducer from "../features/lists/listMoviesSlice";

export const store = configureStore({
	reducer: {
		movies: moviesReducer,
		lists: listsReducer,
		listMovies: listMoviesReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
