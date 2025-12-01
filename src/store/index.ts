import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './modules/products';
import cartReducer from './modules/cart';
import filterReducer from './modules/filter';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    filter: filterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;