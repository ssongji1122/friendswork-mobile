import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useOrderStore } from '../../stores/orderStore';
import { Supplier, OrderChannel } from '../../types';

// 채널 표시 정보
const CHANNEL_INFO: Record<OrderChannel, { label: string; color: string }> = {
  email: { label: '이메일', color: '#3B82F6' },
  kakao: { label: '카카오톡', color: '#FEE500' },
  ecount: { label: '이카운트', color: '#10B981' },
  website: { label: '웹사이트', color: '#8B5CF6' },
  manual: { label: '수동', color: '#6B7280' },
};

export default function OrderHomeScreen() {
  const {
    suppliers,
    isLoadingSuppliers,
    fetchSuppliers,
    selectSupplier,
  } = useOrderStore();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleSupplierPress = (supplier: Supplier) => {
    selectSupplier(supplier);
    // TODO: Navigate to OrderCreate screen
    console.log('Selected supplier:', supplier.name);
  };

  const renderSupplierItem = ({ item }: { item: Supplier }) => {
    const channelInfo = CHANNEL_INFO[item.defaultChannel];
    return (
      <TouchableOpacity
        style={styles.supplierCard}
        onPress={() => handleSupplierPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.supplierInfo}>
          <Text style={styles.supplierName}>{item.name}</Text>
          {item.contactPerson && (
            <Text style={styles.supplierContact}>{item.contactPerson}</Text>
          )}
        </View>
        <View
          style={[styles.channelBadge, { backgroundColor: channelInfo.color }]}
        >
          <Text style={styles.channelText}>{channelInfo.label}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // 임시 데이터 (API 연결 전)
  const mockSuppliers: Supplier[] = [
    {
      id: '1',
      name: '(주)이노월드',
      contactPerson: '김담당',
      defaultChannel: 'email',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: '2',
      name: '쿠첸',
      contactPerson: '박담당',
      defaultChannel: 'website',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: '3',
      name: '보랄',
      contactPerson: '이담당',
      defaultChannel: 'kakao',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: '4',
      name: '비스카',
      contactPerson: '최담당',
      defaultChannel: 'ecount',
      createdAt: '',
      updatedAt: '',
    },
  ];

  const displaySuppliers = suppliers.length > 0 ? suppliers : mockSuppliers;

  return (
    <View style={styles.container}>
      {/* 헤더 섹션 */}
      <View style={styles.headerSection}>
        <Text style={styles.sectionTitle}>발주처 선택</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ 신규 등록</Text>
        </TouchableOpacity>
      </View>

      {/* 검색 바 */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchPlaceholder}>🔍 발주처 검색...</Text>
      </View>

      {/* 발주처 목록 */}
      {isLoadingSuppliers ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingText}>발주처 불러오는 중...</Text>
        </View>
      ) : (
        <FlatList
          data={displaySuppliers}
          renderItem={renderSupplierItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={isLoadingSuppliers}
              onRefresh={fetchSuppliers}
              tintColor="#4F46E5"
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>등록된 발주처가 없습니다</Text>
              <TouchableOpacity style={styles.emptyButton}>
                <Text style={styles.emptyButtonText}>첫 발주처 등록하기</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}

      {/* 하단 상태 바 */}
      <View style={styles.statusBar}>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>진행중 발주</Text>
          <Text style={styles.statusValue}>3건</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>입고 대기</Text>
          <Text style={styles.statusValue}>5건</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  addButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#4F46E5',
    borderRadius: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  searchContainer: {
    margin: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchPlaceholder: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  supplierCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  supplierInfo: {
    flex: 1,
  },
  supplierName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  supplierContact: {
    fontSize: 13,
    color: '#6B7280',
  },
  channelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  channelText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1F2937',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#6B7280',
    fontSize: 14,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 16,
  },
  emptyButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#4F46E5',
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  statusBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusDivider: {
    width: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
  },
  statusLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4F46E5',
  },
});
