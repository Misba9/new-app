import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { OrderStatusTracker } from '../../../components/OrderStatusTracker';
import { CartItemComponent } from '../../../components/CartItemComponent';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams();
  const { orders } = useSelector((state: RootState) => state.orders);
  const order = orders.find(o => o.id === id);

  if (!order) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order Not Found</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.centered}>
          <Text>Order details could not be found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const deliveryFee = order.total > 500 ? 0 : 30;
  const tax = (order.total - (order.discount || 0) - deliveryFee) * 0.05;
  const subtotal = order.total - (order.discount || 0) - deliveryFee - tax;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order #{order.id.slice(-6)}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Status</Text>
          <OrderStatusTracker statusHistory={order.statusHistory} currentStatus={order.status} />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Items ({order.items.length})</Text>
          {order.items.map(item => (
            <CartItemComponent key={`${item.product.id}-${item.weight}`} item={item} isReadOnly />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bill Details</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
          </View>
          {order.discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: '#27AE60' }]}>Discount ({order.couponCode})</Text>
              <Text style={[styles.summaryValue, { color: '#27AE60' }]}>- ₹{order.discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>{deliveryFee > 0 ? `₹${deliveryFee.toFixed(2)}` : 'Free'}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Taxes</Text>
            <Text style={styles.summaryValue}>₹{tax.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{order.total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  section: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  sectionTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333', marginBottom: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { fontSize: 16, fontFamily: 'Inter_400Regular', color: '#666' },
  summaryValue: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#333' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#E8E8E8', paddingTop: 16, marginTop: 8 },
  totalLabel: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333' },
  totalValue: { fontSize: 20, fontFamily: 'Inter_700Bold', color: '#27AE60' },
});
