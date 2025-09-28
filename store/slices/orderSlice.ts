import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from './cartSlice';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface StatusHistory {
  status: OrderStatus;
  timestamp: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  statusHistory: StatusHistory[];
  customerAddress: string;
  customerPhone: string;
  paymentMethod: 'razorpay' | 'cod';
  createdAt: string;
  deliveryPartnerId?: string;
  discount?: number;
  couponCode?: string;
}

interface OrderState {
  orders: Order[];
  currentOrder?: Order;
}

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    createOrder: (state, action: PayloadAction<Omit<Order, 'id' | 'createdAt' | 'status' | 'statusHistory'>>) => {
      const now = new Date().toISOString();
      const newOrder: Order = {
        ...action.payload,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: now,
        statusHistory: [{ status: 'pending', timestamp: now }],
      };
      state.orders.push(newOrder);
      state.currentOrder = newOrder;
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: OrderStatus }>) => {
      const order = state.orders.find(o => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
        order.statusHistory.push({ status: action.payload.status, timestamp: new Date().toISOString() });
        if (state.currentOrder?.id === action.payload.id) {
          state.currentOrder.status = action.payload.status;
        }
      }
    },
    assignDeliveryPartner: (state, action: PayloadAction<{ orderId: string; partnerId: string }>) => {
      const order = state.orders.find(o => o.id === action.payload.orderId);
      if (order) {
        order.deliveryPartnerId = action.payload.partnerId;
      }
    },
  },
});

export const { createOrder, updateOrderStatus, assignDeliveryPartner } = orderSlice.actions;
export default orderSlice.reducer;
