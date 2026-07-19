import { createAsyncThunk } from '@reduxjs/toolkit';
import { getCamperById, getCampers } from '../../api/campers.js';

const PAGE_SIZE = 4;

function normalizeApiResponse(data) {
  if (Array.isArray(data)) {
    return { items: data, total: data.length };
  }

  return {
    items: data.items ?? [],
    total: data.total ?? data.items?.length ?? 0,
  };
}

export const fetchCampers = createAsyncThunk(
  'campers/fetchAll',
  async ({ filters, page = 1, replace = false }, thunkApi) => {
    try {
      const params = {
        page,
        limit: PAGE_SIZE,
      };

      if (filters.location.trim()) {
        params.location = filters.location.trim();
      }

      if (filters.form) {
        params.form = filters.form;
      }

      Object.entries(filters.equipment).forEach(([key, checked]) => {
        if (checked) {
          params[key] = true;
        }
      });

      const data = await getCampers(params);
      return { ...normalizeApiResponse(data), page, replace };
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message ?? 'No campers found',
      );
    }
  },
);

export const fetchCamperById = createAsyncThunk(
  'campers/fetchById',
  async (id, thunkApi) => {
    try {
      return await getCamperById(id);
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message ?? 'Failed to load camper',
      );
    }
  },
);
