import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows, statusConfig } from '../../theme';
import { Card, ChannelBadge, StatusBadge } from '../../components/common';

// Mock data
const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-2024-0125',
    supplier: '(주)이노월드',
    channel: 'email' as const,
    status: 'processing' as const,
    itemCount: 5,
    totalAmount: 1250000,
    createdAt: '2024-01-25 14:30',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-0124',
    supplier: '쿠첸',
    channel: 'website' as const,
    status: 'pending' as const,
    itemCount: 3,
    totalAmount: 890000,
    createdAt: '2024-01-24 10:15',
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-0123',
    supplier: '보랄',
    channel: 'kakao' as const,
    status: 'completed' as const,
    itemCount: 8,
    totalAmount: 2340000,
    createdAt: '2024-01-23 09:00',
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-0122',
    supplier: '비스카',
    channel: 'ecount' as const,
    status: 'completed' as const,
    itemCount: 2,
    totalAmount: 450000,
    createdAt: '2024-01-22 16:45',
  },
];

const statusTabs = [
  { key: 'all', label: '전체' },
  { key: 'pending', label: '대기' },
  { key: 'processing', label: '진행중' },
  { key: 'completed', label: '완료' },
];

interface OrderItemProps {
  order: typeof mockOrders[0];
  onPress: () => void;
}

function OrderItem({ order, onPress }: OrderItemProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  return (
    <Card onPress={onPress} style={styles.orderCard} variant="elevated">
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderNumber}>{order.orderNumber}</Text>
          <Text style={styles.orderSupplier}>{order.supplier}</Text>
        </View>
        <StatusBadge status={order.status} />
      </View>

      <View style={styles.orderDetails}>
        <View style={styles.orderDetailItem}>
          <MaterialCommunityIcons name="package-variant" size={16} color={colors.textSecondary} />
          <Text style={styles.orderDetailText}>{order.itemCount}개 상품</Text>
        </View>
        <View style={styles.orderDetailItem}>
          <MaterialCommunityIcons name="currency-krw" size={16} color={colors.textSecondary} />
          <Text style={styles.orderDetailText}>{formatCurrency(order.totalAmount)}</Text>
        </View>
      </View>

      <View style={styles.orderFooter}>
        <View style={styles.orderMeta}>
          <ChannelBadge channel={order.channel} size="sm" />
          <Text style={styles.orderDate}>{order.createdAt}</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textTertiary} />
      </View>
    </Card>
  );
}

export default function OrderListScreen() {
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const filteredOrders = activeTab === 'all'
    ? mockOrders
    : mockOrders.filter((o) => o.status === activeTab);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleOrderPress = (orderId: string) => {
    console.log('Order pressed:', orderId);
  };

  return (
    <View style={styles.container}>
      {/* Status Tabs */}
      <View style={styles.tabsContainer}>
        {statusTabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
            {tab.key !== 'all' && (
              <View style={[
                styles.tabCount,
                activeTab === tab.key && styles.tabCountActive,
              ]}>
                <Text style={[
                  styles.tabCountText,
                  activeTab === tab.key && styles.tabCountTextActive,
                ]}>
                  {mockOrders.filter((o) => o.status === tab.key).length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Order List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OrderItem order={item} onPress={() => handleOrderPress(item.id)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons
              name="clipboard-text-off-outline"
              size={64}
              color={colors.textTertiary}
            />
            <Text style={styles.emptyText}>발주 내역이 없습니다</Text>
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
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    ...typography.labelMedium,
    color: colors.textSecondary,
  },
  tabTextActive: {
    color: colors.textInverse,
  },
  tabCount: {
    marginLeft: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceVariant,
  },
  tabCountActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  tabCountText: {
    ...typography.labelSmall,
    color: colors.textSecondary,
  },
  tabCountTextActive: {
    color: colors.textInverse,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  orderCard: {
    marginBottom: spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderNumber: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  orderSupplier: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  orderDetails: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  orderDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  orderDetailText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  orderDate: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl * 2,
  },
  emptyText: {
    ...typography.bodyMedium,
    color: colors.textTertiary,
    marginTop: spacing.md,
  },
});
