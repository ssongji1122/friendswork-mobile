import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

// Screens
import InboundProcessScreen from '../screens/inbound/InboundProcessScreen';
import InboundPendingScreen from '../screens/inbound/InboundPendingScreen';
import InboundCompleteScreen from '../screens/inbound/InboundCompleteScreen';

export type InboundTopTabParamList = {
  InboundProcess: undefined;
  InboundPending: undefined;
  InboundComplete: undefined;
};

const TopTab = createMaterialTopTabNavigator<InboundTopTabParamList>();

function InboundHeader() {
  return (
    <SafeAreaView style={styles.headerContainer}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>입고 처리</Text>
        <View style={styles.headerActions}>
          <MaterialCommunityIcons
            name="camera-outline"
            size={24}
            color={colors.textInverse}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function InboundNavigator() {
  return (
    <View style={styles.container}>
      <InboundHeader />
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
          name="InboundProcess"
          component={InboundProcessScreen}
          options={{
            tabBarLabel: '입고 처리',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="barcode-scan" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="InboundPending"
          component={InboundPendingScreen}
          options={{
            tabBarLabel: '입고 대기',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="clock-outline" size={20} color={color} />
            ),
          }}
        />
        <TopTab.Screen
          name="InboundComplete"
          component={InboundCompleteScreen}
          options={{
            tabBarLabel: '입고 완료',
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="check-circle-outline" size={20} color={color} />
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
