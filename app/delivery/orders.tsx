import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Package, MapPin, Phone, Navigation, XCircle } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { Order, updateOrderStatus, assignDeliveryPartner } from '../../store/slices/orderSlice';
import { useMemo } from 'react';

export default function DeliveryOrders() {
  const dispatch = useDispatch();
  const { orders } = useSelector((state: RootState) => state.orders);
  const { user } = useSelector((state: RootState) => state.user);

  const availableOrders = useMemo(() => {
    return orders.filter(o => o.status === 'confirmed' && !o.deliveryPartnerId);
  }, [orders]);

  const myDeliveries = useMemo(() => {
    return orders.filter(o => o.deliveryPartnerId === user?.id && o.status !== 'delivered' && o.status !== 'cancelled');
  }, [orders, user]);

  const handleAcceptOrder = (order: Order) => {
    if (!user) return;
    dispatch(assignDeliveryPartner({ orderId: order.id, partnerId: user.id }));
    dispatch(updateOrderStatus({ id: order.id, status: 'out_for_delivery' }));
    Alert.alert('Order Accepted', `You are now assigned to deliver order #${order.id.slice(-6)}.`);
  };

  const handleRejectOrder = (order: Order) => {
    Alert.alert('Order Rejected', `You have rejected order #${order.id.slice(-6)}. It will be available to other partners.`);
  };

  const handleNavigate = (address: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    Linking.openURL(url);
  };

  const handleMarkDelivered = (order: Order) => {
    dispatch(updateOrderStatus({ id: order.id, status: 'delivered' }));
    Alert.alert('Delivery Complete', `Order #${order.id.slice(-6)} marked as delivered.`);
  };

  const renderOrderItem = ({ item, isMyDelivery }: { item: Order, isMyDelivery: boolean }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.customerName}>Order #{item.id.slice(-6)}</Text>
        <Text style={styles.amount}>₹{item.total.toFixed(2)}</Text>
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.detailRow}>
          <MapPin size={16} color="#666" />
          <Text style={styles.detailText}>{item.customerAddress}</Text>
        </View>
        <View style={styles.detailRow}>
          <Package size={16} color="#666" />
          <Text style={styles.detailText}>{item.items.length} items</Text>
        </View>
      </View>

      <View style={styles.orderActions}>
        {isMyDelivery ? (
          <>
            <TouchableOpacity style={styles.actionButton} onPress={() => handleNavigate(item.customerAddress)}>
              <Navigation size={18} color="#fff" />
              <Text style={styles.actionButtonText}>Navigate</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.deliveredButton]} onPress={() => handleMarkDelivered(item)}>
              <Text style={styles.actionButtonText}>Mark as Delivered</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity style={[styles.actionButton, styles.rejectButton]} onPress={() => handleRejectOrder(item)}>
              <XCircle size={18} color="#EF4444" />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, {flex: 4}]} onPress={() => handleAcceptOrder(item)}>
              <Text style={styles.actionButtonText}>Accept Order</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Delivery Tasks</Text>
      </View>

      <FlatList
        data={[...myDeliveries, ...availableOrders]}
        renderItem={({item}) => renderOrderItem({ item, isMyDelivery: !!item.deliveryPartnerId })}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {myDeliveries.length > 0 && <Text style={styles.sectionTitle}>My Current Deliveries</Text>}
            {myDeliveries.length > 0 && availableOrders.length > 0 && <View style={styles.divider} />}
            {availableOrders.length > 0 && <Text style={styles.sectionTitle}>Available for Pickup</Text>}
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No available orders right now. Check back soon!</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#333' },
  sectionTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333', marginBottom: 16, paddingHorizontal: 20 },
  ordersList: { paddingTop: 20, paddingBottom: 20 },
  orderCard: { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginHorizontal: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  customerName: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333' },
  amount: { fontSize: 20, fontFamily: 'Inter_700Bold', color: '#27AE60' },
  orderDetails: { marginBottom: 16 },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  detailText: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#666', flex: 1 },
  orderActions: { flexDirection: 'row', gap: 12, borderTopWidth: 1, borderTopColor: '#F5F5F5', paddingTop: 16 },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B35', paddingVertical: 12, borderRadius: 8, gap: 8 },
  deliveredButton: { backgroundColor: '#27AE60' },
  rejectButton: { flex: 1, backgroundColor: '#FEE2E2' },
  actionButtonText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#fff' },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyText: { fontSize: 16, fontFamily: 'Inter_400Regular', color: '#666', textAlign: 'center', paddingHorizontal: 40 },
  divider: { height: 1, backgroundColor: '#E8E8E8', marginHorizontal: 20, marginVertical: 20 },
});
