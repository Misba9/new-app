import { Stack } from 'expo-router';

export default function CheckoutLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="select-address" options={{ presentation: 'modal' }} />
      <Stack.Screen name="select-payment" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
