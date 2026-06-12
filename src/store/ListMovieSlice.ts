import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { ListMovies } from "../types/listMovies";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const SESSION_ID = import.meta.env.VITE_TMDB_SESSION_ID;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;

export const fetchListMovies = createAsyncThunk(
  "listMovies/fetchListMovies",
  async (listId: number) => {
    const response = await fetch(
      `${BASE_URL}/list/${listId}?api_key=${API_KEY}&session_id=${SESSION_ID}`
    );

    if (!response.ok) throw new Error("Failed to fetch list");

    const data = await response.json();
    return { movies: data.items as ListMovies[], listName: data.name as string };
  }
);

const listMoviesSlice = createSlice({
  name: "listMovies",
  initialState: {
    movies: [] as ListMovies[],
    listName: "",
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchListMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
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

export default listMoviesSlice.reducer;