import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Edit, Trash2, Layers } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { Product } from '../../store/slices/cartSlice';
import { deleteProduct } from '../../store/slices/productSlice';
import { router } from 'expo-router';

export default function AdminProducts() {
  const { products } = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();

  const renderProductItem = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>₹{item.price.toFixed(2)}</Text>
          <View style={[styles.stockBadge, { backgroundColor: item.inStock ? '#10B981' : '#EF4444' }]}>
            <Text style={styles.stockText}>{item.inStock ? 'In Stock' : 'Out of Stock'}</Text>
          </View>
        </View>
      </View>
      <View style={styles.productActions}>
        <TouchableOpacity style={styles.actionButton} onPress={() => router.push({ pathname: '/admin/add-edit-product', params: { id: item.id } })}>
          <Edit size={18} color="#8B5CF6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => dispatch(deleteProduct(item.id))}>
          <Trash2 size={18} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Products</Text>
        <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton} onPress={() => router.push('/admin/categories')}>
                <Layers size={22} color="#8B5CF6" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.addButton} onPress={() => router.push('/admin/add-edit-product')}>
                <Plus size={24} color="#fff" />
            </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productsList}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#E8E8E8', backgroundColor: '#fff' },
  headerTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#333' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  headerButton: { padding: 8 },
  addButton: { backgroundColor: '#8B5CF6', width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  productsList: { padding: 20 },
  productCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  productImage: { width: 60, height: 60, borderRadius: 8 },
  productInfo: { flex: 1, marginLeft: 12, marginRight: 8 },
  productName: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  productCategory: { fontSize: 12, fontFamily: 'Inter_400Regular', color: '#666', textTransform: 'capitalize', marginVertical: 4 },
  productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  productPrice: { fontSize: 14, fontFamily: 'Inter_700Bold', color: '#27AE60' },
  stockBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  stockText: { fontSize: 10, fontFamily: 'Inter_500Medium', color: '#fff' },
  productActions: { flexDirection: 'column', gap: 12 },
  actionButton: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F8F9FA', alignItems: 'center', justifyContent: 'center' },
});
