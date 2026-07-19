import { createSlice } from '@reduxjs/toolkit';

const FAVORITES_STORAGE_KEY = 'travelTrucksFavorites';

function loadFavoriteIds() {
  try {
    const savedIds = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return savedIds ? JSON.parse(savedIds) : [];
  } catch {
    return [];
  }
}

function saveFavoriteIds(ids) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    return;
  }
}

const initialState = {
  ids: loadFavoriteIds(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      state.ids = state.ids.includes(id)
        ? state.ids.filter((item) => item !== id)
        : [...state.ids, id];
      saveFavoriteIds(state.ids);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
