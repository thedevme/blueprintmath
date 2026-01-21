import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../theme';
import { questions } from '../data/mockData';

interface ConfidenceScreenProps {
  navigation: any;
  route: any;
}

type ConfidenceLevel = 'unsure' | 'developing' | 'confident' | null;

export const ConfidenceScreen: React.FC<ConfidenceScreenProps> = ({
  navigation,
  route,
}) => {
  const [selected, setSelected] = useState<ConfidenceLevel>(null);
  const { questionIndex = 0, totalQuestions = 3 } = route.params || {};

  const confidenceOptions = [
    {
      id: 'unsure',
      label: 'Unsure',
      emoji: '😟',
      description: "I guessed or didn't fully understand",
    },
    {
      id: 'developing',
      label: 'Developing',
      emoji: '🤔',
      description: 'I think I got it, but not 100% sure',
    },
    {
      id: 'confident',
      label: 'Confident',
      emoji: '😊',
      description: 'I understood and solved it correctly',
    },
  ];

  const handleContinue = () => {
    const nextIndex = questionIndex + 1;
    if (nextIndex < totalQuestions) {
      navigation.navigate('Question', { questionIndex: nextIndex });
    } else {
      navigation.navigate('Results');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={64} color={colors.success} />
        </View>

        {/* Title */}
        <Text style={styles.title}>Build Complete!</Text>
        <Text style={styles.subtitle}>
          How confident do you feel about this build?
        </Text>

        {/* Confidence Options */}
        <View style={styles.optionsContainer}>
          {confidenceOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionCard,
                selected === option.id && styles.optionCardSelected,
              ]}
              onPress={() => setSelected(option.id as ConfidenceLevel)}
            >
              <View style={styles.optionLeft}>
                <View
                  style={[
                    styles.radioOuter,
                    selected === option.id && styles.radioOuterSelected,
                  ]}
                >
                  {selected === option.id && <View style={styles.radioInner} />}
                </View>
                <View style={styles.optionTextContainer}>
                  <Text style={styles.optionLabel}>{option.label}</Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
              </View>
              <Text style={styles.emoji}>{option.emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressIndicator}>
          {Array.from({ length: totalQuestions }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index <= questionIndex && styles.progressDotFilled,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Continue Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selected && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selected}
        >
          <Text
            style={[
              styles.continueButtonText,
              !selected && styles.continueButtonTextDisabled,
            ]}
          >
            {questionIndex + 1 < totalQuestions ? 'Next Question' : 'View Results'}
          </Text>
          <Ionicons
            name="arrow-forward"
            size={20}
            color={selected ? colors.deepNavy : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  successIcon: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.heading,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  optionsContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.border,
  },
  optionCardSelected: {
    borderColor: colors.electricTeal,
    backgroundColor: colors.cardBackgroundLight,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioOuterSelected: {
    borderColor: colors.electricTeal,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.electricTeal,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionLabel: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: 2,
  },
  optionDescription: {
    ...typography.small,
    color: colors.textSecondary,
  },
  emoji: {
    fontSize: 28,
    marginLeft: spacing.sm,
  },
  progressIndicator: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.cardBackground,
  },
  progressDotFilled: {
    backgroundColor: colors.electricTeal,
  },
  bottomSection: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  continueButton: {
    backgroundColor: colors.electricTeal,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: colors.cardBackground,
  },
  continueButtonText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.deepNavy,
    marginRight: spacing.sm,
  },
  continueButtonTextDisabled: {
    color: colors.textMuted,
  },
});
