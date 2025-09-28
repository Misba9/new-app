import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { ArrowLeft, MapPin, CreditCard, Tag, ChevronRight, XCircle } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../store/store';
import { createOrder } from '../../../store/slices/orderSlice';
import { clearCart, applyCoupon, removeCoupon } from '../../../store/slices/cartSlice';
import { router } from 'expo-router';

// In a real app, you'd import the Razorpay SDK
declare var Razorpay: any;

export default function CheckoutSummaryScreen() {
  const dispatch = useDispatch();
  const { items, subtotal, discount, couponCode, total } = useSelector((state: RootState) => state.cart);
  const { currentUser } = useSelector((state: RootState) => state.user);
  const { deliveryConfig, coupons, razorpayConfig } = useSelector((state: RootState) => state.config);
  
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [couponInput, setCouponInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const defaultAddress = currentUser?.addresses.find(a => a.isDefault);
  
  const deliveryFee = subtotal > deliveryConfig.freeDeliveryThreshold ? 0 : deliveryConfig.baseFee;
  const tax = total * 0.05; // 5% tax
  const finalTotal = total + deliveryFee + tax;

  const handleApplyCoupon = () => {
    if (couponInput.trim()) {
      const validCoupon = coupons.find(c => c.code === couponInput.toUpperCase());
      if (validCoupon) {
        dispatch(applyCoupon({coupon: validCoupon, subtotal}));
      } else {
        Alert.alert('Error', 'Invalid coupon code.');
      }
    }
  };

  const placeOrderOnBackend = () => {
    if (!defaultAddress || !currentUser) return;
    
    dispatch(createOrder({
      items,
      total: finalTotal,
      customerAddress: `${defaultAddress.fullAddress}, ${defaultAddress.colony}, ${defaultAddress.city}`,
      customerPhone: currentUser.phone,
      paymentMethod,
      discount,
      couponCode,
    }));

    dispatch(clearCart());
    
    Alert.alert('Success', 'Your order has been placed successfully!', [
      { text: 'OK', onPress: () => router.replace('/customer') }
    ]);
  }

  const handlePlaceOrder = async () => {
    if (!defaultAddress || !currentUser) {
      Alert.alert('Error', 'Please select a delivery address.');
      return;
    }

    setIsLoading(true);

    if (paymentMethod === 'cod') {
      placeOrderOnBackend();
      setIsLoading(false);
      return;
    }

    // --- SECURE RAZORPAY FLOW ---
    try {
      // 1. Call your backend to create a Razorpay Order
      // This endpoint would use your Key Secret securely on the server
      // const backendResponse = await fetch('YOUR_BACKEND_URL/create-order', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ amount: finalTotal * 100 }) // Amount in paise
      // });
      // const { order_id } = await backendResponse.json();

      // For simulation, we'll create a fake order_id
      const order_id = `order_${Date.now()}`;
      Alert.alert("Simulating Backend", `Created mock Razorpay Order ID: ${order_id}`);

      // 2. Open Razorpay Checkout with the order_id from your backend
      const options = {
        description: 'Groceries from GroceryGo',
        image: 'https://img-wrapper.vercel.app/image?url=https://your-logo.com/logo.png',
        currency: 'INR',
        key: razorpayConfig.keyId || process.env.EXPO_PUBLIC_RAZORPAY_KEY, // Use admin-configured key or fallback
        amount: finalTotal * 100,
        name: 'GroceryGo',
        order_id: order_id,
        prefill: {
          email: currentUser.email,
          contact: currentUser.phone,
          name: currentUser.name
        },
        theme: { color: '#27AE60' }
      };

      // This is a placeholder for the actual Razorpay SDK call
      // const razorpay = new Razorpay(options);
      // razorpay.open();
      
      // Simulating a successful payment response
      await new Promise(resolve => setTimeout(resolve, 2000));
      const paymentResponse = {
        razorpay_payment_id: `pay_${Date.now()}`,
        razorpay_order_id: order_id,
        razorpay_signature: 'mock_signature'
      };
      
      // 3. (Optional but recommended) Verify payment signature on your backend
      // await fetch('YOUR_BACKEND_URL/verify-payment', {
      //   method: 'POST', body: JSON.stringify(paymentResponse)
      // });

      // 4. Place order in our system
      placeOrderOnBackend();

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <TouchableOpacity style={styles.selectorBox} onPress={() => router.push('/customer/checkout/select-address')}>
            <MapPin size={24} color="#27AE60" />
            <View style={styles.selectorTextContainer}>
              {defaultAddress ? (
                <>
                  <Text style={styles.selectorTitle}>{defaultAddress.colony}, {defaultAddress.city}</Text>
                  <Text style={styles.selectorSubtitle}>{defaultAddress.fullAddress}</Text>
                </>
              ) : <Text style={styles.selectorTitle}>Select an Address</Text>}
            </View>
            <ChevronRight size={20} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <TouchableOpacity
            style={[styles.paymentOption, paymentMethod === 'razorpay' && styles.paymentOptionSelected]}
            onPress={() => setPaymentMethod('razorpay')}
          >
            <Text style={styles.paymentOptionTitle}>Pay Online</Text>
            <View style={[styles.radio, paymentMethod === 'razorpay' && styles.radioSelected]} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.paymentOption, paymentMethod === 'cod' && styles.paymentOptionSelected]}
            onPress={() => setPaymentMethod('cod')}
          >
            <Text style={styles.paymentOptionTitle}>Cash on Delivery</Text>
            <View style={[styles.radio, paymentMethod === 'cod' && styles.radioSelected]} />
          </TouchableOpacity>
        </View>

        {/* Coupon */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apply Coupon</Text>
          {couponCode ? (
            <View style={styles.appliedCouponContainer}>
              <Text style={styles.appliedCouponText}>Applied: {couponCode}</Text>
              <TouchableOpacity onPress={() => dispatch(removeCoupon())}>
                <XCircle size={20} color="#FF6B6B" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.couponInputContainer}>
              <Tag size={20} color="#888" />
              <TextInput
                style={styles.couponInput}
                placeholder="Enter coupon code"
                value={couponInput}
                onChangeText={setCouponInput}
                autoCapitalize="characters"
              />
              <TouchableOpacity style={styles.applyButton} onPress={handleApplyCoupon}>
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Bill Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bill Details</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
          </View>
          {discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: '#27AE60' }]}>Discount ({couponCode})</Text>
              <Text style={[styles.summaryValue, { color: '#27AE60' }]}>- ₹{discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>{deliveryFee > 0 ? `₹${deliveryFee.toFixed(2)}` : 'Free'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Taxes (5%)</Text>
            <Text style={styles.summaryValue}>₹{tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{finalTotal.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.placeOrderButton, isLoading && styles.placeOrderButtonDisabled]}
          onPress={handlePlaceOrder}
          disabled={isLoading}
        >
          <Text style={styles.placeOrderButtonText}>
            {isLoading ? 'Processing...' : `Place Order`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  content: { flex: 1 },
  section: { paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  sectionTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333', marginBottom: 16 },
  selectorBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 16, borderRadius: 12, gap: 12 },
  selectorTextContainer: { flex: 1 },
  selectorTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  selectorSubtitle: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#666', marginTop: 2 },
  paymentOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16, borderWidth: 1, borderColor: '#E8E8E8', borderRadius: 8, marginBottom: 12 },
  paymentOptionSelected: { borderColor: '#27AE60', backgroundColor: '#F0F9F4' },
  paymentOptionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#E8E8E8' },
  radioSelected: { borderColor: '#27AE60', backgroundColor: '#27AE60' },
  couponInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 12, paddingHorizontal: 16, gap: 12 },
  couponInput: { flex: 1, height: 50, fontSize: 16, fontFamily: 'Inter_400Regular' },
  applyButton: { backgroundColor: '#27AE60', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 },
  applyButtonText: { color: '#fff', fontFamily: 'Inter_600SemiBold' },
  appliedCouponContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F0F9F4', padding: 16, borderRadius: 12 },
  appliedCouponText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#27AE60' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { fontSize: 16, fontFamily: 'Inter_400Regular', color: '#666' },
  summaryValue: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#333' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E8E8E8', paddingTop: 16, marginTop: 8 },
  totalLabel: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333' },
  totalValue: { fontSize: 20, fontFamily: 'Inter_700Bold', color: '#27AE60' },
  footer: { paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#E8E8E8' },
  placeOrderButton: { backgroundColor: '#27AE60', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  placeOrderButtonDisabled: { backgroundColor: '#ccc' },
  placeOrderButtonText: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#fff' },
});
