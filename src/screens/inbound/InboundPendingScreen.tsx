import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, ChannelBadge } from '../../components/common';

const mockPendingInbounds = [
  {
    id: '1',
    orderNumber: 'ORD-2024-0125',
    supplier: '(주)이노월드',
    channel: 'email' as const,
    itemCount: 5,
    expectedDate: '2024-01-27',
    daysRemaining: 2,
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-0124',
    supplier: '쿠첸',
    channel: 'website' as const,
    itemCount: 3,
    expectedDate: '2024-01-26',
    daysRemaining: 1,
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-0123',
    supplier: '보랄',
    channel: 'kakao' as const,
    itemCount: 8,
    expectedDate: '2024-01-28',
    daysRemaining: 3,
  },
];

interface PendingItemProps {
  item: typeof mockPendingInbounds[0];
  onPress: () => void;
}

function PendingItem({ item, onPress }: PendingItemProps) {
  const urgencyColor = item.daysRemaining <= 1 ? colors.danger :
                       item.daysRemaining <= 2 ? colors.warning : colors.success;

  return (
    <Card onPress={onPress} style={styles.itemCard} variant="elevated">
      <View style={styles.itemHeader}>
        <View>
          <Text style={styles.orderNumber}>{item.orderNumber}</Text>
          <Text style={styles.supplier}>{item.supplier}</Text>
        </View>
        <View style={[styles.daysTag, { backgroundColor: `${urgencyColor}15` }]}>
          <Text style={[styles.daysText, { color: urgencyColor }]}>
            D-{item.daysRemaining}
          </Text>
        </View>
      </View>

      <View style={styles.itemDetails}>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons name="package-variant" size={16} color={colors.textSecondary} />
          <Text style={styles.detailText}>{item.itemCount}개 상품</Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialCommunityIcons name="calendar" size={16} color={colors.textSecondary} />
          <Text style={styles.detailText}>{item.expectedDate}</Text>
        </View>
        <ChannelBadge channel={item.channel} size="sm" />
      </View>
    </Card>
  );
}

export default function InboundPendingScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={mockPendingInbounds}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PendingItem item={item} onPress={() => console.log('Pending:', item.id)} />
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
            <MaterialCommunityIcons name="package-variant-closed-check" size={64} color={colors.textTertiary} />
            <Text style={styles.emptyText}>입고 대기 중인 발주가 없습니다</Text>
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
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderNumber: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  supplier: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  daysTag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  daysText: {
    ...typography.labelMedium,
  },
  itemDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  detailText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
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
