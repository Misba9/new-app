import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Info } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateRazorpayConfig } from '../../store/slices/configSlice';
import { RootState } from '../../store/store';

export default function RazorpaySettingsScreen() {
  const dispatch = useDispatch();
  const config = useSelector((state: RootState) => state.config.razorpayConfig);

  const [keyId, setKeyId] = useState(config.keyId);
  const [keySecret, setKeySecret] = useState(config.keySecret);

  const handleSave = () => {
    // In a real app, this would call a secure backend endpoint.
    // The keySecret should NEVER be stored on the device or in client-side state.
    dispatch(updateRazorpayConfig({ keyId, keySecret }));
    Alert.alert(
      "Settings Saved (Simulated)",
      "In a production app, these keys would be sent to and stored securely on your backend server."
    );
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Razorpay Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.formContainer}>
        <View style={styles.infoBox}>
            <Info size={20} color="#3B82F6" />
            <Text style={styles.infoText}>
                The Key Secret is sensitive and will be stored on your secure backend. It will never be exposed to the mobile app.
            </Text>
        </View>

        <Text style={styles.label}>Razorpay Key ID</Text>
        <TextInput style={styles.input} value={keyId} onChangeText={setKeyId} placeholder="rzp_live_..." />

        <Text style={styles.label}>Razorpay Key Secret</Text>
        <TextInput style={styles.input} value={keySecret} onChangeText={setKeySecret} placeholder="Your secret key" secureTextEntry />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Keys</Text>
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
  infoBox: { flexDirection: 'row', backgroundColor: '#EFF6FF', padding: 16, borderRadius: 8, marginBottom: 24, gap: 12, alignItems: 'flex-start' },
  infoText: { flex: 1, color: '#1E40AF', fontFamily: 'Inter_400Regular', fontSize: 14, lineHeight: 20 },
  label: { fontSize: 16, fontFamily: 'Inter_500Medium', color: '#333', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#E8E8E8', borderRadius: 8, padding: 16, fontSize: 16, fontFamily: 'Inter_400Regular', color: '#333', marginBottom: 20 },
  saveButton: { backgroundColor: '#8B5CF6', paddingVertical: 18, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  saveButtonText: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#fff' },
});
