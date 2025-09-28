import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, CheckCircle, XCircle, Truck, Package } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { updateOrderStatus, Order } from '../../store/slices/orderSlice';

export default function AdminOrders() {
  const { orders } = useSelector((state: RootState) => state.orders);
  const dispatch = useDispatch();

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    dispatch(updateOrderStatus({ id: orderId, status: newStatus }));
    Alert.alert('Status Updated', `Order #${orderId} has been marked as ${newStatus}.`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock size={20} color="#F59E0B" />;
      case 'confirmed': return <CheckCircle size={20} color="#10B981" />;
      case 'preparing': return <Package size={20} color="#3B82F6" />;
      case 'out_for_delivery': return <Truck size={20} color="#8B5CF6" />;
      case 'delivered': return <CheckCircle size={20} color="#10B981" />;
      case 'cancelled': return <XCircle size={20} color="#EF4444" />;
      default: return <Clock size={20} color="#6B7280" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#F59E0B';
      case 'confirmed': return '#10B981';
      case 'preparing': return '#3B82F6';
      case 'out_for_delivery': return '#8B5CF6';
      case 'delivered': return '#10B981';
      case 'cancelled': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const renderOrderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id.slice(-6)}</Text>
        <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(item.status)}20` }]}>
          {getStatusIcon(item.status)}
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status.replace('_', ' ')}</Text>
        </View>
      </View>

      <View style={styles.orderDetails}>
        <Text style={styles.orderAmount}>₹{item.total.toFixed(2)}</Text>
        <Text style={styles.itemCount}>{item.items.length} items</Text>
        <Text style={styles.orderDate}>
          {new Date(item.createdAt).toLocaleDateString('en-IN')} at{' '}
          {new Date(item.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>

      <View style={styles.orderActions}>
        {item.status === 'pending' && (
          <TouchableOpacity style={[styles.actionButton, styles.confirmButton]} onPress={() => handleUpdateStatus(item.id, 'confirmed')}>
            <Text style={styles.actionButtonText}>Confirm</Text>
          </TouchableOpacity>
        )}
        {item.status === 'confirmed' && (
          <TouchableOpacity style={[styles.actionButton, styles.prepareButton]} onPress={() => handleUpdateStatus(item.id, 'preparing')}>
            <Text style={styles.actionButtonText}>Start Preparing</Text>
          </TouchableOpacity>
        )}
         {item.status === 'preparing' && (
          <TouchableOpacity style={[styles.actionButton, styles.deliveryButton]} onPress={() => handleUpdateStatus(item.id, 'out_for_delivery')}>
            <Text style={styles.actionButtonText}>Out for Delivery</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Orders</Text>
        <Text style={styles.headerSubtitle}>{orders.length} total orders</Text>
      </View>
      
      <FlatList
        data={[...orders].reverse()}
        renderItem={renderOrderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.ordersList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No orders yet</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginTop: 4,
  },
  ordersList: {
    padding: 20,
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 6,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    textTransform: 'capitalize',
  },
  orderDetails: {
    marginBottom: 16,
  },
  orderAmount: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#27AE60',
    marginBottom: 4,
  },
  itemCount: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginBottom: 8,
  },
  orderDate: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#888',
  },
  orderActions: {
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingTop: 12,
    marginTop: 4,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButton: { backgroundColor: '#10B981' },
  prepareButton: { backgroundColor: '#3B82F6' },
  deliveryButton: { backgroundColor: '#8B5CF6' },
  actionButtonText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
});
