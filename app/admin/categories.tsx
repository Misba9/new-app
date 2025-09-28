import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Edit, Trash2 } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { Category, addCategory, updateCategory, deleteCategory } from '../../store/slices/productSlice';
import { router } from 'expo-router';
import { useState } from 'react';

export default function CategoriesScreen() {
  const { categories } = useSelector((state: RootState) => state.products);
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('');
  const [color, setColor] = useState('#4ECDC4');

  const handleAddCategory = () => {
    if (name && icon && color) {
      dispatch(addCategory({ id: Date.now().toString(), name, icon, color }));
      setName('');
      setIcon('');
    } else {
      Alert.alert('Error', 'Please fill all fields');
    }
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <View style={styles.categoryCard}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 12}}>
        <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
            <Text style={styles.iconText}>{item.icon}</Text>
        </View>
        <Text style={styles.categoryName}>{item.name}</Text>
      </View>
      <View style={styles.categoryActions}>
        <TouchableOpacity onPress={() => dispatch(deleteCategory(item.id))}>
          <Trash2 size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Categories</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <View style={styles.formContainer}>
        <TextInput style={styles.input} placeholder="Category Name" value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Emoji Icon (e.g., 🍎)" value={icon} onChangeText={setIcon} />
        <TextInput style={styles.input} placeholder="Color (e.g., #FF6B6B)" value={color} onChangeText={setColor} />
        <TouchableOpacity style={styles.addButton} onPress={handleAddCategory}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Category</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        renderItem={renderCategoryItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  formContainer: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  input: { borderWidth: 1, borderColor: '#E8E8E8', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 12 },
  addButton: { flexDirection: 'row', backgroundColor: '#8B5CF6', paddingVertical: 14, borderRadius: 8, alignItems: 'center', justifyContent: 'center', gap: 8 },
  addButtonText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#fff' },
  listContainer: { padding: 20 },
  categoryCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, marginBottom: 12 },
  categoryIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 20 },
  categoryName: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#333' },
  categoryActions: { flexDirection: 'row', gap: 16 },
});
