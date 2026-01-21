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
import { modules } from '../data/mockData';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header / Branding */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoIcon}>
              <Ionicons name="compass" size={32} color={colors.electricTeal} />
            </View>
            <Text style={styles.logoText}>MathBlueprint</Text>
          </View>
          <Text style={styles.tagline}>See the Structure. Strengthen the Skills.</Text>
        </View>

        {/* Main CTA */}
        <View style={styles.ctaSection}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Question')}
          >
            <Ionicons name="play" size={20} color={colors.deepNavy} />
            <Text style={styles.primaryButtonText}>Start Diagnostic</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton}>
            <Ionicons name="refresh" size={18} color={colors.electricTeal} />
            <Text style={styles.secondaryButtonText}>Resume Previous</Text>
          </TouchableOpacity>
        </View>

        {/* Assessment Info */}
        <View style={styles.infoBar}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.infoText}>Est. Duration: 25-30m</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="help-circle-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.infoText}>Questions: 20 Adaptive</Text>
          </View>
        </View>

        {/* Module Cards */}
        <Text style={styles.sectionTitle}>Assessment Modules</Text>
        <View style={styles.modulesGrid}>
          {modules.map((module) => (
            <TouchableOpacity
              key={module.id}
              style={styles.moduleCard}
              onPress={() => navigation.navigate('Question')}
            >
              <View style={styles.moduleIcon}>
                <Ionicons name="cube-outline" size={24} color={colors.electricTeal} />
              </View>
              <Text style={styles.moduleName}>{module.name}</Text>
              <Text style={styles.moduleInfo}>
                {module.questions} Questions | {module.duration}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('SkillMap')}
          >
            <Ionicons name="git-network-outline" size={20} color={colors.electricTeal} />
            <Text style={styles.actionText}>Skill Map</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Results')}
          >
            <Ionicons name="stats-chart-outline" size={20} color={colors.electricTeal} />
            <Text style={styles.actionText}>View Results</Text>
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
  scrollContent: {
    padding: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.xl,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  logoText: {
    ...typography.displayLarge,
    color: colors.textPrimary,
  },
  tagline: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  ctaSection: {
    marginBottom: spacing.lg,
  },
  primaryButton: {
    backgroundColor: colors.electricTeal,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  primaryButtonText: {
    ...typography.subheading,
    color: colors.deepNavy,
    marginLeft: spacing.sm,
    fontWeight: '700',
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
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    gap: spacing.lg,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    ...typography.small,
    marginLeft: spacing.xs,
  },
  sectionTitle: {
    ...typography.subheading,
    marginBottom: spacing.md,
  },
  modulesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  moduleCard: {
    width: '48%',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  moduleIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  moduleName: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  moduleInfo: {
    ...typography.small,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  actionButton: {
    alignItems: 'center',
    padding: spacing.md,
  },
  actionText: {
    ...typography.caption,
    color: colors.electricTeal,
    marginTop: spacing.xs,
  },
});
