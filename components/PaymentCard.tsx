import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CreditCard, Trash2 } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { PaymentMethod, deletePaymentMethod } from '../store/slices/userSlice';

interface PaymentCardProps {
  paymentMethod: PaymentMethod;
}

export function PaymentCard({ paymentMethod }: PaymentCardProps) {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <CreditCard size={24} color="#27AE60" style={styles.icon} />
      <View style={styles.cardDetails}>
        <Text style={styles.brand}>{paymentMethod.brand} **** {paymentMethod.last4}</Text>
        <Text style={styles.expiry}>Expires {paymentMethod.expiry}</Text>
      </View>
      <TouchableOpacity onPress={() => dispatch(deletePaymentMethod(paymentMethod.id))}>
        <Trash2 size={20} color="#FF6B6B" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  icon: {
    marginRight: 16,
  },
  cardDetails: {
    flex: 1,
  },
  brand: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginBottom: 4,
  },
  expiry: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
});
