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

interface SkillMapScreenProps {
  navigation: any;
}

export const SkillMapScreen: React.FC<SkillMapScreenProps> = ({ navigation }) => {
  const currentCluster = skillClusters.find((c) => c.status === 'reviewing');

  const getNodeStyle = (status: string) => {
    switch (status) {
      case 'mastered':
        return styles.nodeMastered;
      case 'reviewing':
        return styles.nodeCurrent;
      case 'locked':
        return styles.nodeLocked;
      default:
        return styles.nodeLocked;
    }
  };

  const getNodeIcon = (status: string) => {
    switch (status) {
      case 'mastered':
        return 'checkmark';
      case 'reviewing':
        return 'ellipse';
      case 'locked':
        return 'lock-closed';
      default:
        return 'lock-closed';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Skill Map</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Level Badge */}
        <View style={styles.levelBadge}>
          <Ionicons name="shield-checkmark" size={20} color={colors.electricTeal} />
          <Text style={styles.levelText}>Level 4.2</Text>
        </View>

        {/* Current Objective Card */}
        {currentCluster && (
          <View style={styles.objectiveCard}>
            <Text style={styles.objectiveLabel}>CURRENT OBJECTIVE</Text>
            <Text style={styles.objectiveTitle}>{currentCluster.name}</Text>
            <View style={styles.objectiveStats}>
              <View style={styles.stat}>
                <Ionicons name="trending-up" size={16} color={colors.warning} />
                <Text style={styles.statText}>
                  Success Rate: {currentCluster.score}%
                </Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                <Text style={styles.statText}>Est. Time: 24m</Text>
              </View>
            </View>
          </View>
        )}

        {/* Skill Tree Visualization */}
        <View style={styles.treeContainer}>
          <Text style={styles.sectionTitle}>Prerequisite Map</Text>

          {/* Tree Nodes */}
          <View style={styles.tree}>
            {skillClusters.map((cluster, index) => (
              <View key={cluster.id} style={styles.nodeRow}>
                {/* Connector Line */}
                {index > 0 && (
                  <View style={styles.connectorContainer}>
                    <View
                      style={[
                        styles.connectorLine,
                        cluster.status !== 'locked' && styles.connectorLineActive,
                      ]}
                    />
                  </View>
                )}

                {/* Node */}
                <TouchableOpacity
                  style={[styles.node, getNodeStyle(cluster.status)]}
                  disabled={cluster.status === 'locked'}
                  onPress={() => {
                    if (cluster.status !== 'locked') {
                      navigation.navigate('Question');
                    }
                  }}
                >
                  <View style={styles.nodeIconContainer}>
                    <Ionicons
                      name={getNodeIcon(cluster.status)}
                      size={cluster.status === 'reviewing' ? 12 : 18}
                      color={
                        cluster.status === 'locked'
                          ? colors.textMuted
                          : colors.deepNavy
                      }
                    />
                  </View>
                  <View style={styles.nodeContent}>
                    <Text
                      style={[
                        styles.nodeName,
                        cluster.status === 'locked' && styles.nodeNameLocked,
                      ]}
                    >
                      {cluster.name}
                    </Text>
                    {cluster.score && (
                      <Text style={styles.nodeScore}>{cluster.score}%</Text>
                    )}
                    {cluster.status === 'reviewing' && (
                      <View style={styles.currentBadge}>
                        <Text style={styles.currentBadgeText}>IN PROGRESS</Text>
                      </View>
                    )}
                  </View>
                  {cluster.status !== 'locked' && (
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={colors.textSecondary}
                    />
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Legend */}
        <View style={styles.legend}>
          <Text style={styles.legendTitle}>Legend</Text>
          <View style={styles.legendItems}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
              <Text style={styles.legendText}>Completed</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.electricTeal }]} />
              <Text style={styles.legendText}>Current</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.locked }]} />
              <Text style={styles.legendText}>Locked</Text>
            </View>
          </View>
        </View>

        {/* Start Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate('Question')}
        >
          <Text style={styles.startButtonText}>Start Diagnostic</Text>
          <Ionicons name="play" size={20} color={colors.deepNavy} />
        </TouchableOpacity>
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
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.electricTeal,
  },
  levelText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.electricTeal,
    marginLeft: spacing.sm,
  },
  objectiveCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  objectiveLabel: {
    ...typography.small,
    color: colors.textMuted,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  objectiveTitle: {
    ...typography.heading,
    marginBottom: spacing.sm,
  },
  objectiveStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    ...typography.caption,
    marginLeft: spacing.xs,
  },
  treeContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subheading,
    marginBottom: spacing.md,
  },
  tree: {
    paddingLeft: spacing.sm,
  },
  nodeRow: {
    marginBottom: spacing.sm,
  },
  connectorContainer: {
    position: 'absolute',
    left: 23,
    top: -spacing.sm,
    bottom: '50%',
    width: 2,
  },
  connectorLine: {
    flex: 1,
    backgroundColor: colors.border,
    marginLeft: 0,
  },
  connectorLineActive: {
    backgroundColor: colors.electricTeal,
  },
  node: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 2,
    borderColor: colors.border,
  },
  nodeMastered: {
    borderColor: colors.success,
  },
  nodeCurrent: {
    borderColor: colors.electricTeal,
    backgroundColor: colors.cardBackgroundLight,
  },
  nodeLocked: {
    opacity: 0.6,
  },
  nodeIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  nodeContent: {
    flex: 1,
  },
  nodeName: {
    ...typography.body,
    fontWeight: '600',
  },
  nodeNameLocked: {
    color: colors.textMuted,
  },
  nodeScore: {
    ...typography.small,
    color: colors.success,
    marginTop: 2,
  },
  currentBadge: {
    backgroundColor: colors.electricTeal,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  currentBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.deepNavy,
  },
  legend: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  legendTitle: {
    ...typography.small,
    color: colors.textMuted,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  legendItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.sm,
  },
  legendText: {
    ...typography.caption,
  },
  startButton: {
    backgroundColor: colors.electricTeal,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startButtonText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.deepNavy,
    marginRight: spacing.sm,
  },
});
