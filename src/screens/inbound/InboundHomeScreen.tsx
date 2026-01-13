import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

type InboundMethod = 'camera' | 'order' | 'manual' | 'scan';

interface MethodOption {
  id: InboundMethod;
  icon: string;
  title: string;
  description: string;
}

const INBOUND_METHODS: MethodOption[] = [
  {
    id: 'camera',
    icon: '📷',
    title: '카메라 촬영',
    description: '송장, 박스, 상품 사진으로 자동 입고',
  },
  {
    id: 'order',
    icon: '📄',
    title: '발주서 기반',
    description: '기존 발주 내역에서 입고 처리',
  },
  {
    id: 'scan',
    icon: '📱',
    title: 'QR/바코드',
    description: '스캔으로 빠른 입고 처리',
  },
  {
    id: 'manual',
    icon: '⌨️',
    title: '직접 입력',
    description: 'SKU, 수량 직접 입력',
  },
];

export default function InboundHomeScreen() {
  const handleMethodPress = (method: InboundMethod) => {
    console.log('Selected method:', method);
    // TODO: Navigate to appropriate screen
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* 입고 방식 선택 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>입고 방식 선택</Text>
        <View style={styles.methodGrid}>
          {INBOUND_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={styles.methodCard}
              onPress={() => handleMethodPress(method.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.methodIcon}>{method.icon}</Text>
              <Text style={styles.methodTitle}>{method.title}</Text>
              <Text style={styles.methodDescription}>{method.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* 최근 입고 내역 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>최근 입고</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>전체보기</Text>
          </TouchableOpacity>
        </View>

        {/* 임시 데이터 */}
        {[
          { id: 1, supplier: '이노', items: 3, date: '오늘 14:30', status: 'completed' },
          { id: 2, supplier: '쿠첸', items: 5, date: '오늘 11:20', status: 'completed' },
          { id: 3, supplier: '보랄', items: 2, date: '어제 16:45', status: 'issue' },
        ].map((inbound) => (
          <TouchableOpacity key={inbound.id} style={styles.inboundItem}>
            <View style={styles.inboundInfo}>
              <Text style={styles.inboundSupplier}>{inbound.supplier}</Text>
              <Text style={styles.inboundMeta}>
                {inbound.items}개 상품 · {inbound.date}
              </Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                inbound.status === 'issue' && styles.statusBadgeIssue,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  inbound.status === 'issue' && styles.statusTextIssue,
                ]}
              >
                {inbound.status === 'completed' ? '완료' : '이슈'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* 입고 대기 발주 */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>입고 대기 발주</Text>
          <Text style={styles.badge}>5</Text>
        </View>

        {[
          { id: 1, supplier: '비스카', orderDate: '01/10', items: 10 },
          { id: 2, supplier: '이노', orderDate: '01/09', items: 8 },
          { id: 3, supplier: '쿠첸', orderDate: '01/08', items: 5 },
        ].map((order) => (
          <TouchableOpacity key={order.id} style={styles.pendingOrder}>
            <View style={styles.pendingInfo}>
              <Text style={styles.pendingSupplier}>{order.supplier}</Text>
              <Text style={styles.pendingMeta}>
                {order.orderDate} 발주 · {order.items}개 상품
              </Text>
            </View>
            <TouchableOpacity style={styles.receiveButton}>
              <Text style={styles.receiveButtonText}>입고처리</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  viewAllText: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '500',
  },
  badge: {
    backgroundColor: '#EF4444',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  methodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  methodCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    margin: '1%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  methodIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  inboundItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  inboundInfo: {
    flex: 1,
  },
  inboundSupplier: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  inboundMeta: {
    fontSize: 13,
    color: '#6B7280',
  },
  statusBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusBadgeIssue: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#059669',
  },
  statusTextIssue: {
    color: '#DC2626',
  },
  pendingOrder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  pendingInfo: {
    flex: 1,
  },
  pendingSupplier: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  pendingMeta: {
    fontSize: 13,
    color: '#6B7280',
  },
  receiveButton: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  receiveButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },
});
