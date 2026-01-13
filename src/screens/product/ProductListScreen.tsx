import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, RefreshControl } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, SearchBar, Badge } from '../../components/common';

const mockProducts = [
  { id: '1', sku: 'FD000001', name: '프리미엄 한우 세트', price: 89000, category: '식품', stock: 45, image: null },
  { id: '2', sku: 'AP000031', name: '쿠첸 전기밥솥 6인용', price: 189000, category: '가전', stock: 8, image: null },
  { id: '3', sku: 'BY000030', name: '탈모케어 샴푸 세트', price: 45000, category: '뷰티', stock: 120, image: null },
  { id: '4', sku: 'WR000015', name: '스테인리스 프라이팬 28cm', price: 35000, category: '용품', stock: 32, image: null },
];

const categories = ['전체', '식품', '가전', '뷰티', '용품', '패션'];

interface ProductItemProps {
  product: typeof mockProducts[0];
}

function ProductItem({ product }: ProductItemProps) {
  const formatPrice = (price: number) => new Intl.NumberFormat('ko-KR').format(price) + '원';

  return (
    <Card style={styles.productCard} variant="outlined">
      <View style={styles.productImage}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.image} />
        ) : (
          <MaterialCommunityIcons name="image-outline" size={32} color={colors.textTertiary} />
        )}
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.productSku}>{product.sku}</Text>
        <Text style={styles.productPrice}>{formatPrice(product.price)}</Text>
      </View>
      <View style={styles.productMeta}>
        <Badge label={product.category} color={colors.primary} size="sm" />
        <Text style={[styles.stockText, product.stock < 10 && styles.stockLow]}>
          재고: {product.stock}
        </Text>
      </View>
    </Card>
  );
}

export default function ProductListScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('전체');
  const [refreshing, setRefreshing] = useState(false);

  const filteredProducts = mockProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === '전체' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="상품명 또는 SKU 검색..."
        />
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <View
            style={[styles.categoryChip, activeCategory === item && styles.categoryChipActive]}
            onTouchEnd={() => setActiveCategory(item)}
          >
            <Text style={[
              styles.categoryText,
              activeCategory === item && styles.categoryTextActive,
            ]}>
              {item}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.categoryList}
        showsHorizontalScrollIndicator={false}
      />

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductItem product={item} />}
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
  categoryList: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    marginRight: spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    ...typography.labelMedium,
    color: colors.textSecondary,
  },
  categoryTextActive: {
    color: colors.textInverse,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.md,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  productSku: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginTop: 2,
  },
  productPrice: {
    ...typography.labelMedium,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  productMeta: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  stockText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  stockLow: {
    color: colors.danger,
  },
});
