import { createSlice } from '@reduxjs/toolkit';
import { fetchCamperById, fetchCampers } from './operations.js';

const initialState = {
  items: [],
  total: 0,
  page: 1,
  selected: null,
  isLoading: false,
  isDetailsLoading: false,
  error: null,
};

const campersSlice = createSlice({
  name: 'campers',
  initialState,
  reducers: {
    clearCampers(state) {
      state.items = [];
      state.total = 0;
      state.page = 1;
      state.error = null;
    },
    clearSelectedCamper(state) {
      state.selected = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
        if (action.meta.arg.replace) {
          state.items = [];
          state.total = 0;
          state.page = 1;
        }
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.total = Number(action.payload.total);
        state.page = action.payload.page;
        state.items = action.payload.replace
          ? action.payload.items
          : [...state.items, ...action.payload.items];
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchCamperById.pending, (state) => {
        state.isDetailsLoading = true;
        state.error = null;
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.isDetailsLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.isDetailsLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCampers, clearSelectedCamper } = campersSlice.actions;
export default campersSlice.reducer;
