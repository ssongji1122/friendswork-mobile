import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

// Screens
import SupplierListScreen from '../screens/order/SupplierListScreen';
import OrderCreateScreen from '../screens/order/OrderCreateScreen';
import OrderListScreen from '../screens/order/OrderListScreen';

export type OrderTopTabParamList = {
  SupplierList: undefined;
  OrderCreate: undefined;
  OrderList: undefined;
};

const TopTab = createMaterialTopTabNavigator<OrderTopTabParamList>();

// 커스텀 헤더
function OrderHeader() {
  return (
    <SafeAreaView style={styles.headerContainer}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>발주 관리</Text>
        <View style={styles.headerActions}>
          <MaterialCommunityIcons
            name="bell-outline"
            size={24}
            color={colors.textInverse}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function OrderNavigator() {
  return (
    <View style={styles.container}>
      <OrderHeader />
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
          name="SupplierList"
          component={SupplierListScreen}
          options={{
            tabBarLabel: '발주처',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="store-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="OrderCreate"
          component={OrderCreateScreen}
          options={{
            tabBarLabel: '발주 작성',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="file-plus-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="OrderList"
          component={OrderListScreen}
          options={{
            tabBarLabel: '발주 현황',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="clipboard-list-outline" size={20} color={color} />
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
