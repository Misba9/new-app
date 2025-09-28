import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../store/store';
import { ArrowLeft, Star, Plus } from 'lucide-react-native';
import { useState } from 'react';
import { addToCart } from '../../../store/slices/cartSlice';

type Tab = 'description' | 'nutrition' | 'reviews';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const dispatch = useDispatch();
  const { products } = useSelector((state: RootState) => state.products);
  const product = products.find(p => p.id === id);

  const [selectedWeight, setSelectedWeight] = useState<string | undefined>(product?.weights ? product.weights[0] : product?.unit);
  const [activeTab, setActiveTab] = useState<Tab>('description');

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ArrowLeft size={24} color="#333" />
          </TouchableOpacity>
        </View>
        <View style={styles.centered}>
          <Text>Product not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ product, weight: selectedWeight }));
    router.push('/customer/cart');
  };
  
  const price = product.discountPrice ?? product.price;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Product Details</Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: product.image }} style={styles.image} />
        
        <View style={styles.content}>
          <Text style={styles.productName}>{product.name}</Text>
          
          {product.rating && (
            <View style={styles.ratingContainer}>
              <Star size={16} color="#FFC107" fill="#FFC107" />
              <Text style={styles.ratingText}>{product.rating.toFixed(1)} ({product.reviews?.length || 0} reviews)</Text>
            </View>
          )}

          {product.weights && product.weights.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Weight</Text>
              <View style={styles.weightSelector}>
                {product.weights.map(weight => (
                  <TouchableOpacity 
                    key={weight}
                    style={[styles.weightChip, selectedWeight === weight && styles.weightChipActive]}
                    onPress={() => setSelectedWeight(weight)}
                  >
                    <Text style={[styles.weightChipText, selectedWeight === weight && styles.weightChipTextActive]}>{weight}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.tabContainer}>
            <TouchableOpacity onPress={() => setActiveTab('description')} style={[styles.tab, activeTab === 'description' && styles.tabActive]}>
              <Text style={[styles.tabText, activeTab === 'description' && styles.tabTextActive]}>Description</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab('nutrition')} style={[styles.tab, activeTab === 'nutrition' && styles.tabActive]}>
              <Text style={[styles.tabText, activeTab === 'nutrition' && styles.tabTextActive]}>Nutrition</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab('reviews')} style={[styles.tab, activeTab === 'reviews' && styles.tabActive]}>
              <Text style={[styles.tabText, activeTab === 'reviews' && styles.tabTextActive]}>Reviews</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tabContent}>
            {activeTab === 'description' && <Text style={styles.descriptionText}>{product.description || 'No description available.'}</Text>}
            {activeTab === 'nutrition' && (
              <View>
                {(product.nutritionalInfo && product.nutritionalInfo.length > 0) ? product.nutritionalInfo.map(info => (
                  <View key={info.name} style={styles.nutritionRow}>
                    <Text style={styles.nutritionName}>{info.name}</Text>
                    <Text style={styles.nutritionValue}>{info.value}</Text>
                  </View>
                )) : <Text style={styles.descriptionText}>No nutritional information available.</Text>}
              </View>
            )}
            {activeTab === 'reviews' && (
              <View>
                {(product.reviews && product.reviews.length > 0) ? product.reviews.map(review => (
                  <View key={review.id} style={styles.reviewItem}>
                    <View style={styles.reviewHeader}>
                      <Text style={styles.reviewAuthor}>{review.author}</Text>
                      <View style={styles.ratingContainer}>
                        <Star size={14} color="#FFC107" fill="#FFC107" />
                        <Text style={styles.reviewRating}>{review.rating}</Text>
                      </View>
                    </View>
                    <Text style={styles.reviewText}>{review.text}</Text>
                  </View>
                )) : <Text style={styles.descriptionText}>No reviews yet.</Text>}
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>Total Price</Text>
          <Text style={styles.footerPrice}>₹{price.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
          <Plus size={20} color="#fff" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#E8E8E8' },
  headerTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold', color: '#333' },
  image: { width: '100%', height: 300 },
  content: { padding: 20 },
  productName: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#333', marginBottom: 8 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  ratingText: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#666' },
  section: { marginVertical: 12 },
  sectionTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: '#333', marginBottom: 12 },
  weightSelector: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  weightChip: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: '#F5F5F5', borderRadius: 20, borderWidth: 1, borderColor: '#E8E8E8' },
  weightChipActive: { backgroundColor: '#F0F9F4', borderColor: '#27AE60' },
  weightChipText: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#666' },
  weightChipTextActive: { color: '#27AE60', fontFamily: 'Inter_600SemiBold' },
  tabContainer: { flexDirection: 'row', backgroundColor: '#F5F5F5', borderRadius: 12, padding: 4, marginVertical: 20 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  tabActive: { backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2, elevation: 2 },
  tabText: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#666' },
  tabTextActive: { color: '#27AE60', fontFamily: 'Inter_600SemiBold' },
  tabContent: { minHeight: 100 },
  descriptionText: { fontSize: 16, fontFamily: 'Inter_400Regular', color: '#666', lineHeight: 24 },
  nutritionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  nutritionName: { fontSize: 14, color: '#666' },
  nutritionValue: { fontSize: 14, color: '#333', fontFamily: 'Inter_600SemiBold' },
  reviewItem: { marginBottom: 16 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  reviewAuthor: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#333' },
  reviewRating: { fontSize: 14, fontFamily: 'Inter_500Medium', color: '#666' },
  reviewText: { fontSize: 14, color: '#666', lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderTopWidth: 1, borderTopColor: '#E8E8E8' },
  footerLabel: { fontSize: 14, fontFamily: 'Inter_400Regular', color: '#888' },
  footerPrice: { fontSize: 24, fontFamily: 'Inter_700Bold', color: '#27AE60' },
  addToCartButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#27AE60', paddingHorizontal: 24, paddingVertical: 16, borderRadius: 12, gap: 8 },
  addToCartText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#fff' },
});
