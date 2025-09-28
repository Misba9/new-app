import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateDeliveryConfig } from '../../store/slices/configSlice';
import { RootState } from '../../store/store';

export default function DeliverySettingsScreen() {
  const dispatch = useDispatch();
  const config = useSelector((state: RootState) => state.config.deliveryConfig);

  const [baseFee, setBaseFee] = useState(String(config.baseFee));
  const [freeThreshold, setFreeThreshold] = useState(String(config.freeDeliveryThreshold));

  const handleSave = () => {
    dispatch(updateDeliveryConfig({
      baseFee: parseFloat(baseFee) || 0,
      freeDeliveryThreshold: parseFloat(freeThreshold) || 0,
    }));
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delivery Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.formContainer}>
        <Text style={styles.label}>Base Delivery Fee (₹)</Text>
        <TextInput style={styles.input} value={baseFee} onChangeText={setBaseFee} keyboardType="numeric" />

        <Text style={styles.label}>Free Delivery Threshold (₹)</Text>
        <Text style={styles.subLabel}>Orders above this amount get free delivery.</Text>
        <TextInput style={styles.input} value={freeThreshold} onChangeText={setFreeThreshold} keyboardType="numeric" />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Settings</Text>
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
  subLabel: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#666', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#E8E8E8', borderRadius: 8, padding: 16, fontSize: 16, fontFamily: 'Inter_400Regular', color: '#333', marginBottom: 20 },
  saveButton: { backgroundColor: '#8B5CF6', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  saveButtonText: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#fff' },
});
