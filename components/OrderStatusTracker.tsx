import { View, Text, StyleSheet } from 'react-native';
import { CheckCircle, Package, Truck } from 'lucide-react-native';
import { OrderStatus, StatusHistory } from '../store/slices/orderSlice';
import { format } from 'date-fns';

interface OrderStatusTrackerProps {
  statusHistory: StatusHistory[];
  currentStatus: OrderStatus;
}

const statusSteps: OrderStatus[] = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];
const statusLabels: Record<OrderStatus, string> = {
  pending: 'Placed',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

export function OrderStatusTracker({ statusHistory, currentStatus }: OrderStatusTrackerProps) {
  const currentStepIndex = statusSteps.indexOf(currentStatus);

  const getStatusTime = (status: OrderStatus) => {
    const historyItem = statusHistory.find(h => h.status === status);
    return historyItem ? format(new Date(historyItem.timestamp), 'p, dd MMM') : null;
  };

  if (currentStatus === 'cancelled') {
    return (
      <View style={styles.cancelledContainer}>
        <Text style={styles.cancelledText}>Order Cancelled</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {statusSteps.map((status, index) => {
        const isActive = index <= currentStepIndex;
        const isCurrent = index === currentStepIndex;
        const time = getStatusTime(status);

        return (
          <View key={status} style={styles.stepContainer}>
            <View style={styles.iconLineContainer}>
              {index > 0 && <View style={[styles.line, isActive && styles.activeLine]} />}
              <View style={[styles.iconContainer, isActive && styles.activeIconContainer]}>
                <CheckCircle size={20} color={isActive ? '#fff' : '#ccc'} />
              </View>
            </View>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, isActive && styles.activeLabel]}>{statusLabels[status]}</Text>
              {time && <Text style={styles.time}>{time}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 70,
  },
  iconLineContainer: {
    alignItems: 'center',
    marginRight: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconContainer: {
    backgroundColor: '#27AE60',
  },
  line: {
    width: 2,
    height: 30,
    backgroundColor: '#F5F5F5',
  },
  activeLine: {
    backgroundColor: '#27AE60',
  },
  labelContainer: {
    paddingTop: 8,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#ccc',
  },
  activeLabel: {
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  time: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    marginTop: 4,
  },
  cancelledContainer: {
    padding: 20,
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    alignItems: 'center',
  },
cancelledText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#EF4444',
  }
});
