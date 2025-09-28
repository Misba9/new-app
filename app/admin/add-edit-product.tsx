import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct } from '../../store/slices/productSlice';
import { Product } from '../../store/slices/cartSlice';
import { RootState } from '../../store/store';

export default function AddEditProductScreen() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const { products, categories } = useSelector((state: RootState) => state.products);
  const isEditing = !!id;
  
  const [product, setProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: '',
    unit: '',
    inStock: true,
    image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/300x300.png'
  });

  useEffect(() => {
    if (isEditing) {
      const existingProduct = products.find(p => p.id === id);
      if (existingProduct) {
        setProduct(existingProduct);
      }
    }
  }, [id, isEditing, products]);

  const handleSave = () => {
    if (isEditing) {
      dispatch(updateProduct(product as Product));
    } else {
      dispatch(addProduct({ ...product, id: Date.now().toString() } as Product));
    }
    router.back();
  };

  const setProductValue = (key: keyof Product, value: any) => {
    setProduct(prev => ({ ...prev, [key]: value }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditing ? 'Edit Product' : 'Add Product'}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.formContainer}>
        <Text style={styles.label}>Product Name</Text>
        <TextInput style={styles.input} value={product.name} onChangeText={v => setProductValue('name', v)} />

        <Text style={styles.label}>Price</Text>
        <TextInput style={styles.input} value={String(product.price)} onChangeText={v => setProductValue('price', parseFloat(v) || 0)} keyboardType="numeric" />
        
        <Text style={styles.label}>Unit (e.g., 1 kg, 500g)</Text>
        <TextInput style={styles.input} value={product.unit} onChangeText={v => setProductValue('unit', v)} />
        
        <Text style={styles.label}>Category</Text>
        {/* In a real app, this would be a Picker or custom dropdown */}
        <TextInput style={styles.input} value={product.category} onChangeText={v => setProductValue('category', v)} placeholder="e.g., fruits, vegetables" />

        <Text style={styles.label}>Image URL</Text>
        <TextInput style={styles.input} value={product.image} onChangeText={v => setProductValue('image', v)} />

        <View style={styles.switchContainer}>
          <Text style={styles.label}>In Stock</Text>
          <Switch value={product.inStock} onValueChange={v => setProductValue('inStock', v)} />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  formContainer: { padding: 20 },
  label: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#333', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#E8E8E8', borderRadius: 8, padding: 16, fontSize: 16, fontFamily: 'Inter_400Regular', color: '#333', marginBottom: 20 },
  switchContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  saveButton: { backgroundColor: '#8B5CF6', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  saveButtonText: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#fff' },
});
