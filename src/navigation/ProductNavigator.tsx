import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

// Screens
import ProductListScreen from '../screens/product/ProductListScreen';
import ProductAnalyzeScreen from '../screens/product/ProductAnalyzeScreen';
import SyncScreen from '../screens/product/SyncScreen';
import CategoryScreen from '../screens/product/CategoryScreen';

export type ProductTopTabParamList = {
  ProductList: undefined;
  ProductAnalyze: undefined;
  Sync: undefined;
  Category: undefined;
};

const TopTab = createMaterialTopTabNavigator<ProductTopTabParamList>();

function ProductHeader() {
  return (
    <SafeAreaView style={styles.headerContainer}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>상품 관리</Text>
        <View style={styles.headerActions}>
          <MaterialCommunityIcons
            name="plus"
            size={24}
            color={colors.textInverse}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function ProductNavigator() {
  return (
    <View style={styles.container}>
      <ProductHeader />
      <TopTab.Navigator
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarLabelStyle: styles.tabLabel,
          tabBarStyle: styles.tabBar,
          tabBarIndicatorStyle: styles.tabIndicator,
          tabBarPressColor: `${colors.primary}20`,
          swipeEnabled: true,
        }}
      >
        <TopTab.Screen
          name="ProductList"
          component={ProductListScreen}
          options={{
            tabBarLabel: '상품목록',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="tag-multiple-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="ProductAnalyze"
          component={ProductAnalyzeScreen}
          options={{
            tabBarLabel: '상품분석',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="text-box-search-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="Sync"
          component={SyncScreen}
          options={{
            tabBarLabel: 'Sheets 동기화',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="sync" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="Category"
          component={CategoryScreen}
          options={{
            tabBarLabel: '카테고리',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="folder-outline" size={20} color={color} />
            ),
          }}
        />
      </TopTab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerContainer: {
    backgroundColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textInverse,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabBar: {
    backgroundColor: colors.surface,
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabLabel: {
    ...typography.labelMedium,
    textTransform: 'none',
  },
  tabIndicator: {
    backgroundColor: colors.primary,
    height: 3,
    borderRadius: borderRadius.full,
  },
});
