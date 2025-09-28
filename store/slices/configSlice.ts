import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Coupon {
    id: string;
    code: string;
    discountType: 'percentage' | 'fixed';
    value: number;
}

export interface DeliveryConfig {
    baseFee: number;
    freeDeliveryThreshold: number;
}

export interface RazorpayConfig {
    keyId: string;
    keySecret: string; // Note: In a real app, this should NOT be in client-side state.
}

interface ConfigState {
    coupons: Coupon[];
    deliveryConfig: DeliveryConfig;
    razorpayConfig: RazorpayConfig;
}

const initialState: ConfigState = {
    coupons: [
        { id: '1', code: 'SAVE10', discountType: 'percentage', value: 10 },
        { id: '2', code: 'FRESH50', discountType: 'fixed', value: 50 },
    ],
    deliveryConfig: {
        baseFee: 30,
        freeDeliveryThreshold: 500,
    },
    razorpayConfig: {
        keyId: '',
        keySecret: '', // This is for simulation purposes only.
    }
};

const configSlice = createSlice({
    name: 'config',
    initialState,
    reducers: {
        addCoupon: (state, action: PayloadAction<Coupon>) => {
            state.coupons.push(action.payload);
        },
        updateCoupon: (state, action: PayloadAction<Coupon>) => {
            const index = state.coupons.findIndex(c => c.id === action.payload.id);
            if (index !== -1) {
                state.coupons[index] = action.payload;
            }
        },
        deleteCoupon: (state, action: PayloadAction<string>) => {
            state.coupons = state.coupons.filter(c => c.id !== action.payload);
        },
        updateDeliveryConfig: (state, action: PayloadAction<DeliveryConfig>) => {
            state.deliveryConfig = action.payload;
        },
        updateRazorpayConfig: (state, action: PayloadAction<RazorpayConfig>) => {
            state.razorpayConfig = action.payload;
        }
    }
});

export const { 
    addCoupon, updateCoupon, deleteCoupon, 
    updateDeliveryConfig, updateRazorpayConfig 
} = configSlice.actions;
export default configSlice.reducer;
