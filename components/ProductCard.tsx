import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Plus, Star } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { addToCart, Product } from '../store/slices/cartSlice';
import { router } from 'expo-router';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ product, weight: product.weights ? product.weights[0] : product.unit }));
  };

  return (
    <TouchableOpacity style={styles.container} onPress={() => router.push(`/customer/product-detail/${product.id}`)}>
        <Image source={{ uri: product.image }} style={styles.image} />
        {product.discountPrice && (
            <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                    {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                </Text>
            </View>
        )}
        {product.rating && (
            <View style={styles.ratingBadge}>
                <Star size={12} color="#FFC107" fill="#FFC107" />
                <Text style={styles.ratingText}>{product.rating.toFixed(1)}</Text>
            </View>
        )}
        <View style={styles.content}>
            <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
            <Text style={styles.unit}>{product.unit}</Text>
            <View style={styles.footer}>
                <View>
                    {product.discountPrice ? (
                        <>
                            <Text style={styles.price}>₹{product.discountPrice.toFixed(2)}</Text>
                            <Text style={styles.strikethroughPrice}>₹{product.price.toFixed(2)}</Text>
                        </>
                    ) : (
                        <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
                    )}
                </View>
                <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                    <Plus size={18} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 4,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: 'Inter_700Bold',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginBottom: 4,
  },
  unit: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontFamily: 'Inter_700Bold',
    color: '#27AE60',
  },
  strikethroughPrice: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: '#27AE60',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
