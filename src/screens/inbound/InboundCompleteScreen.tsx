import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme';
import { Card } from '../../components/common';

const mockCompletedInbounds = [
  {
    id: '1',
    orderNumber: 'ORD-2024-0120',
    supplier: '비스카',
    itemCount: 2,
    completedAt: '2024-01-25 14:30',
    receivedBy: '김직원',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-0118',
    supplier: '웰킵스',
    itemCount: 6,
    completedAt: '2024-01-24 10:15',
    receivedBy: '박직원',
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-0115',
    supplier: '(주)이노월드',
    itemCount: 10,
    completedAt: '2024-01-23 09:00',
    receivedBy: '이직원',
  },
];

interface CompletedItemProps {
  item: typeof mockCompletedInbounds[0];
  onPress: () => void;
}

function CompletedItem({ item, onPress }: CompletedItemProps) {
  return (
    <Card onPress={onPress} style={styles.itemCard} variant="outlined">
      <View style={styles.itemContent}>
        <View style={styles.checkIcon}>
          <MaterialCommunityIcons name="check-circle" size={24} color={colors.success} />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.orderNumber}>{item.orderNumber}</Text>
          <Text style={styles.supplier}>{item.supplier}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{item.itemCount}개 상품</Text>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaText}>{item.receivedBy}</Text>
          </View>
        </View>
        <Text style={styles.date}>{item.completedAt}</Text>
      </View>
    </Card>
  );
}

export default function InboundCompleteScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={mockCompletedInbounds}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CompletedItem item={item} onPress={() => console.log('Completed:', item.id)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="history" size={64} color={colors.textTertiary} />
            <Text style={styles.emptyText}>입고 완료 내역이 없습니다</Text>
          </View>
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
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  itemCard: {
    marginBottom: spacing.md,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkIcon: {
    marginRight: spacing.md,
  },
  itemInfo: {
    flex: 1,
  },
  orderNumber: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  supplier: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  metaText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  metaDot: {
    marginHorizontal: spacing.xs,
    color: colors.textTertiary,
  },
  date: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl * 2,
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.textTertiary,
    marginTop: spacing.md,
  },
});
