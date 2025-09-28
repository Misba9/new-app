import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus, Trash2, Percent, Tag } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { Coupon, addCoupon, deleteCoupon } from '../../store/slices/configSlice';
import { router } from 'expo-router';
import { useState } from 'react';

export default function CouponsScreen() {
  const { coupons } = useSelector((state: RootState) => state.config);
  const dispatch = useDispatch();
  const [code, setCode] = useState('');
  const [value, setValue] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');

  const handleAddCoupon = () => {
    if (code && value) {
      dispatch(addCoupon({ id: Date.now().toString(), code: code.toUpperCase(), value: parseFloat(value), discountType: type }));
      setCode('');
      setValue('');
    } else {
      Alert.alert('Error', 'Please fill all fields');
    }
  };

  const renderCouponItem = ({ item }: { item: Coupon }) => (
    <View style={styles.couponCard}>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 12}}>
        <View style={styles.couponIcon}>
          {item.discountType === 'percentage' ? <Percent size={20} color="#8B5CF6" /> : <Tag size={20} color="#8B5CF6" />}
        </View>
        <View>
            <Text style={styles.couponCode}>{item.code}</Text>
            <Text style={styles.couponValue}>
                {item.discountType === 'percentage' ? `${item.value}% Off` : `₹${item.value} Off`}
            </Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => dispatch(deleteCoupon(item.id))}>
        <Trash2 size={20} color="#EF4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manage Coupons</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <View style={styles.formContainer}>
        <TextInput style={styles.input} placeholder="Coupon Code" value={code} onChangeText={setCode} autoCapitalize="characters" />
        <TextInput style={styles.input} placeholder="Value" value={value} onChangeText={setValue} keyboardType="numeric" />
        <View style={styles.typeSelector}>
            <TouchableOpacity onPress={() => setType('percentage')} style={[styles.typeButton, type === 'percentage' && styles.typeButtonActive]}>
                <Text style={[styles.typeButtonText, type === 'percentage' && styles.typeButtonTextActive]}>Percentage</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setType('fixed')} style={[styles.typeButton, type === 'fixed' && styles.typeButtonActive]}>
                <Text style={[styles.typeButtonText, type === 'fixed' && styles.typeButtonTextActive]}>Fixed Amount</Text>
            </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddCoupon}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addButtonText}>Add Coupon</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={coupons}
        renderItem={renderCouponItem}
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
  typeSelector: { flexDirection: 'row', marginBottom: 12, borderWidth: 1, borderColor: '#8B5CF6', borderRadius: 8 },
  typeButton: { flex: 1, padding: 12, alignItems: 'center' },
  typeButtonActive: { backgroundColor: '#8B5CF6' },
  typeButtonText: { color: '#8B5CF6', fontFamily: 'Inter_500Medium' },
  typeButtonTextActive: { color: '#fff' },
  addButton: { flexDirection: 'row', backgroundColor: '#8B5CF6', paddingVertical: 14, borderRadius: 8, alignItems: 'center', justifyContent: 'center', gap: 8 },
  addButtonText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#fff' },
  listContainer: { padding: 20 },
  couponCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 12, padding: 16, marginBottom: 12 },
  couponIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EDE9FE' },
  couponCode: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#333' },
  couponValue: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#666', marginTop: 2 },
});
