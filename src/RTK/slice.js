import { createSlice } from "@reduxjs/toolkit";
import { fetchPokemon } from "./thunk";

export const pokemonSlice = createSlice({
  name: "pokemon",
  initialState: {
    data: [],
    status: "idle",
  },
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      const item = state.data.find((el) => el.id === id);
      if (item) item.like = !item.like;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemon.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPokemon.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(fetchPokemon.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      });
  },
});
