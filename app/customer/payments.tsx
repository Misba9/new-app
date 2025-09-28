import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, CreditCard } from 'lucide-react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { router } from 'expo-router';
import { PaymentCard } from '../../components/PaymentCard';

export default function PaymentsScreen() {
  const { user } = useSelector((state: RootState) => state.user);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <TouchableOpacity onPress={() => router.push('/customer/add-payment')}>
          <Plus size={24} color="#27AE60" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={user?.paymentMethods || []}
        renderItem={({ item }) => <PaymentCard paymentMethod={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <CreditCard size={64} color="#ccc" />
            <Text style={styles.emptyText}>No payment methods</Text>
            <Text style={styles.emptySubtext}>Add a new card to get started</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  listContainer: {
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#666',
    marginTop: 24,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    marginTop: 8,
  },
});
