import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Mail, Lock } from 'lucide-react-native';
import { router } from 'expo-router';
import { useDispatch } from 'react-redux';
import { login } from '../../store/slices/userSlice';
import { useState } from 'react';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('customer@example.com');
  const [password, setPassword] = useState('password');

  const handleLogin = () => {
    // In a real app, you'd validate credentials against a backend.
    // For now, we'll simulate a successful login.
    Alert.alert(
      "Login Role",
      "Which role would you like to log in as?",
      [
        { text: "Customer", onPress: () => performLogin('customer') },
        { text: "Delivery", onPress: () => performLogin('delivery') },
        { text: "Admin", onPress: () => performLogin('admin') },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const performLogin = (role: 'customer' | 'delivery' | 'admin') => {
    const mockUser = {
      id: 'mock-user-123',
      name: `${role.charAt(0).toUpperCase() + role.slice(1)} User`,
      email: email,
      phone: '9876543210',
      role: role,
    };
    dispatch(login(mockUser));
    router.replace(`/${role}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Please sign in to your account</Text>

        <View style={styles.inputContainer}>
          <Mail size={20} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Lock size={20} color="#888" />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/signup')}>
            <Text style={styles.signupText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#333',
    height: 56,
  },
  forgotPassword: {
    textAlign: 'right',
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#27AE60',
    marginBottom: 32,
  },
  loginButton: {
    backgroundColor: '#27AE60',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  loginButtonText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
  signupText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#27AE60',
  },
});
