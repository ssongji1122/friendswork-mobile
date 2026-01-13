import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card } from '../../components/common';

const processOptions = [
  {
    id: 'camera',
    title: '카메라 촬영',
    description: '발주서나 상품을 촬영하여 입고',
    icon: 'camera',
    color: colors.primary,
  },
  {
    id: 'barcode',
    title: '바코드 스캔',
    description: '상품 바코드를 스캔하여 입고',
    icon: 'barcode-scan',
    color: colors.success,
  },
  {
    id: 'qr',
    title: 'QR코드 스캔',
    description: 'QR코드를 스캔하여 입고',
    icon: 'qrcode-scan',
    color: colors.secondary,
  },
  {
    id: 'manual',
    title: '수동 입력',
    description: '상품 정보를 직접 입력하여 입고',
    icon: 'keyboard-outline',
    color: colors.warning,
  },
];

export default function InboundProcessScreen() {
  const handleOptionPress = (optionId: string) => {
    console.log('Option pressed:', optionId);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>입고 방법을 선택하세요</Text>
        <Text style={styles.subtitle}>상품을 입고 처리할 방법을 선택합니다</Text>
      </View>

      <View style={styles.optionsGrid}>
        {processOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.optionCard}
            onPress={() => handleOptionPress(option.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.optionIcon, { backgroundColor: `${option.color}15` }]}>
              <MaterialCommunityIcons
                name={option.icon as any}
                size={32}
                color={option.color}
              />
            </View>
            <Text style={styles.optionTitle}>{option.title}</Text>
            <Text style={styles.optionDescription}>{option.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Stats */}
      <Card style={styles.quickStats} variant="outlined">
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>입고 대기</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>23</Text>
            <Text style={styles.statLabel}>오늘 입고</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>156</Text>
            <Text style={styles.statLabel}>이번 주</Text>
          </View>
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  optionCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  optionIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  optionTitle: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  optionDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  quickStats: {
    marginTop: 'auto',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    color: colors.primary,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
});
