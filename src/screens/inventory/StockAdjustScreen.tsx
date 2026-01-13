import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card, SearchBar } from '../../components/common';

const adjustReasons = [
  { id: 'inbound', label: '입고', icon: 'package-down', type: 'increase' },
  { id: 'sale', label: '판매', icon: 'cart-outline', type: 'decrease' },
  { id: 'damage', label: '파손/폐기', icon: 'delete-outline', type: 'decrease' },
  { id: 'return', label: '반품', icon: 'keyboard-return', type: 'increase' },
  { id: 'count', label: '실사 조정', icon: 'counter', type: 'adjust' },
];

export default function StockAdjustScreen() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState('');
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Step 1: 상품 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. 상품 선택</Text>
        <TouchableOpacity style={styles.selectButton}>
          <MaterialCommunityIcons name="barcode-scan" size={24} color={colors.textSecondary} />
          <Text style={styles.selectButtonText}>상품 검색 또는 스캔</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
        </TouchableOpacity>
      </View>

      {/* Step 2: 조정 사유 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. 조정 사유</Text>
        <View style={styles.reasonGrid}>
          {adjustReasons.map((reason) => (
            <TouchableOpacity
              key={reason.id}
              style={[
                styles.reasonCard,
                selectedReason === reason.id && styles.reasonCardSelected,
              ]}
              onPress={() => setSelectedReason(reason.id)}
            >
              <MaterialCommunityIcons
                name={reason.icon as any}
                size={24}
                color={selectedReason === reason.id ? colors.primary : colors.textSecondary}
              />
              <Text style={[
                styles.reasonLabel,
                selectedReason === reason.id && styles.reasonLabelSelected,
              ]}>
                {reason.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Step 3: 수량 입력 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. 조정 수량</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity style={styles.quantityButton}>
            <MaterialCommunityIcons name="minus" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
          <TextInput
            style={styles.quantityInput}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
            placeholder="0"
            placeholderTextColor={colors.textTertiary}
          />
          <TouchableOpacity style={styles.quantityButton}>
            <MaterialCommunityIcons name="plus" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Step 4: 메모 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. 메모 (선택)</Text>
        <TextInput
          style={styles.notesInput}
          value={notes}
          onChangeText={setNotes}
          placeholder="조정 사유를 입력하세요"
          placeholderTextColor={colors.textTertiary}
          multiline
          numberOfLines={3}
        />
      </View>

      {/* Submit */}
      <View style={styles.submitContainer}>
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitText}>재고 조정 적용</Text>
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
  sectionTitle: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    marginBottom: spacing.md,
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
  reasonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  reasonCard: {
    width: '31%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  reasonCardSelected: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}08`,
  },
  reasonLabel: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  reasonLabelSelected: {
    color: colors.primary,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityInput: {
    ...typography.h1,
    color: colors.textPrimary,
    textAlign: 'center',
    minWidth: 100,
    marginHorizontal: spacing.lg,
  },
  notesInput: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    textAlignVertical: 'top',
    minHeight: 100,
    borderWidth: 1,
    borderColor: colors.border,
  },
  submitContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  submitText: {
    ...typography.labelLarge,
    color: colors.textInverse,
  },
});
