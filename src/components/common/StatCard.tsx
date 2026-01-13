import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, StyleProp } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, typography, shadows } from '../../theme';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: string;
  color?: string;
  bgColor?: string;
  onPress?: () => void;
  trend?: {
    value: number;
    isUp: boolean;
  };
  style?: StyleProp<ViewStyle>;
}

export default function StatCard({
  title,
  value,
  icon,
  color = colors.primary,
  bgColor,
  onPress,
  trend,
  style,
}: StatCardProps) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: bgColor || `${color}15` }]}>
        <MaterialCommunityIcons
          name={icon as any}
          size={24}
          color={color}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.valueRow}>
          <Text style={[styles.value, { color }]}>{value}</Text>
          {trend && (
            <View style={[styles.trend, { backgroundColor: trend.isUp ? '#ECFDF5' : '#FEF2F2' }]}>
              <MaterialCommunityIcons
                name={trend.isUp ? 'trending-up' : 'trending-down'}
                size={12}
                color={trend.isUp ? colors.success : colors.danger}
              />
              <Text style={[styles.trendText, { color: trend.isUp ? colors.success : colors.danger }]}>
                {trend.value}%
              </Text>
            </View>
          )}
        </View>
      </View>
    </Container>
  );
}

// 미니 스탯 카드 (인라인용)
interface MiniStatProps {
  label: string;
  value: number | string;
  color?: string;
  onPress?: () => void;
}

export function MiniStat({ label, value, color = colors.primary, onPress }: MiniStatProps) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container style={styles.miniContainer} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.miniLabel}>{label}</Text>
      <Text style={[styles.miniValue, { color }]}>{value}</Text>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    ...typography.h3,
  },
  trend: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 2,
  },
  // Mini stat styles
  miniContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  miniLabel: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  miniValue: {
    ...typography.h4,
  },
});
