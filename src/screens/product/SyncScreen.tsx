import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius, shadows } from '../../theme';
import { Card } from '../../components/common';

export default function SyncScreen() {
  const [lastSync, setLastSync] = useState('2024-01-25 14:30:00');
  const [syncing, setSyncing] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSync(new Date().toLocaleString('ko-KR'));
    }, 2000);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Sync Status */}
      <Card style={styles.statusCard} variant="elevated">
        <View style={styles.statusIcon}>
          <MaterialCommunityIcons
            name={syncing ? 'sync' : 'check-circle'}
            size={48}
            color={syncing ? colors.primary : colors.success}
          />
        </View>
        <Text style={styles.statusTitle}>
          {syncing ? '동기화 중...' : '동기화 완료'}
        </Text>
        <Text style={styles.statusTime}>마지막 동기화: {lastSync}</Text>
        <TouchableOpacity
          style={[styles.syncButton, syncing && styles.syncButtonDisabled]}
          onPress={handleSync}
          disabled={syncing}
        >
          <MaterialCommunityIcons name="sync" size={20} color={colors.textInverse} />
          <Text style={styles.syncButtonText}>
            {syncing ? '동기화 중...' : '지금 동기화'}
          </Text>
        </TouchableOpacity>
      </Card>

      {/* Sync Sources */}
      <Text style={styles.sectionTitle}>동기화 소스</Text>

      <Card style={styles.sourceCard} variant="outlined">
        <View style={[styles.sourceIcon, { backgroundColor: '#34A85315' }]}>
          <MaterialCommunityIcons name="google-spreadsheet" size={28} color="#34A853" />
        </View>
        <View style={styles.sourceInfo}>
          <Text style={styles.sourceName}>Google Sheets</Text>
          <Text style={styles.sourceDesc}>상품 마스터 데이터</Text>
        </View>
        <View style={styles.sourceStatus}>
          <MaterialCommunityIcons name="check-circle" size={20} color={colors.success} />
          <Text style={styles.sourceStatusText}>연결됨</Text>
        </View>
      </Card>

      <Card style={styles.sourceCard} variant="outlined">
        <View style={[styles.sourceIcon, { backgroundColor: '#FCB40015' }]}>
          <MaterialCommunityIcons name="database" size={28} color="#FCB400" />
        </View>
        <View style={styles.sourceInfo}>
          <Text style={styles.sourceName}>Airtable</Text>
          <Text style={styles.sourceDesc}>중앙 데이터베이스</Text>
        </View>
        <View style={styles.sourceStatus}>
          <MaterialCommunityIcons name="check-circle" size={20} color={colors.success} />
          <Text style={styles.sourceStatusText}>연결됨</Text>
        </View>
      </Card>

      {/* Sync Stats */}
      <Text style={styles.sectionTitle}>동기화 통계</Text>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>156</Text>
          <Text style={styles.statLabel}>전체 상품</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>오늘 변경</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={[styles.statValue, { color: colors.success }]}>0</Text>
          <Text style={styles.statLabel}>동기화 오류</Text>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  statusCard: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    marginBottom: spacing.xl,
  },
  statusIcon: {
    marginBottom: spacing.md,
  },
  statusTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  statusTime: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  syncButtonDisabled: {
    opacity: 0.6,
  },
  syncButtonText: {
    ...typography.labelMedium,
    color: colors.textInverse,
  },
  sectionTitle: {
    ...typography.labelLarge,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sourceIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  sourceInfo: {
    flex: 1,
  },
  sourceName: {
    ...typography.labelMedium,
    color: colors.textPrimary,
  },
  sourceDesc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  sourceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sourceStatusText: {
    ...typography.bodySmall,
    color: colors.success,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xxxl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  statValue: {
    ...typography.h2,
    color: colors.primary,
  },
  statLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
