import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from './cartSlice';
import { mockProducts, categories as mockCategories } from '../../data/mockData';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface ProductState {
  products: Product[];
  categories: Category[];
}

const initialState: ProductState = {
  products: mockProducts,
  categories: mockCategories,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.products.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    deleteProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
    },
    updateCategory: (state, action: PayloadAction<Category>) => {
        const index = state.categories.findIndex(c => c.id === action.payload.id);
        if (index !== -1) {
            state.categories[index] = action.payload;
        }
    },
    deleteCategory: (state, action: PayloadAction<string>) => {
        state.categories = state.categories.filter(c => c.id !== action.payload);
    }
  },
});

export const { 
    addProduct, updateProduct, deleteProduct,
    addCategory, updateCategory, deleteCategory
} = productSlice.actions;
export default productSlice.reducer;
