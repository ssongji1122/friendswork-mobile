import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

// Screens
import StockListScreen from '../screens/inventory/StockListScreen';
import LowStockScreen from '../screens/inventory/LowStockScreen';
import StockAdjustScreen from '../screens/inventory/StockAdjustScreen';

export type InventoryTopTabParamList = {
  StockList: undefined;
  LowStock: undefined;
  StockAdjust: undefined;
};

const TopTab = createMaterialTopTabNavigator<InventoryTopTabParamList>();

function InventoryHeader() {
  return (
    <SafeAreaView style={styles.headerContainer}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>재고 현황</Text>
        <View style={styles.headerActions}>
          <MaterialCommunityIcons
            name="refresh"
            size={24}
            color={colors.textInverse}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function InventoryNavigator() {
  return (
    <View style={styles.container}>
      <InventoryHeader />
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
          name="StockList"
          component={StockListScreen}
          options={{
            tabBarLabel: '재고 현황',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="view-list-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="LowStock"
          component={LowStockScreen}
          options={{
            tabBarLabel: '부족 알림',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="alert-circle-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="StockAdjust"
          component={StockAdjustScreen}
          options={{
            tabBarLabel: '재고 조정',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="tune-vertical" size={20} color={color} />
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
