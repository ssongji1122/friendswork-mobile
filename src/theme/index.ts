// FriendsWork Design System
// Modern, clean design with excellent usability

export const colors = {
  // Primary Colors
  primary: '#3B82F6',      // Blue 500 - 메인 액션
  primaryLight: '#DBEAFE', // Blue 100
  primaryDark: '#2563EB',  // Blue 600

  // Secondary Colors
  secondary: '#8B5CF6',    // Violet 500 - 보조 액션
  secondaryLight: '#A78BFA',

  // Semantic Colors
  success: '#10B981',      // Emerald 500 - 완료/성공
  successLight: '#D1FAE5', // Emerald 100
  warning: '#F59E0B',      // Amber 500 - 대기/주의
  warningLight: '#FEF3C7', // Amber 100
  danger: '#EF4444',       // Red 500 - 에러/긴급
  info: '#06B6D4',         // Cyan 500 - 정보

  // Neutral Colors - Gray Scale
  white: '#FFFFFF',
  gray50: '#F8FAFC',       // Slate 50
  gray100: '#F1F5F9',      // Slate 100
  gray200: '#E2E8F0',      // Slate 200
  gray300: '#CBD5E1',      // Slate 300
  gray400: '#94A3B8',      // Slate 400
  gray500: '#64748B',      // Slate 500
  gray600: '#475569',      // Slate 600
  gray700: '#334155',      // Slate 700
  gray800: '#1E293B',      // Slate 800
  gray900: '#0F172A',      // Slate 900

  // Neutral Colors (Legacy)
  background: '#F8FAFC',   // Slate 50
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9', // Slate 100

  // Text Colors
  textPrimary: '#1E293B',   // Slate 800
  textSecondary: '#64748B', // Slate 500
  textTertiary: '#94A3B8',  // Slate 400
  textInverse: '#FFFFFF',

  // Border Colors
  border: '#E2E8F0',       // Slate 200
  borderLight: '#F1F5F9',  // Slate 100

  // Channel Colors (발주 채널별)
  channelEmail: '#3B82F6',    // Blue
  channelKakao: '#FEE500',    // Kakao Yellow
  channelEcount: '#10B981',   // Green
  channelWebsite: '#8B5CF6',  // Purple
  channelManual: '#64748B',   // Gray
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const typography = {
  // Headings
  h1: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },

  // Body
  bodyLarge: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodySmall: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },

  // Labels
  labelLarge: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
  labelMedium: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
  },
  labelSmall: {
    fontSize: 10,
    fontWeight: '600' as const,
    lineHeight: 14,
  },

  // Size shortcuts for quick access
  sizes: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 20,
    xxxl: 24,
  },
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
};

// Tab Icon Names (MaterialCommunityIcons)
export const tabIcons = {
  order: {
    active: 'truck-delivery',
    inactive: 'truck-delivery-outline',
  },
  inbound: {
    active: 'package-variant',
    inactive: 'package-variant-closed',
  },
  inventory: {
    active: 'chart-box',
    inactive: 'chart-box-outline',
  },
  product: {
    active: 'tag-multiple',
    inactive: 'tag-multiple-outline',
  },
};

// Channel Config
export const channelConfig = {
  email: {
    label: '이메일',
    color: colors.channelEmail,
    icon: 'email-outline',
    bgColor: '#EFF6FF',
  },
  kakao: {
    label: '카카오톡',
    color: '#3C1E1E',
    bgColor: colors.channelKakao,
    icon: 'chat',
  },
  ecount: {
    label: '이카운트',
    color: colors.channelEcount,
    bgColor: '#ECFDF5',
    icon: 'database-outline',
  },
  website: {
    label: '웹사이트',
    color: colors.channelWebsite,
    bgColor: '#F5F3FF',
    icon: 'web',
  },
  manual: {
    label: '수동',
    color: colors.channelManual,
    bgColor: '#F8FAFC',
    icon: 'pencil-outline',
  },
};

// Status Config
export const statusConfig = {
  pending: {
    label: '대기',
    color: colors.warning,
    bgColor: '#FFFBEB',
    icon: 'clock-outline',
  },
  processing: {
    label: '진행중',
    color: colors.primary,
    bgColor: '#EFF6FF',
    icon: 'progress-clock',
  },
  completed: {
    label: '완료',
    color: colors.success,
    bgColor: '#ECFDF5',
    icon: 'check-circle-outline',
  },
  failed: {
    label: '실패',
    color: colors.danger,
    bgColor: '#FEF2F2',
    icon: 'alert-circle-outline',
  },
};

export default {
  colors,
  spacing,
  borderRadius,
  typography,
  shadows,
  tabIcons,
  channelConfig,
  statusConfig,
};
