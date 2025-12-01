import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FilterState } from '../../types';
import type { RootState } from '../index';

const initialState: FilterState = {
  category: '',
  minPrice: 0,
  maxPrice: 1000,
  sortBy: 'default',
  searchQuery: '',
  itemsPerPage: 9,
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
      state.minPrice = action.payload.min;
      state.maxPrice = action.payload.max;
    },
    setSortBy: (state, action: PayloadAction<'default' | 'priceAsc' | 'priceDesc' | 'sales'>) => {
      state.sortBy = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
    },
    resetFilters: (state) => {
      state.category = '';
      state.minPrice = 0;
      state.maxPrice = 1000;
      state.sortBy = 'default';
      state.searchQuery = '';
      state.itemsPerPage = 9;
    },
  },
});

export const {
  setCategory,
  setPriceRange,
  setSortBy,
  setSearchQuery,
  setItemsPerPage,
  resetFilters,
} = filterSlice.actions;

export const selectFilter = (state: RootState) => state.filter;

export default filterSlice.reducer;