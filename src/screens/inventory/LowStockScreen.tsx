import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card } from '../../components/common';

const mockLowStockItems = [
  { id: '1', sku: 'AP000031', name: '쿠첸 전기밥솥', stock: 8, minStock: 15, supplier: '쿠첸' },
  { id: '2', sku: 'FD000005', name: '유기농 꿀 세트', stock: 3, minStock: 10, supplier: '보랄' },
  { id: '3', sku: 'WR000022', name: '무선 청소기', stock: 5, minStock: 8, supplier: '비스카' },
];

interface LowStockItemProps {
  item: typeof mockLowStockItems[0];
}

function LowStockItem({ item }: LowStockItemProps) {
  const deficit = item.minStock - item.stock;

  return (
    <Card style={styles.itemCard} variant="elevated">
      <View style={styles.alertIcon}>
        <MaterialCommunityIcons name="alert-circle" size={24} color={colors.danger} />
      </View>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemSku}>{item.sku}</Text>
        <View style={styles.stockRow}>
          <Text style={styles.stockLabel}>현재:</Text>
          <Text style={styles.stockValue}>{item.stock}</Text>
          <Text style={styles.stockLabel}>/ 최소:</Text>
          <Text style={styles.stockMin}>{item.minStock}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.orderButton}>
        <MaterialCommunityIcons name="cart-plus" size={20} color={colors.textInverse} />
        <Text style={styles.orderButtonText}>발주</Text>
      </TouchableOpacity>
    </Card>
  );
}

export default function LowStockScreen() {
  return (
    <View style={styles.container}>
      {mockLowStockItems.length > 0 ? (
        <>
          <View style={styles.header}>
            <View style={styles.alertBanner}>
              <MaterialCommunityIcons name="alert" size={20} color={colors.warning} />
              <Text style={styles.alertText}>{mockLowStockItems.length}개 상품 재고 부족</Text>
            </View>
          </View>
          <FlatList
            data={mockLowStockItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <LowStockItem item={item} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="check-circle-outline" size={80} color={colors.success} />
          <Text style={styles.emptyTitle}>재고 상태 양호</Text>
          <Text style={styles.emptyText}>모든 상품의 재고가 충분합니다</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: 0,
  },
  alertBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  alertText: {
    ...typography.labelMedium,
    color: colors.warning,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  alertIcon: {
    marginRight: spacing.md,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  itemSku: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: spacing.xs,
  },
  stockLabel: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  stockValue: {
    ...typography.labelMedium,
    color: colors.danger,
  },
  stockMin: {
    ...typography.labelMedium,
    color: colors.textSecondary,
  },
  orderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    gap: spacing.xs,
  },
  orderButtonText: {
    ...typography.labelSmall,
    color: colors.textInverse,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxxl,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.success,
    marginTop: spacing.lg,
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
});
