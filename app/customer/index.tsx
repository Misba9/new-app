import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Bell, ChevronDown } from 'lucide-react-native';
import { CategoryCard } from '../../components/CategoryCard';
import { ProductCard } from '../../components/ProductCard';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { router } from 'expo-router';

export default function CustomerHome() {
  const { products, categories } = useSelector((state: RootState) => state.products);
  const featuredProducts = products.slice(0, 6);
  const { currentUser } = useSelector((state: RootState) => state.user);

  const defaultAddress = currentUser?.addresses.find(addr => addr.isDefault);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.locationContainer} onPress={() => router.push('/customer/addresses')}>
            <MapPin size={20} color="#27AE60" />
            <View>
              <Text style={styles.locationLabel}>Deliver to</Text>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 4}}>
                <Text style={styles.locationText}>
                  {defaultAddress ? `${defaultAddress.colony}, ${defaultAddress.city}` : 'Select Address'}
                </Text>
                <ChevronDown size={16} color="#333" />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>Good morning, {currentUser?.name.split(' ')[0]}!</Text>
          <Text style={styles.subGreeting}>What would you like to buy today?</Text>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
            renderItem={({ item }) => <CategoryCard category={item} />}
            keyExtractor={(item) => item.id}
          />
        </View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <TouchableOpacity onPress={() => router.push('/customer/search')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={featuredProducts}
            numColumns={2}
            scrollEnabled={false}
            contentContainerStyle={styles.productsGrid}
            renderItem={({ item }) => <ProductCard product={item} />}
            keyExtractor={(item) => item.id}
          />
        </View>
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
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: '#888',
    fontFamily: 'Inter_400Regular',
  },
  locationText: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  notificationButton: {
    padding: 8,
  },
  greetingContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#333',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#27AE60',
  },
  categoriesContainer: {
    paddingLeft: 20,
    gap: 16,
  },
  productsGrid: {
    paddingHorizontal: 20,
    gap: 16,
  },
});
