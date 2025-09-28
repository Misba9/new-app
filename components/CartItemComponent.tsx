import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Minus, Plus, Trash2 } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart, CartItem } from '../store/slices/cartSlice';

interface CartItemComponentProps {
  item: CartItem;
  isReadOnly?: boolean;
}

export function CartItemComponent({ item, isReadOnly = false }: CartItemComponentProps) {
  const dispatch = useDispatch();
  const price = item.product.discountPrice ?? item.product.price;

  const handleIncrease = () => {
    dispatch(updateQuantity({ productId: item.product.id, weight: item.weight, quantity: item.quantity + 1 }));
  };

  const handleDecrease = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ productId: item.product.id, weight: item.weight, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeFromCart({ productId: item.product.id, weight: item.weight }));
    }
  };

  const handleRemove = () => {
    dispatch(removeFromCart({ productId: item.product.id, weight: item.weight }));
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: item.product.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
          {!isReadOnly && (
            <TouchableOpacity onPress={handleRemove} style={styles.removeButton}>
              <Trash2 size={20} color="#FF6B6B" />
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.unit}>{item.weight || item.product.unit}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>₹{(price * item.quantity).toFixed(2)}</Text>
          {isReadOnly ? (
            <Text style={styles.quantityReadOnly}>Qty: {item.quantity}</Text>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={styles.quantityButton} 
                onPress={handleDecrease}
              >
                <Minus size={16} color={'#333'} />
              </TouchableOpacity>
              <Text style={styles.quantity}>{item.quantity}</Text>
              <TouchableOpacity style={styles.quantityButton} onPress={handleIncrease}>
                <Plus size={16} color="#333" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    marginLeft: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginRight: 8,
  },
  removeButton: {
    padding: 4,
  },
  unit: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#888',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
    color: '#27AE60',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginHorizontal: 12,
  },
  quantityReadOnly: {
    fontSize: 16,
    fontFamily: 'Inter_500Medium',
    color: '#666',
  }
});
