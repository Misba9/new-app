import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Address {
  id: string;
  colony: string;
  city: string;
  fullAddress: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  last4: string;
  brand: string;
  expiry: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'delivery' | 'admin';
  status: 'active' | 'blocked';
  addresses: Address[];
  paymentMethods: PaymentMethod[];
}

interface UserState {
  currentUser?: User;
  isAuthenticated: boolean;
  users: User[]; // To manage all users for admin
}

const initialUsers: User[] = [
    { id: 'cust-1', name: 'John Doe', email: 'john.doe@example.com', phone: '9876543210', role: 'customer', status: 'active', addresses: [], paymentMethods: [] },
    { id: 'del-1', name: 'Mike Ross', email: 'mike.ross@example.com', phone: '8765432109', role: 'delivery', status: 'active', addresses: [], paymentMethods: [] },
    { id: 'admin-1', name: 'Admin User', email: 'admin@example.com', phone: '7654321098', role: 'admin', status: 'active', addresses: [], paymentMethods: [] },
];


const initialState: UserState = {
  isAuthenticated: false,
  users: initialUsers,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<Omit<User, 'addresses' | 'paymentMethods' | 'status'>>) => {
      state.currentUser = {
        ...action.payload,
        status: 'active',
        addresses: [
          { id: 'addr1', colony: 'Koramangala', city: 'Bengaluru', fullAddress: '123, 4th Cross, Koramangala 5th Block', isDefault: true },
          { id: 'addr2', colony: 'Indiranagar', city: 'Bengaluru', fullAddress: '456, 12th Main, Indiranagar', isDefault: false },
        ],
        paymentMethods: [
          { id: 'card1', last4: '4242', brand: 'Visa', expiry: '12/28', isDefault: true },
        ],
      };
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.currentUser = undefined;
      state.isAuthenticated = false;
    },
    updateProfile: (state, action: PayloadAction<Partial<Pick<User, 'name' | 'email' | 'phone'>>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
    addAddress: (state, action: PayloadAction<Omit<Address, 'id' | 'isDefault'>>) => {
      if (state.currentUser) {
        const newAddress: Address = {
          ...action.payload,
          id: `addr${Date.now()}`,
          isDefault: state.currentUser.addresses.length === 0,
        };
        state.currentUser.addresses.push(newAddress);
      }
    },
    updateAddress: (state, action: PayloadAction<Address>) => {
      if (state.currentUser) {
        const index = state.currentUser.addresses.findIndex(addr => addr.id === action.payload.id);
        if (index !== -1) {
          state.currentUser.addresses[index] = action.payload;
        }
      }
    },
    deleteAddress: (state, action: PayloadAction<string>) => {
      if (state.currentUser) {
        state.currentUser.addresses = state.currentUser.addresses.filter(addr => addr.id !== action.payload);
        if (state.currentUser.addresses.length > 0 && !state.currentUser.addresses.some(a => a.isDefault)) {
          state.currentUser.addresses[0].isDefault = true;
        }
      }
    },
    setDefaultAddress: (state, action: PayloadAction<string>) => {
      if (state.currentUser) {
        state.currentUser.addresses.forEach(addr => {
          addr.isDefault = addr.id === action.payload;
        });
      }
    },
    addPaymentMethod: (state, action: PayloadAction<Omit<PaymentMethod, 'id' | 'isDefault'>>) => {
      if (state.currentUser) {
        const newPaymentMethod: PaymentMethod = {
          ...action.payload,
          id: `card${Date.now()}`,
          isDefault: state.currentUser.paymentMethods.length === 0,
        };
        state.currentUser.paymentMethods.push(newPaymentMethod);
      }
    },
    deletePaymentMethod: (state, action: PayloadAction<string>) => {
      if (state.currentUser) {
        state.currentUser.paymentMethods = state.currentUser.paymentMethods.filter(pm => pm.id !== action.payload);
      }
    },
    // Admin actions
    toggleUserStatus: (state, action: PayloadAction<string>) => {
      const user = state.users.find(u => u.id === action.payload);
      if (user) {
        user.status = user.status === 'active' ? 'blocked' : 'active';
      }
    },
  },
});

export const { 
  login, logout, updateProfile, 
  addAddress, updateAddress, deleteAddress, setDefaultAddress,
  addPaymentMethod, deletePaymentMethod, toggleUserStatus
} = userSlice.actions;
export default userSlice.reducer;
