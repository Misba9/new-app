import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  primary: '#27AE60', // Green
  primaryLight: '#F0F9F4',

  secondary: '#FF6B35', // Orange (for Delivery)
  secondaryLight: '#FFF5F2',

  admin: '#8B5CF6', // Purple (for Admin)
  adminLight: '#F8F9FF',

  // General
  white: '#FFFFFF',
  black: '#333333',
  gray: '#666666',
  lightGray: '#888888',
  lightGray2: '#E8E8E8',
  lightGray3: '#F5F5F5',
  
  // Status & Alerts
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

export const SIZES = {
  // global sizes
  base: 8,
  font: 14,
  radius: 12,
  padding: 20,

  // font sizes
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 18,
  body1: 16,
  body2: 14,
  body3: 12,

  // app dimensions
  width,
  height,
};

export const FONTS = {
  h1: { fontFamily: 'Inter_700Bold', fontSize: SIZES.h1, lineHeight: 38 },
  h2: { fontFamily: 'Inter_700Bold', fontSize: SIZES.h2, lineHeight: 30 },
  h3: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.h3, lineHeight: 26 },
  h4: { fontFamily: 'Inter_600SemiBold', fontSize: SIZES.h4, lineHeight: 24 },
  body1: { fontFamily: 'Inter_400Regular', fontSize: SIZES.body1, lineHeight: 22 },
  body2: { fontFamily: 'Inter_400Regular', fontSize: SIZES.body2, lineHeight: 20 },
  body3: { fontFamily: 'Inter_500Medium', fontSize: SIZES.body3, lineHeight: 18 },
  
  bold: 'Inter_700Bold',
  semiBold: 'Inter_600SemiBold',
  medium: 'Inter_500Medium',
  regular: 'Inter_400Regular',
};

const theme = { COLORS, SIZES, FONTS };

export default theme;
