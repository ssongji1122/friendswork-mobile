import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card } from '../../components/common';

const categories = [
  { id: '1', name: '식품/음료', code: 'FD', icon: 'food-apple', count: 45, color: '#EF4444' },
  { id: '2', name: '가전', code: 'AP', icon: 'television', count: 32, color: '#3B82F6' },
  { id: '3', name: '뷰티/헬스', code: 'BY', icon: 'bottle-tonic-plus', count: 28, color: '#EC4899' },
  { id: '4', name: '용품', code: 'WR', icon: 'pot-mix', count: 21, color: '#F59E0B' },
  { id: '5', name: '패션/잡화', code: 'FS', icon: 'hanger', count: 15, color: '#8B5CF6' },
  { id: '6', name: '반려동물', code: 'PT', icon: 'paw', count: 8, color: '#10B981' },
  { id: '7', name: '리빙', code: 'LV', icon: 'sofa', count: 5, color: '#06B6D4' },
  { id: '8', name: '레저', code: 'LS', icon: 'bike', count: 2, color: '#84CC16' },
];

interface CategoryItemProps {
  category: typeof categories[0];
  onPress: () => void;
}

function CategoryItem({ category, onPress }: CategoryItemProps) {
  return (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.categoryIcon, { backgroundColor: `${category.color}15` }]}>
        <MaterialCommunityIcons
          name={category.icon as any}
          size={28}
          color={category.color}
        />
      </View>
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{category.name}</Text>
        <Text style={styles.categoryCode}>{category.code}</Text>
      </View>
      <View style={styles.categoryCount}>
        <Text style={styles.countText}>{category.count}</Text>
        <Text style={styles.countLabel}>상품</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textTertiary} />
    </TouchableOpacity>
  );
}

export default function CategoryScreen() {
  const totalProducts = categories.reduce((sum, cat) => sum + cat.count, 0);

  return (
    <View style={styles.container}>
      {/* Summary */}
      <Card style={styles.summaryCard} variant="elevated">
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{categories.length}</Text>
          <Text style={styles.summaryLabel}>카테고리</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{totalProducts}</Text>
          <Text style={styles.summaryLabel}>전체 상품</Text>
        </View>
      </Card>

      {/* Category List */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CategoryItem
            category={item}
            onPress={() => console.log('Category:', item.id)}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  summaryCard: {
    flexDirection: 'row',
    margin: spacing.lg,
    marginBottom: 0,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  summaryValue: {
    ...typography.h2,
    color: colors.primary,
  },
  summaryLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  summaryDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },
  categoryCode: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginTop: 2,
  },
  categoryCount: {
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  countText: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  countLabel: {
    ...typography.labelSmall,
    color: colors.textTertiary,
  },
});
