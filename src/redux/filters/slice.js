import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  location: '',
  form: '',
  equipment: {
    AC: false,
    kitchen: false,
    bathroom: false,
    TV: false,
    radio: false,
    refrigerator: false,
    microwave: false,
    gas: false,
    water: false,
  },
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setLocation(state, action) {
      state.location = action.payload;
    },
    toggleEquipment(state, action) {
      const key = action.payload;
      state.equipment[key] = !state.equipment[key];
    },
    setForm(state, action) {
      state.form = state.form === action.payload ? '' : action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { resetFilters, setForm, setLocation, toggleEquipment } =
  filtersSlice.actions;
export default filtersSlice.reducer;
