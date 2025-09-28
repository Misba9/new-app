import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '../hooks/useFrameworkReady';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { usePushNotifications } from '../hooks/usePushNotifications';

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  usePushNotifications(); // Set up push notifications

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="customer" />
      <Stack.Screen name="delivery" />
      <Stack.Screen name="admin" />
      <Stack.Screen name="+not-found" />
      <Stack.Screen name="customer/addresses" options={{ presentation: 'modal' }} />
      <Stack.Screen name="customer/add-address" options={{ presentation: 'modal' }} />
      <Stack.Screen name="customer/payments" options={{ presentation: 'modal' }} />
      <Stack.Screen name="customer/add-payment" options={{ presentation: 'modal' }} />
      <Stack.Screen name="customer/checkout" />
      <Stack.Screen name="customer/orders" options={{ presentation: 'modal' }} />
      <Stack.Screen name="customer/order-detail/[id]" options={{ presentation: 'modal' }} />
      <Stack.Screen name="admin/add-edit-product" options={{ presentation: 'modal' }} />
      <Stack.Screen name="admin/categories" options={{ presentation: 'modal' }} />
      <Stack.Screen name="admin/coupons" options={{ presentation: 'modal' }} />
      <Stack.Screen name="admin/delivery-settings" options={{ presentation: 'modal' }} />
      <Stack.Screen name="admin/razorpay-settings" options={{ presentation: 'modal' }} />
    </Stack>
  );
}


export default function RootLayout() {
  useFrameworkReady();
  
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Provider store={store}>
      <RootLayoutNav />
      <StatusBar style="auto" />
    </Provider>
  );
}
