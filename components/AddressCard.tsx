import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MapPin, Trash2, CheckCircle } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { Address, setDefaultAddress, deleteAddress } from '../store/slices/userSlice';

interface AddressCardProps {
  address: Address;
  isSelectable?: boolean;
}

export function AddressCard({ address, isSelectable = false }: AddressCardProps) {
  const dispatch = useDispatch();

  return (
    <View style={[styles.container, address.isDefault && styles.defaultContainer]}>
      <View style={styles.content}>
        <MapPin size={24} color={address.isDefault ? '#27AE60' : '#666'} style={styles.icon} />
        <View style={styles.addressDetails}>
          <Text style={styles.colony}>{address.colony}, {address.city}</Text>
          <Text style={styles.fullAddress}>{address.fullAddress}</Text>
        </View>
      </View>
      {!isSelectable && (
        <View style={styles.actions}>
          {!address.isDefault && (
            <TouchableOpacity style={styles.actionButton} onPress={() => dispatch(setDefaultAddress(address.id))}>
              <CheckCircle size={20} color="#27AE60" />
              <Text style={styles.actionText}>Set as Default</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.actionButton} onPress={() => dispatch(deleteAddress(address.id))}>
            <Trash2 size={20} color="#FF6B6B" />
            <Text style={[styles.actionText, { color: '#FF6B6B' }]}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
      {address.isDefault && (
        <View style={styles.defaultBadge}>
          <CheckCircle size={14} color="#fff" />
          <Text style={styles.defaultBadgeText}>Default</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  defaultContainer: {
    borderColor: '#27AE60',
    backgroundColor: '#F0F9F4',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  icon: {
    marginRight: 12,
    marginTop: 2,
  },
  addressDetails: {
    flex: 1,
  },
  colony: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginBottom: 4,
  },
  fullAddress: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 20,
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#27AE60',
  },
  defaultBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#27AE60',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  defaultBadgeText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: '#fff',
  },
});
