import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Navigation, Clock } from 'lucide-react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

export default function DeliveryMap() {
  const origin = { latitude: 12.9345, longitude: 77.626 }; // Koramangala
  const destination = { latitude: 12.9716, longitude: 77.5946 }; // Bangalore City

  const BottomSheetContent = () => (
    <View style={styles.bottomSheet}>
      <View style={styles.currentDelivery}>
        <View style={styles.deliveryHeader}>
          <Text style={styles.deliveryTitle}>Current Delivery</Text>
          <View style={styles.timeContainer}>
            <Clock size={16} color="#FF6B35" />
            <Text style={styles.timeText}>15 min left</Text>
          </View>
        </View>
        
        <Text style={styles.customerName}>John Doe</Text>
        <Text style={styles.address}>123 Main Street, Downtown</Text>
        
        <TouchableOpacity style={styles.navigateButton}>
          <Navigation size={20} color="#fff" />
          <Text style={styles.navigateButtonText}>Start Navigation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.webMapPlaceholder}>
          <Text style={styles.webMapText}>Map view is not available on web.</Text>
          <Text style={styles.webMapSubText}>Please use Expo Go to see this feature.</Text>
        </View>
        <BottomSheetContent />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 12.95,
          longitude: 77.61,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      >
        <Marker coordinate={origin} title="Pickup" pinColor="green" />
        <Marker coordinate={destination} title="Destination" />
        <Polyline
          coordinates={[origin, destination]}
          strokeColor="#FF6B35"
          strokeWidth={4}
        />
      </MapView>
      <BottomSheetContent />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    flex: 1,
  },
  webMapPlaceholder: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  webMapText: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#666',
  },
  webMapSubText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    marginTop: 8,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  currentDelivery: {
    backgroundColor: '#fff',
  },
  deliveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  deliveryTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#FF6B35',
  },
  customerName: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: '#333',
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginBottom: 20,
  },
  navigateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  navigateButtonText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
});
