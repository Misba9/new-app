import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, CreditCard, Calendar, Lock } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPaymentMethod } from '../../store/slices/userSlice';

export default function AddPaymentScreen() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const dispatch = useDispatch();

  const handleSaveCard = () => {
    if (cardNumber.trim() && expiry.trim() && cvv.trim()) {
      // In a real app, you would tokenize the card with a payment provider
      // Here we just simulate it
      dispatch(addPaymentMethod({ 
        last4: cardNumber.slice(-4),
        brand: 'Visa', // Simulate brand detection
        expiry,
      }));
      Alert.alert('Success', 'Card added successfully (Simulated)');
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Card</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.formContainer}>
        <Text style={styles.label}>Card Number</Text>
        <View style={styles.inputContainer}>
          <CreditCard size={20} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="**** **** **** ****"
            keyboardType="number-pad"
            value={cardNumber}
            onChangeText={setCardNumber}
            maxLength={16}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.flex}>
            <Text style={styles.label}>Expiry Date</Text>
            <View style={styles.inputContainer}>
              <Calendar size={20} color="#888" />
              <TextInput
                style={styles.input}
                placeholder="MM/YY"
                value={expiry}
                onChangeText={setExpiry}
                maxLength={5}
              />
            </View>
          </View>
          <View style={styles.flex}>
            <Text style={styles.label}>CVV</Text>
            <View style={styles.inputContainer}>
              <Lock size={20} color="#888" />
              <TextInput
                style={styles.input}
                placeholder="***"
                keyboardType="number-pad"
                value={cvv}
                onChangeText={setCvv}
                maxLength={3}
                secureTextEntry
              />
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSaveCard}>
          <Text style={styles.saveButtonText}>Save Card</Text>
        </TouchableOpacity>
      </ScrollView>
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
  formContainer: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 20,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#333',
    height: 56,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  flex: {
    flex: 1,
  },
  saveButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
});
