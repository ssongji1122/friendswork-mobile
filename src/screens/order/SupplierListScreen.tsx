import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows, channelConfig } from '../../theme';
import { Card, SearchBar, ChannelBadge } from '../../components/common';
import StatCard from '../../components/common/StatCard';
import { useSuppliers, Supplier } from '../../hooks/useSuppliers';

// Fallback mock data (API 실패 시 사용)
const fallbackSuppliers: Supplier[] = [
  { id: '1', name: '(주)이노월드', contact: '김담당', status: 'active', default_channel: 'email' },
  { id: '2', name: '쿠첸', contact: '박담당', status: 'active', default_channel: 'website' },
  { id: '3', name: '보랄', contact: '이담당', status: 'active', default_channel: 'kakao' },
  { id: '4', name: '비스카', contact: '최담당', status: 'active', default_channel: 'ecount' },
  { id: '5', name: '웰킵스', contact: '정담당', status: 'active', default_channel: 'email' },
];

interface SupplierItemProps {
  supplier: Supplier;
  onPress: () => void;
}

function SupplierItem({ supplier, onPress }: SupplierItemProps) {
  return (
    <Card onPress={onPress} style={styles.supplierCard} variant="elevated">
      <View style={styles.supplierContent}>
        <View style={styles.supplierIcon}>
          <MaterialCommunityIcons
            name="store"
            size={24}
            color={colors.primary}
          />
        </View>
        <View style={styles.supplierInfo}>
          <Text style={styles.supplierName}>{supplier.name}</Text>
          {supplier.contact && (
            <Text style={styles.supplierContact}>담당: {supplier.contact}</Text>
          )}
          {supplier.email && (
            <Text style={styles.supplierEmail}>{supplier.email}</Text>
          )}
        </View>
        <View style={styles.supplierActions}>
          <ChannelBadge channel={supplier.default_channel} size="sm" />
        </View>
      </View>
    </Card>
  );
}

export default function SupplierListScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // API에서 발주처 목록 조회
  const { data, isLoading, isError, refetch, isFetching } = useSuppliers();

  // 실제 데이터 또는 fallback
  const suppliers = useMemo(() => {
    if (data?.data && Array.isArray(data.data)) {
      return data.data as Supplier[];
    }
    // API 실패 시 fallback 사용
    return fallbackSuppliers;
  }, [data]);

  // 검색 필터링
  const filteredSuppliers = useMemo(() => {
    if (!searchQuery) return suppliers;
    const query = searchQuery.toLowerCase();
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.contact?.toLowerCase().includes(query) ||
        s.email?.toLowerCase().includes(query)
    );
  }, [suppliers, searchQuery]);

  const handleRefresh = () => {
    refetch();
  };

  const handleSupplierPress = (supplierId: string) => {
    console.log('Supplier pressed:', supplierId);
    // TODO: Navigate to order create with this supplier
  };

  const handleAddSupplier = () => {
    console.log('Add supplier');
    // TODO: Navigate to supplier add screen
  };

  // 통계
  const stats = {
    totalSuppliers: suppliers.length,
    pendingOrders: 0, // TODO: 실제 발주 데이터 연동
    pendingInbound: 0, // TODO: 실제 입고 데이터 연동
  };

  return (
    <View style={styles.container}>
      {/* Dashboard Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statsRow}>
          <StatCard
            title="전체 발주처"
            value={stats.totalSuppliers}
            icon="store-outline"
            color={colors.primary}
            style={styles.statCard}
          />
          <StatCard
            title="진행중 발주"
            value={stats.pendingOrders}
            icon="clock-outline"
            color={colors.warning}
            style={styles.statCard}
          />
          <StatCard
            title="입고 대기"
            value={stats.pendingInbound}
            icon="package-variant"
            color={colors.success}
            style={styles.statCard}
          />
        </View>
      </View>

      {/* Search and Add */}
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="발주처 검색..."
          style={styles.searchBar}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddSupplier}>
          <MaterialCommunityIcons name="plus" size={24} color={colors.textInverse} />
        </TouchableOpacity>
      </View>

      {/* Status Indicator */}
      {isError && (
        <View style={styles.statusBanner}>
          <MaterialCommunityIcons name="cloud-off-outline" size={16} color={colors.warning} />
          <Text style={styles.statusText}>오프라인 모드 (샘플 데이터)</Text>
        </View>
      )}

      {/* Loading */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>발주처 불러오는 중...</Text>
        </View>
      ) : (
        /* Supplier List */
        <FlatList
          data={filteredSuppliers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SupplierItem
              supplier={item}
              onPress={() => handleSupplierPress(item.id)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={handleRefresh}
              colors={[colors.primary]}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons
                name="store-off-outline"
                size={64}
                color={colors.textTertiary}
              />
              <Text style={styles.emptyText}>
                {searchQuery ? '검색 결과가 없습니다' : '등록된 발주처가 없습니다'}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  statsContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  searchBar: {
    flex: 1,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFBEB',
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: borderRadius.md,
    gap: spacing.xs,
  },
  statusText: {
    ...typography.bodySmall,
    color: colors.warning,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  supplierCard: {
    marginBottom: spacing.md,
  },
  supplierContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  supplierIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  supplierInfo: {
    flex: 1,
  },
  supplierName: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  supplierContact: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  supplierEmail: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  supplierActions: {
    alignItems: 'flex-end',
    gap: spacing.sm,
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
