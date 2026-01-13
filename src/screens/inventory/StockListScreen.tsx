import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, SearchBar } from '../../components/common';

const mockStockItems = [
  { id: '1', sku: 'FD000001', name: '프리미엄 한우 세트', stock: 45, minStock: 10, category: '식품' },
  { id: '2', sku: 'AP000031', name: '쿠첸 전기밥솥', stock: 8, minStock: 15, category: '가전' },
  { id: '3', sku: 'BY000030', name: '탈모케어 샴푸 세트', stock: 120, minStock: 20, category: '뷰티' },
  { id: '4', sku: 'WR000015', name: '스테인리스 프라이팬', stock: 32, minStock: 10, category: '용품' },
];

interface StockItemProps {
  item: typeof mockStockItems[0];
}

function StockItem({ item }: StockItemProps) {
  const isLow = item.stock < item.minStock;
  const stockColor = isLow ? colors.danger : colors.success;

  return (
    <Card style={styles.itemCard} variant="outlined">
      <View style={styles.itemHeader}>
        <View>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemSku}>{item.sku} · {item.category}</Text>
        </View>
        <View style={[styles.stockBadge, { backgroundColor: `${stockColor}15` }]}>
          <Text style={[styles.stockText, { color: stockColor }]}>{item.stock}</Text>
        </View>
      </View>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${Math.min((item.stock / (item.minStock * 2)) * 100, 100)}%`,
              backgroundColor: stockColor
            }
          ]}
        />
      </View>
      <Text style={styles.minStockText}>최소 재고: {item.minStock}</Text>
    </Card>
  );
}

export default function StockListScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredItems = mockStockItems.filter(
    (item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.sku.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="상품명 또는 SKU 검색..."
        />
      </View>
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <StockItem item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              setTimeout(() => setRefreshing(false), 1000);
            }}
            colors={[colors.primary]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  itemCard: {
    marginBottom: spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  itemName: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  itemSku: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  stockBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
  },
  stockText: {
    ...typography.h4,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.surfaceVariant,
    borderRadius: 3,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  minStockText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
});
