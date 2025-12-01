import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '../../types';
import type { RootState } from '../index';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity: number; selectedSpecs?: Record<string, string> }>) => {
      const { product, quantity, selectedSpecs } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => 
          item.product.id === product.id && 
          JSON.stringify(item.selectedSpecs) === JSON.stringify(selectedSpecs)
      );
      
      if (existingItemIndex !== -1) {
        state.items[existingItemIndex].quantity += quantity;
      } else {
        state.items.push({
          product,
          quantity,
          selectedSpecs
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<{ productId: number; selectedSpecs?: Record<string, string> }>) => {
      const { productId, selectedSpecs } = action.payload;
      state.items = state.items.filter(
        item => 
          !(item.product.id === productId && 
            JSON.stringify(item.selectedSpecs) === JSON.stringify(selectedSpecs))
      );
    },
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number; selectedSpecs?: Record<string, string> }>) => {
      const { productId, quantity, selectedSpecs } = action.payload;
      const itemIndex = state.items.findIndex(
        item => 
          item.product.id === productId && 
          JSON.stringify(item.selectedSpecs) === JSON.stringify(selectedSpecs)
      );
      
      if (itemIndex !== -1) {
        if (quantity <= 0) {
          // 如果数量为0或负数，从购物车中移除
          state.items.splice(itemIndex, 1);
        } else {
          // 否则更新数量
          state.items[itemIndex].quantity = quantity;
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartIsOpen = (state: RootState) => state.cart.isOpen;
export const selectCartTotal = (state: RootState) => 
  state.cart.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
export const selectCartItemCount = (state: RootState) => 
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export default cartSlice.reducer;