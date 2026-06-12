import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { ListResult } from "../types/listresult";

const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const ACCOUNT_ID = import.meta.env.VITE_TMDB_ACCOUNT_ID;
const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

export const fetchLists = createAsyncThunk("lists/fetchLists", async () => {
  const response = await fetch(`${BASE_URL}/account/${ACCOUNT_ID}/lists`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text);
  }

  return (await response.json()) as ListResult;
});

export const createList = createAsyncThunk(
  "lists/createList",
  async ({ name, description, language }: { name: string; description: string; language: string }) => {
    const res = await axios.post(
      `${BASE_URL}/list`,
      { name, description, language },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json;charset=utf-8",
        },
      }
    );

    if (!res.data.success) throw new Error("Failed to create list");
    return res.data.list_id as number;
  }
);

const listsSlice = createSlice({
  name: "lists",
  initialState: {
    data: null as ListResult | null,
    loading: false,
    error: null as string | null,
    newListId: null as number | null,
  },
  reducers: {},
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

export default listsSlice.reducer;