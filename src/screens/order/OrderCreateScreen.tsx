import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows, channelConfig } from '../../theme';
import { Card, ChannelBadge } from '../../components/common';

const channels = Object.entries(channelConfig);

export default function OrderCreateScreen() {
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
  const [orderItems, setOrderItems] = useState<any[]>([]);

  const handleChannelSelect = (channel: string) => {
    setSelectedChannel(channel);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Step 1: 발주처 선택 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>1</Text>
          </View>
          <Text style={styles.sectionTitle}>발주처 선택</Text>
        </View>
        <TouchableOpacity style={styles.selectButton}>
          <MaterialCommunityIcons name="store-outline" size={24} color={colors.textSecondary} />
          <Text style={styles.selectButtonText}>발주처를 선택하세요</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      {/* Step 2: 발주 방법 선택 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>2</Text>
          </View>
          <Text style={styles.sectionTitle}>발주 방법</Text>
        </View>
        <View style={styles.channelGrid}>
          {channels.map(([key, config]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.channelCard,
                selectedChannel === key && styles.channelCardSelected,
              ]}
              onPress={() => handleChannelSelect(key)}
            >
              <View style={[styles.channelIcon, { backgroundColor: config.bgColor }]}>
                <MaterialCommunityIcons
                  name={config.icon as any}
                  size={24}
                  color={config.color}
                />
              </View>
              <Text style={[
                styles.channelLabel,
                selectedChannel === key && styles.channelLabelSelected,
              ]}>
                {config.label}
              </Text>
              {selectedChannel === key && (
                <View style={styles.checkMark}>
                  <MaterialCommunityIcons name="check" size={16} color={colors.textInverse} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Step 3: 상품 추가 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>3</Text>
          </View>
          <Text style={styles.sectionTitle}>발주 상품</Text>
        </View>

        {orderItems.length === 0 ? (
          <Card style={styles.emptyCard} variant="outlined">
            <MaterialCommunityIcons
              name="package-variant-plus"
              size={48}
              color={colors.textTertiary}
            />
            <Text style={styles.emptyText}>발주할 상품을 추가하세요</Text>
            <TouchableOpacity style={styles.addItemButton}>
              <MaterialCommunityIcons name="plus" size={20} color={colors.primary} />
              <Text style={styles.addItemText}>상품 추가</Text>
            </TouchableOpacity>
          </Card>
        ) : (
          <View>
            {/* Order items list will go here */}
          </View>
        )}
      </View>

      {/* Step 4: 배송 정보 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.stepBadge}>
            <Text style={styles.stepNumber}>4</Text>
          </View>
          <Text style={styles.sectionTitle}>배송 정보</Text>
        </View>
        <View style={styles.deliveryOptions}>
          <TouchableOpacity style={[styles.deliveryOption, styles.deliveryOptionSelected]}>
            <MaterialCommunityIcons name="store" size={24} color={colors.primary} />
            <Text style={styles.deliveryOptionLabel}>매장 배송</Text>
            <Text style={styles.deliveryOptionDesc}>픽업용 (본사 배송)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deliveryOption}>
            <MaterialCommunityIcons name="truck-delivery" size={24} color={colors.textSecondary} />
            <Text style={styles.deliveryOptionLabel}>고객 직배송</Text>
            <Text style={styles.deliveryOptionDesc}>발주처 → 고객</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Submit Button */}
      <View style={styles.submitContainer}>
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitText}>발주서 미리보기</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color={colors.textInverse} />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    padding: spacing.lg,
    paddingBottom: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  stepNumber: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  selectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  selectButtonText: {
    flex: 1,
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginLeft: spacing.md,
  },
  channelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  channelCard: {
    width: '48%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.sm,
  },
  channelCardSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}08`,
  },
  channelIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  channelLabel: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  channelLabelSelected: {
    color: colors.primary,
  },
  checkMark: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  addItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  addItemText: {
    ...typography.labelMedium,
    color: colors.primary,
    marginLeft: spacing.xs,
  },
  deliveryOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  deliveryOption: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...shadows.sm,
  },
  deliveryOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}08`,
  },
  deliveryOptionLabel: {
    ...typography.labelMedium,
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  deliveryOptionDesc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  submitContainer: {
    padding: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  submitText: {
    ...typography.labelLarge,
    color: colors.textInverse,
    marginRight: spacing.sm,
  },
});
