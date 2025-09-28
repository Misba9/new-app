import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Alert } from 'react-native';
import { Coupon } from './configSlice';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  unit: string;
  inStock: boolean;
  rating?: number;
  discountPrice?: number;
  description?: string;
  nutritionalInfo?: { name: string; value: string }[];
  reviews?: { id: string; author: string; rating: number; text: string }[];
  weights?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  weight?: string;
}

interface CartState {
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  total: number;
}

const initialState: CartState = {
  items: [],
  subtotal: 0,
  discount: 0,
  total: 0,
};

const calculateTotals = (state: CartState) => {
  state.subtotal = state.items.reduce((sum, item) => {
    const price = item.product.discountPrice ?? item.product.price;
    return sum + (price * item.quantity);
  }, 0);
  state.total = state.subtotal - state.discount;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      const { product, weight } = action.payload;
      const existingItem = state.items.find(item => item.product.id === product.id && item.weight === weight);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ product, weight, quantity: 1 });
      }
      calculateTotals(state);
    },
    removeFromCart: (state, action: PayloadAction<{ productId: string; weight?: string }>) => {
      state.items = state.items.filter(item => 
        !(item.product.id === action.payload.productId && item.weight === action.payload.weight)
      );
      calculateTotals(state);
    },
    updateQuantity: (state, action: PayloadAction<{ productId: string; weight?: string; quantity: number }>) => {
      const { productId, weight, quantity } = action.payload;
      const item = state.items.find(i => i.product.id === productId && i.weight === weight);
      if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
          state.items = state.items.filter(i => 
            !(i.product.id === productId && i.weight === weight)
          );
        }
      }
      calculateTotals(state);
    },
    applyCoupon: (state, action: PayloadAction<{coupon: Coupon, subtotal: number}>) => {
      const { coupon, subtotal } = action.payload;
      if (coupon.discountType === 'percentage') {
        state.discount = subtotal * (coupon.value / 100);
      } else {
        state.discount = coupon.value;
      }
      state.couponCode = coupon.code;
      Alert.alert('Success', `Coupon "${coupon.code}" applied!`);
      calculateTotals(state);
    },
    removeCoupon: (state) => {
      state.discount = 0;
      state.couponCode = undefined;
      calculateTotals(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.discount = 0;
      state.couponCode = undefined;
      state.total = 0;
    },
  },
});

export const { 
  addToCart, removeFromCart, updateQuantity, clearCart,
  applyCoupon, removeCoupon 
} = cartSlice.actions;
export default cartSlice.reducer;
