import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, ShieldCheck, ShieldOff } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { User as UserType, toggleUserStatus } from '../../store/slices/userSlice';

export default function AdminUsers() {
  const { users } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const renderUserItem = ({ item }: { item: UserType }) => (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userEmail}>{item.email}</Text>
        <View style={[styles.roleBadge, { backgroundColor: item.role === 'customer' ? '#E0F2FE' : '#FEF3C7' }]}>
          <Text style={[styles.roleText, { color: item.role === 'customer' ? '#0284C7' : '#D97706' }]}>{item.role}</Text>
        </View>
      </View>
      <View style={styles.userActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => dispatch(toggleUserStatus(item.id))}
        >
          {item.status === 'active' ? (
            <ShieldOff size={22} color="#EF4444" />
          ) : (
            <ShieldCheck size={22} color="#10B981" />
          )}
        </TouchableOpacity>
        <Text style={[styles.statusText, { color: item.status === 'active' ? '#10B981' : '#EF4444' }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>User Management</Text>
      </View>
      <FlatList
        data={users.filter(u => u.role !== 'admin')}
        renderItem={renderUserItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.usersList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#333' },
  usersList: { padding: 20 },
  userCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  userEmail: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#666', marginVertical: 4 },
  roleBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginTop: 4 },
  roleText: { fontSize: 12, fontFamily: 'Inter_500Medium', textTransform: 'capitalize' },
  userActions: { alignItems: 'center', gap: 8 },
  actionButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F8F9FA', alignItems: 'center', justifyContent: 'center' },
  statusText: { fontSize: 12, fontFamily: 'Inter_600SemiBold', textTransform: 'capitalize' },
});
