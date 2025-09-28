import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Tag, Truck, Shield, LogOut, ArrowRight, CreditCard } from 'lucide-react-native';
import { router } from 'expo-router';

export default function AdminSettings() {
  const settingsGroups = [
    {
      title: 'Business Configuration',
      items: [
        { icon: Tag, title: 'Coupons', subtitle: 'Manage discount codes', onPress: () => router.push('/admin/coupons') },
        { icon: Truck, title: 'Delivery Settings', subtitle: 'Set fees and zones', onPress: () => router.push('/admin/delivery-settings') },
        { icon: CreditCard, title: 'Payment Gateway', subtitle: 'Configure Razorpay keys', onPress: () => router.push('/admin/razorpay-settings') },
      ]
    },
    {
      title: 'General',
      items: [
        { icon: Settings, title: 'App Settings', subtitle: 'General app configuration', onPress: () => {} },
        { icon: Shield, title: 'Security', subtitle: 'Security and privacy settings', onPress: () => {} },
      ]
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings</Text>
          <Text style={styles.headerSubtitle}>Manage your app settings</Text>
        </View>

        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            {group.items.map((item, itemIndex) => (
              <TouchableOpacity key={itemIndex} style={styles.settingItem} onPress={item.onPress}>
                <View style={styles.settingItemLeft}>
                  <View style={styles.settingIconContainer}>
                    <item.icon size={24} color="#8B5CF6" />
                  </View>
                  <View>
                    <Text style={styles.settingItemTitle}>{item.title}</Text>
                    <Text style={styles.settingItemSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
                <ArrowRight size={20} color="#ccc" />
              </TouchableOpacity>
            ))}
          </View>
        ))}

        <View style={styles.dangerZone}>
          <Text style={styles.groupTitle}>Danger Zone</Text>
          <TouchableOpacity style={styles.dangerItem}>
            <View style={styles.settingItemLeft}>
              <View style={[styles.settingIconContainer, { backgroundColor: '#FEF2F2' }]}>
                <LogOut size={24} color="#EF4444" />
              </View>
              <View>
                <Text style={[styles.settingItemTitle, { color: '#EF4444' }]}>Logout</Text>
                <Text style={styles.settingItemSubtitle}>Sign out of admin panel</Text>
              </View>
            </View>
            <ArrowRight size={20} color="#EF4444" />
          </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: '#666',
    marginTop: 4,
  },
  settingsGroup: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  groupTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  settingIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F8F9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingItemTitle: {
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    color: '#333',
    marginBottom: 2,
  },
  settingItemSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666',
  },
  dangerZone: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
  },
  dangerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
});
