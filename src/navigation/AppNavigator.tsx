import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';

// Screens (임시 - 추후 실제 화면으로 교체)
import OrderHomeScreen from '../screens/order/OrderHomeScreen';
import InboundHomeScreen from '../screens/inbound/InboundHomeScreen';
import InventoryHomeScreen from '../screens/inventory/InventoryHomeScreen';
import ProductHomeScreen from '../screens/product/ProductHomeScreen';

// 타입 정의
export type RootStackParamList = {
  MainTabs: undefined;
  // Order Stack
  SupplierSelect: undefined;
  SupplierAdd: undefined;
  OrderCreate: { supplierId: string };
  OrderPreview: { orderId: string };
  OrderHistory: undefined;
  // Inbound Stack
  InboundCamera: undefined;
  InboundScan: undefined;
  InboundConfirm: { inboundId: string };
  // Inventory Stack
  InventoryDetail: { sku: string };
  // Product Stack
  ProductEdit: { sku: string };
};

export type MainTabParamList = {
  OrderTab: undefined;
  InboundTab: undefined;
  InventoryTab: undefined;
  ProductTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// 탭 아이콘 컴포넌트 (나중에 실제 아이콘으로 교체)
const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => (
  <View style={styles.tabIcon}>
    <Text style={[styles.tabIconText, focused && styles.tabIconActive]}>
      {name === 'order' && '📦'}
      {name === 'inbound' && '📥'}
      {name === 'inventory' && '📊'}
      {name === 'product' && '🏷️'}
    </Text>
  </View>
);

// 하단 탭 네비게이터
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
      }}
    >
      <Tab.Screen
        name="OrderTab"
        component={OrderHomeScreen}
        options={{
          title: '발주',
          tabBarIcon: ({ focused }) => <TabIcon name="order" focused={focused} />,
          headerTitle: '발주 관리',
        }}
      />
      <Tab.Screen
        name="InboundTab"
        component={InboundHomeScreen}
        options={{
          title: '입고',
          tabBarIcon: ({ focused }) => <TabIcon name="inbound" focused={focused} />,
          headerTitle: '입고 처리',
        }}
      />
      <Tab.Screen
        name="InventoryTab"
        component={InventoryHomeScreen}
        options={{
          title: '재고',
          tabBarIcon: ({ focused }) => <TabIcon name="inventory" focused={focused} />,
          headerTitle: '재고 현황',
        }}
      />
      <Tab.Screen
        name="ProductTab"
        component={ProductHomeScreen}
        options={{
          title: '상품',
          tabBarIcon: ({ focused }) => <TabIcon name="product" focused={focused} />,
          headerTitle: '상품 관리',
        }}
      />
    </Tab.Navigator>
  );
}

// 메인 네비게이터
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: styles.header,
          headerTitleStyle: styles.headerTitle,
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        {/* 발주 관련 스크린 (추후 추가) */}
        {/* 입고 관련 스크린 (추후 추가) */}
        {/* 재고 관련 스크린 (추후 추가) */}
        {/* 상품 관련 스크린 (추후 추가) */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 8,
    paddingBottom: 8,
    height: 60,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconText: {
    fontSize: 24,
    opacity: 0.5,
  },
  tabIconActive: {
    opacity: 1,
  },
  header: {
    backgroundColor: '#4F46E5',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 18,
  },
});
