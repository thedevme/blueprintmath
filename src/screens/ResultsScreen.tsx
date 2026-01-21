import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../theme';
import { skillClusters } from '../data/mockData';

interface ResultsScreenProps {
  navigation: any;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ navigation }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'mastered':
        return colors.success;
      case 'reviewing':
        return colors.warning;
      case 'locked':
        return colors.locked;
      default:
        return colors.textMuted;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'MASTERED';
      case 'reviewing':
        return 'REVIEWING';
      case 'locked':
        return 'LOCKED';
      default:
        return status.toUpperCase();
    }
  };

  const pathProgress = 45;
  const nextRecommended = skillClusters.find((c) => c.status === 'reviewing');

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Diagnostic Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Completion Badge */}
        <View style={styles.completionBadge}>
          <Ionicons name="trophy" size={32} color={colors.electricTeal} />
          <View style={styles.completionTextContainer}>
            <Text style={styles.completionTitle}>Assessment Complete</Text>
            <Text style={styles.completionDate}>Oct 24, 2023</Text>
          </View>
        </View>

        {/* Path Progress */}
        <View style={styles.pathProgressCard}>
          <View style={styles.pathProgressHeader}>
            <Text style={styles.pathProgressLabel}>PATH PROGRESS</Text>
            <Text style={styles.pathProgressValue}>{pathProgress}%</Text>
          </View>
          <View style={styles.pathProgressBar}>
            <View
              style={[styles.pathProgressFill, { width: `${pathProgress}%` }]}
            />
          </View>
        </View>

        {/* Mastery Breakdown */}
        <Text style={styles.sectionTitle}>Mastery Breakdown</Text>
        <View style={styles.masteryTable}>
          {/* Table Header */}
          <View style={styles.tableRow}>
            <Text style={[styles.tableHeader, styles.tableHeaderTopic]}>
              Topic
            </Text>
            <Text style={[styles.tableHeader, styles.tableHeaderStatus]}>
              Status
            </Text>
            <Text style={[styles.tableHeader, styles.tableHeaderScore]}>
              Score
            </Text>
          </View>

          {/* Table Rows */}
          {skillClusters.map((cluster) => (
            <View key={cluster.id} style={styles.tableRow}>
              <Text style={styles.tableCellTopic}>{cluster.name}</Text>
              <View style={styles.tableCellStatus}>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(cluster.status) + '20' },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusBadgeText,
                      { color: getStatusColor(cluster.status) },
                    ]}
                  >
                    {getStatusLabel(cluster.status)}
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  styles.tableCellScore,
                  { color: getStatusColor(cluster.status) },
                ]}
              >
                {cluster.score ? `${cluster.score}%` : '--'}
              </Text>
            </View>
          ))}
        </View>

        {/* Next Recommended */}
        {nextRecommended && (
          <View style={styles.recommendedCard}>
            <View style={styles.recommendedHeader}>
              <Ionicons name="flag" size={20} color={colors.electricTeal} />
              <Text style={styles.recommendedLabel}>Next Recommended</Text>
            </View>
            <Text style={styles.recommendedTopic}>{nextRecommended.name}</Text>
            <Text style={styles.recommendedDescription}>
              Continue building your skills in this area to unlock more advanced
              topics.
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Question')}
          >
            <Text style={styles.primaryButtonText}>Continue Practice</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.deepNavy} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('SkillMap')}
          >
            <Ionicons
              name="git-network-outline"
              size={20}
              color={colors.electricTeal}
            />
            <Text style={styles.secondaryButtonText}>View Skill Map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    ...typography.subheading,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  completionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.electricTeal,
  },
  completionTextContainer: {
    marginLeft: spacing.md,
  },
  completionTitle: {
    ...typography.body,
    fontWeight: '600',
  },
  completionDate: {
    ...typography.small,
    color: colors.textSecondary,
  },
  pathProgressCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pathProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  pathProgressLabel: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  pathProgressValue: {
    ...typography.heading,
    color: colors.electricTeal,
  },
  pathProgressBar: {
    height: 8,
    backgroundColor: colors.cardBackgroundLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  pathProgressFill: {
    height: '100%',
    backgroundColor: colors.electricTeal,
    borderRadius: 4,
  },
  sectionTitle: {
    ...typography.subheading,
    marginBottom: spacing.md,
  },
  masteryTable: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tableHeader: {
    ...typography.small,
    color: colors.textMuted,
    fontWeight: '600',
  },
  tableHeaderTopic: {
    flex: 2,
  },
  tableHeaderStatus: {
    flex: 1.5,
    textAlign: 'center',
  },
  tableHeaderScore: {
    flex: 0.8,
    textAlign: 'right',
  },
  tableCellTopic: {
    ...typography.body,
    flex: 2,
  },
  tableCellStatus: {
    flex: 1.5,
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  tableCellScore: {
    ...typography.body,
    fontWeight: '600',
    flex: 0.8,
    textAlign: 'right',
  },
  recommendedCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 3,
    borderLeftColor: colors.electricTeal,
  },
  recommendedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  recommendedLabel: {
    ...typography.small,
    color: colors.electricTeal,
    fontWeight: '600',
    marginLeft: spacing.sm,
  },
  recommendedTopic: {
    ...typography.subheading,
    marginBottom: spacing.xs,
  },
  recommendedDescription: {
    ...typography.caption,
  },
  actionButtons: {
    gap: spacing.sm,
  },
  primaryButton: {
    backgroundColor: colors.electricTeal,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.deepNavy,
    marginRight: spacing.sm,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.electricTeal,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    ...typography.body,
    color: colors.electricTeal,
    marginLeft: spacing.sm,
  },
});
