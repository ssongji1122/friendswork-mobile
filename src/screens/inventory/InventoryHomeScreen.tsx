import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

interface InventoryItem {
  sku: string;
  name: string;
  category: string;
  stock: number;
  reorderPoint: number;
  status: 'ok' | 'low' | 'out';
}

// 임시 데이터
const MOCK_INVENTORY: InventoryItem[] = [
  { sku: 'AP000001', name: '이노 밥솥 5인용', category: '가전', stock: 25, reorderPoint: 10, status: 'ok' },
  { sku: 'AP000002', name: '이노 에어프라이어', category: '가전', stock: 8, reorderPoint: 10, status: 'low' },
  { sku: 'FD000001', name: '석류 진액 30포', category: '식품', stock: 0, reorderPoint: 20, status: 'out' },
  { sku: 'BY000001', name: '탈모케어 샴푸', category: '뷰티', stock: 15, reorderPoint: 5, status: 'ok' },
  { sku: 'AP000003', name: '쿠첸 전기밥솥', category: '가전', stock: 3, reorderPoint: 5, status: 'low' },
];

export default function InventoryHomeScreen() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ok':
        return '#10B981';
      case 'low':
        return '#F59E0B';
      case 'out':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ok':
        return '정상';
      case 'low':
        return '부족';
      case 'out':
        return '품절';
      default:
        return '-';
    }
  };

  const lowStockCount = MOCK_INVENTORY.filter((i) => i.status === 'low').length;
  const outOfStockCount = MOCK_INVENTORY.filter((i) => i.status === 'out').length;

  const renderItem = ({ item }: { item: InventoryItem }) => (
    <TouchableOpacity style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemSku}>{item.sku}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + '20' },
          ]}
        >
          <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
            {getStatusText(item.status)}
          </Text>
        </View>
      </View>
      <Text style={styles.itemName}>{item.name}</Text>
      <View style={styles.itemFooter}>
        <Text style={styles.categoryText}>{item.category}</Text>
        <View style={styles.stockInfo}>
          <Text
            style={[
              styles.stockCount,
              item.stock <= item.reorderPoint && styles.stockCountWarning,
            ]}
          >
            {item.stock}
          </Text>
          <Text style={styles.stockLabel}> / {item.reorderPoint} (발주점)</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* 요약 카드 */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>전체 상품</Text>
          <Text style={styles.summaryValue}>{MOCK_INVENTORY.length}</Text>
        </View>
        <View style={[styles.summaryCard, styles.summaryWarning]}>
          <Text style={styles.summaryLabel}>재고 부족</Text>
          <Text style={[styles.summaryValue, styles.summaryValueWarning]}>
            {lowStockCount}
          </Text>
        </View>
        <View style={[styles.summaryCard, styles.summaryDanger]}>
          <Text style={styles.summaryLabel}>품절</Text>
          <Text style={[styles.summaryValue, styles.summaryValueDanger]}>
            {outOfStockCount}
          </Text>
        </View>
      </View>

      {/* 필터 탭 */}
      <View style={styles.filterContainer}>
        <TouchableOpacity style={[styles.filterTab, styles.filterTabActive]}>
          <Text style={[styles.filterText, styles.filterTextActive]}>전체</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>부족</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>품절</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>가전</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterText}>식품</Text>
        </TouchableOpacity>
      </View>

      {/* 재고 목록 */}
      <FlatList
        data={MOCK_INVENTORY}
        renderItem={renderItem}
        keyExtractor={(item) => item.sku}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* 알림 설정 버튼 */}
      <TouchableOpacity style={styles.alertButton}>
        <Text style={styles.alertButtonText}>🔔 재고 알림 설정</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryWarning: {
    backgroundColor: '#FEF3C7',
  },
  summaryDanger: {
    backgroundColor: '#FEE2E2',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  summaryValueWarning: {
    color: '#D97706',
  },
  summaryValueDanger: {
    color: '#DC2626',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
  filterTabActive: {
    backgroundColor: '#4F46E5',
  },
  filterText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  itemCard: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  itemSku: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: 'monospace',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 12,
    color: '#9CA3AF',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  stockInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  stockCount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  stockCountWarning: {
    color: '#DC2626',
  },
  stockLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  alertButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  alertButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
