import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ShoppingBag } from 'lucide-react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { router } from 'expo-router';
import { Order } from '../../store/slices/orderSlice';

export default function MyOrdersScreen() {
  const { orders } = useSelector((state: RootState) => state.orders);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return '#27AE60';
      case 'out_for_delivery': return '#8B5CF6';
      case 'preparing': return '#3B82F6';
      case 'confirmed': return '#10B981';
      case 'cancelled': return '#EF4444';
      default: return '#F59E0B';
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <TouchableOpacity style={styles.orderCard} onPress={() => router.push(`/customer/order-detail/${item.id}`)}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id.slice(-6)}</Text>
        <Text style={styles.orderDate}>{new Date(item.createdAt).toLocaleDateString('en-IN')}</Text>
      </View>
      <View style={styles.orderFooter}>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status.replace('_', ' ')}</Text>
        </View>
        <Text style={styles.orderTotal}>₹{item.total.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={[...orders].reverse()}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <ShoppingBag size={64} color="#ccc" />
            <Text style={styles.emptyText}>You have no orders</Text>
            <Text style={styles.emptySubtext}>Your past and current orders will appear here.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8', backgroundColor: '#fff' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  listContainer: { padding: 20 },
  orderCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderId: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  orderDate: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#888' },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  statusText: { fontSize: 12, fontFamily: 'Inter_500Medium', color: '#fff', textTransform: 'capitalize' },
  orderTotal: { fontSize: 18, fontFamily: 'Inter_700Bold', color: '#27AE60' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 100 },
  emptyText: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#666', marginTop: 24 },
  emptySubtext: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#888', marginTop: 8, textAlign: 'center', paddingHorizontal: 40 },
});
