import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';

interface Product {
  sku: string;
  name: string;
  category: string;
  priceOriginal: number;
  pricePromo?: number;
  stock: number;
  status: 'available' | 'soldout' | 'pending';
  imageUrl?: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    sku: 'AP000001',
    name: '이노 밥솥 5인용',
    category: '가전',
    priceOriginal: 129000,
    pricePromo: 89000,
    stock: 25,
    status: 'available',
  },
  {
    sku: 'AP000002',
    name: '이노 에어프라이어 5.5L',
    category: '가전',
    priceOriginal: 99000,
    pricePromo: 79000,
    stock: 8,
    status: 'available',
  },
  {
    sku: 'FD000001',
    name: '석류 진액 30포',
    category: '식품',
    priceOriginal: 45000,
    stock: 0,
    status: 'soldout',
  },
  {
    sku: 'BY000001',
    name: '탈모케어 샴푸 500ml',
    category: '뷰티',
    priceOriginal: 28000,
    pricePromo: 19000,
    stock: 15,
    status: 'available',
  },
];

export default function ProductHomeScreen() {
  const formatPrice = (price: number) => {
    return price.toLocaleString('ko-KR') + '원';
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'available':
        return { text: '판매중', color: '#10B981', bg: '#D1FAE5' };
      case 'soldout':
        return { text: '품절', color: '#EF4444', bg: '#FEE2E2' };
      case 'pending':
        return { text: '준비중', color: '#F59E0B', bg: '#FEF3C7' };
      default:
        return { text: '-', color: '#6B7280', bg: '#F3F4F6' };
    }
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const statusInfo = getStatusInfo(item.status);
    const hasDiscount = item.pricePromo && item.pricePromo < item.priceOriginal;

    return (
      <TouchableOpacity style={styles.productCard}>
        <View style={styles.productImage}>
          {item.imageUrl ? (
            <Image source={{ uri: item.imageUrl }} style={styles.image} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderText}>📦</Text>
            </View>
          )}
          {hasDiscount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>
                {Math.round((1 - item.pricePromo! / item.priceOriginal) * 100)}%
              </Text>
            </View>
          )}
        </View>

        <View style={styles.productInfo}>
          <View style={styles.productHeader}>
            <Text style={styles.productSku}>{item.sku}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
              <Text style={[styles.statusText, { color: statusInfo.color }]}>
                {statusInfo.text}
              </Text>
            </View>
          </View>

          <Text style={styles.productName} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={styles.priceContainer}>
            {hasDiscount ? (
              <>
                <Text style={styles.priceOriginal}>
                  {formatPrice(item.priceOriginal)}
                </Text>
                <Text style={styles.pricePromo}>
                  {formatPrice(item.pricePromo!)}
                </Text>
              </>
            ) : (
              <Text style={styles.priceNormal}>
                {formatPrice(item.priceOriginal)}
              </Text>
            )}
          </View>

          <View style={styles.productFooter}>
            <Text style={styles.categoryBadge}>{item.category}</Text>
            <Text style={styles.stockText}>재고 {item.stock}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* 검색 & 필터 */}
      <View style={styles.searchSection}>
        <TouchableOpacity style={styles.searchBar}>
          <Text style={styles.searchPlaceholder}>🔍 상품명, SKU 검색...</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterButtonText}>필터</Text>
        </TouchableOpacity>
      </View>

      {/* 액션 버튼들 */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📊</Text>
          <Text style={styles.actionText}>시트 동기화</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>➕</Text>
          <Text style={styles.actionText}>상품 추가</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📥</Text>
          <Text style={styles.actionText}>일괄 업로드</Text>
        </TouchableOpacity>
      </View>

      {/* 상품 목록 */}
      <FlatList
        data={MOCK_PRODUCTS}
        renderItem={renderProduct}
        keyExtractor={(item) => item.sku}
        contentContainerStyle={styles.listContent}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  searchSection: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  searchBar: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchPlaceholder: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterButtonText: {
    color: '#4F46E5',
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  actionIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  actionText: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    height: 120,
    backgroundColor: '#F9FAFB',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePlaceholderText: {
    fontSize: 40,
    opacity: 0.3,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  productInfo: {
    padding: 12,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  productSku: {
    fontSize: 10,
    color: '#9CA3AF',
    fontFamily: 'monospace',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 18,
  },
  priceContainer: {
    marginBottom: 8,
  },
  priceOriginal: {
    fontSize: 11,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  pricePromo: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
  },
  priceNormal: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2937',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    fontSize: 10,
    color: '#6B7280',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  stockText: {
    fontSize: 11,
    color: '#6B7280',
  },
});
