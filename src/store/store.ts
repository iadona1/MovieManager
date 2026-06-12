import { configureStore } from "@reduxjs/toolkit";
import moviesReducer from "../store/MovieSlice";
import listsReducer from "../store/ListSlice";
import listMoviesReducer from "../store/ListMovieSlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    lists: listsReducer,
    listMovies: listMoviesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;