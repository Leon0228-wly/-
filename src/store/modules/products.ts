import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../../types';
import type { RootState } from '../index';
import { fetchProducts as fetchProductsApi, fetchProductById as fetchProductByIdApi } from '../../data/api';

interface ProductsState {
  items: Product[];
  currentProduct: Product | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProductsState = {
  items: [],
  currentProduct: null,
  loading: false,
  error: null,
};

// 异步获取商品列表
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const data = await fetchProductsApi();
    return data;
  }
);

// 异步获取商品详情
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: number) => {
    const data = await fetchProductByIdApi(id);
    return data;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || '获取商品列表失败';
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action: PayloadAction<Product | null>) => {
        state.loading = false;
        state.currentProduct = action.payload;
        // 如果商品不在列表中，添加到列表
        if (action.payload) {
          const existingIndex = state.items.findIndex(p => p.id === action.payload!.id);
          if (existingIndex === -1) {
            state.items.push(action.payload);
          }
        }
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || '获取商品详情失败';
      });
  },
});

export const selectProducts = (state: RootState) => state.products.items;
export const selectCurrentProduct = (state: RootState) => state.products.currentProduct;
export const selectProductsLoading = (state: RootState) => state.products.loading;
export const selectProductsError = (state: RootState) => state.products.error;

export default productsSlice.reducer;