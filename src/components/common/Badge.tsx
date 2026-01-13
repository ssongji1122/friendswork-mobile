import React from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, typography, channelConfig, statusConfig } from '../../theme';

type BadgeVariant = 'filled' | 'outlined' | 'soft';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  label: string;
  color?: string;
  bgColor?: string;
  icon?: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  style?: StyleProp<ViewStyle>;
}

export function Badge({
  label,
  color = colors.primary,
  bgColor,
  icon,
  variant = 'soft',
  size = 'md',
  style,
}: BadgeProps) {
  const backgroundColor =
    variant === 'filled' ? color :
    variant === 'soft' ? (bgColor || `${color}15`) :
    'transparent';

  const textColor = variant === 'filled' ? colors.textInverse : color;
  const borderColor = variant === 'outlined' ? color : 'transparent';

  const sizeStyles = {
    sm: { paddingH: spacing.sm, paddingV: spacing.xs, fontSize: 10, iconSize: 12 },
    md: { paddingH: spacing.md, paddingV: spacing.xs + 2, fontSize: 12, iconSize: 14 },
    lg: { paddingH: spacing.lg, paddingV: spacing.sm, fontSize: 14, iconSize: 16 },
  };

  const currentSize = sizeStyles[size];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          borderColor,
          borderWidth: variant === 'outlined' ? 1 : 0,
          paddingHorizontal: currentSize.paddingH,
          paddingVertical: currentSize.paddingV,
        },
        style,
      ]}
    >
      {icon && (
        <MaterialCommunityIcons
          name={icon as any}
          size={currentSize.iconSize}
          color={textColor}
          style={styles.icon}
        />
      )}
      <Text
        style={[
          styles.label,
          { color: textColor, fontSize: currentSize.fontSize },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

// 채널 뱃지 (발주 채널용)
interface ChannelBadgeProps {
  channel: keyof typeof channelConfig;
  size?: BadgeSize;
  style?: StyleProp<ViewStyle>;
}

export function ChannelBadge({ channel, size = 'md', style }: ChannelBadgeProps) {
  const config = channelConfig[channel];
  if (!config) return null;

  return (
    <Badge
      label={config.label}
      color={config.color}
      bgColor={config.bgColor}
      icon={config.icon}
      size={size}
      style={style}
    />
  );
}

// 상태 뱃지 (발주/입고 상태용)
interface StatusBadgeProps {
  status: keyof typeof statusConfig;
  size?: BadgeSize;
  style?: StyleProp<ViewStyle>;
}

export function StatusBadge({ status, size = 'md', style }: StatusBadgeProps) {
  const config = statusConfig[status];
  if (!config) return null;

  return (
    <Badge
      label={config.label}
      color={config.color}
      bgColor={config.bgColor}
      icon={config.icon}
      size={size}
      style={style}
    />
  );
}

// 숫자 뱃지 (카운트 표시용)
interface CountBadgeProps {
  count: number;
  color?: string;
  maxCount?: number;
  style?: StyleProp<ViewStyle>;
}

export function CountBadge({ count, color = colors.danger, maxCount = 99, style }: CountBadgeProps) {
  const displayCount = count > maxCount ? `${maxCount}+` : count.toString();

  return (
    <View style={[styles.countBadge, { backgroundColor: color }, style]}>
      <Text style={styles.countText}>{displayCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    fontWeight: '600',
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  countText: {
    color: colors.textInverse,
    fontSize: 11,
    fontWeight: '700',
  },
});
