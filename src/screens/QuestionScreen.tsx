import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '../theme';
import { MathKeyboard } from '../components/MathKeyboard';
import { questions } from '../data/mockData';

interface QuestionScreenProps {
  navigation: any;
}

export const QuestionScreen: React.FC<QuestionScreenProps> = ({ navigation }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [activeInput, setActiveInput] = useState<string | null>(null);
  const [showExitModal, setShowExitModal] = useState(false);

  const question = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleKeyPress = (key: string) => {
    if (activeInput) {
      setAnswers((prev) => ({
        ...prev,
        [activeInput]: (prev[activeInput] || '') + key,
      }));
    }
  };

  const handleBackspace = () => {
    if (activeInput && answers[activeInput]) {
      setAnswers((prev) => ({
        ...prev,
        [activeInput]: prev[activeInput].slice(0, -1),
      }));
    }
  };

  const handleClear = () => {
    if (activeInput) {
      setAnswers((prev) => ({
        ...prev,
        [activeInput]: '',
      }));
    }
  };

  const handleContinue = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Go to confidence check
      navigation.navigate('Confidence', {
        questionIndex: currentQuestionIndex,
        totalQuestions,
      });
    }
  };

  const getStepStatus = (stepNumber: number) => {
    if (stepNumber < currentStep) return 'completed';
    if (stepNumber === currentStep) return 'active';
    return 'locked';
  };

  const renderStepCard = (step: typeof question.steps[0], index: number) => {
    const stepNumber = index + 1;
    const status = getStepStatus(stepNumber);

    return (
      <View
        key={step.id}
        style={[
          styles.stepCard,
          status === 'active' && styles.stepCardActive,
          status === 'completed' && styles.stepCardCompleted,
          status === 'locked' && styles.stepCardLocked,
        ]}
      >
        {/* Step Header */}
        <View style={styles.stepHeader}>
          <View
            style={[
              styles.stepNumber,
              status === 'active' && styles.stepNumberActive,
              status === 'completed' && styles.stepNumberCompleted,
            ]}
          >
            {status === 'completed' ? (
              <Ionicons name="checkmark" size={14} color={colors.deepNavy} />
            ) : (
              <Text
                style={[
                  styles.stepNumberText,
                  status === 'active' && styles.stepNumberTextActive,
                ]}
              >
                {stepNumber}
              </Text>
            )}
          </View>
          <View style={styles.stepTitleContainer}>
            <Text
              style={[
                styles.stepTitle,
                status === 'locked' && styles.textLocked,
              ]}
            >
              {step.title}
            </Text>
            {status === 'active' && (
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>ACTIVE</Text>
              </View>
            )}
          </View>
        </View>

        {/* Step Content (only for active step) */}
        {status === 'active' && (
          <View style={styles.stepContent}>
            <Text style={styles.stepInstruction}>{step.instruction}</Text>
            {step.inputs.map((input, inputIndex) => (
              <View key={inputIndex} style={styles.inputContainer}>
                <Text style={styles.inputLabel}>{input.label}</Text>
                <TextInput
                  style={[
                    styles.input,
                    activeInput === `${step.id}-${inputIndex}` && styles.inputActive,
                  ]}
                  placeholder={input.placeholder}
                  placeholderTextColor={colors.textMuted}
                  value={answers[`${step.id}-${inputIndex}`] || ''}
                  onFocus={() => setActiveInput(`${step.id}-${inputIndex}`)}
                  showSoftInputOnFocus={false}
                />
              </View>
            ))}
          </View>
        )}

        {/* Completed indicator */}
        {status === 'completed' && (
          <Text style={styles.completedText}>Step completed</Text>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setShowExitModal(true)}>
          <Ionicons name="close" size={24} color={colors.textSecondary} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </Text>
        </View>
        <View style={styles.autoSave}>
          <Ionicons name="cloud-done-outline" size={16} color={colors.success} />
        </View>
      </View>

      <ScrollView style={styles.content}>
        {/* Question Stem */}
        <View style={styles.questionStem}>
          <Text style={styles.topicBadge}>{question.topic}</Text>
          <Text style={styles.stemText}>{question.stem}</Text>
        </View>

        {/* Reference Diagram (placeholder) */}
        {question.hasReference && (
          <View style={styles.referenceContainer}>
            <View style={styles.referencePlaceholder}>
              <Ionicons name="analytics-outline" size={40} color={colors.textMuted} />
              <Text style={styles.referenceText}>Reference Diagram</Text>
            </View>
          </View>
        )}

        {/* Step Cards */}
        <View style={styles.stepsContainer}>
          {question.steps.map((step, index) => renderStepCard(step, index))}
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Continue/Submit Button */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>
            {currentStep < 3 ? `Continue to Step ${currentStep + 1}` : 'Submit Answer'}
          </Text>
          <Ionicons
            name={currentStep < 3 ? 'arrow-forward' : 'checkmark-circle'}
            size={20}
            color={colors.deepNavy}
          />
        </TouchableOpacity>

        {/* Math Keyboard */}
        <MathKeyboard
          onKeyPress={handleKeyPress}
          onBackspace={handleBackspace}
          onClear={handleClear}
        />
      </View>

      {/* Exit Modal */}
      <Modal visible={showExitModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalIcon}>
              <Ionicons name="bookmark" size={32} color={colors.electricTeal} />
            </View>
            <Text style={styles.modalTitle}>Save & Exit?</Text>
            <Text style={styles.modalText}>
              Your progress will be saved securely. You can return to this exact
              step anytime.
            </Text>
            <View style={styles.autoSyncBadge}>
              <Ionicons name="sync" size={14} color={colors.success} />
              <Text style={styles.autoSyncText}>AUTO-SYNC ACTIVE</Text>
            </View>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButtonSecondary}
                onPress={() => setShowExitModal(false)}
              >
                <Text style={styles.modalButtonSecondaryText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalButtonPrimary}
                onPress={() => {
                  setShowExitModal(false);
                  navigation.navigate('Home');
                }}
              >
                <Text style={styles.modalButtonPrimaryText}>Confirm & Exit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  progressContainer: {
    flex: 1,
    marginHorizontal: spacing.md,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.cardBackground,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.electricTeal,
  },
  progressText: {
    ...typography.small,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  autoSave: {
    width: 32,
    alignItems: 'flex-end',
  },
  content: {
    flex: 1,
  },
  questionStem: {
    padding: spacing.md,
  },
  topicBadge: {
    ...typography.small,
    color: colors.electricTeal,
    backgroundColor: colors.cardBackground,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  stemText: {
    ...typography.body,
    lineHeight: 24,
  },
  referenceContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  referencePlaceholder: {
    height: 120,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  referenceText: {
    ...typography.caption,
    marginTop: spacing.sm,
  },
  stepsContainer: {
    paddingHorizontal: spacing.md,
  },
  stepCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  stepCardActive: {
    borderColor: colors.electricTeal,
    borderWidth: 2,
  },
  stepCardCompleted: {
    opacity: 0.8,
  },
  stepCardLocked: {
    opacity: 0.5,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  stepNumberActive: {
    backgroundColor: colors.electricTeal,
  },
  stepNumberCompleted: {
    backgroundColor: colors.success,
  },
  stepNumberText: {
    ...typography.small,
    fontWeight: '600',
  },
  stepNumberTextActive: {
    color: colors.deepNavy,
  },
  stepTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepTitle: {
    ...typography.body,
    fontWeight: '600',
  },
  textLocked: {
    color: colors.textMuted,
  },
  activeBadge: {
    backgroundColor: colors.electricTeal,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.sm,
  },
  activeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.deepNavy,
  },
  stepContent: {
    marginTop: spacing.md,
  },
  stepInstruction: {
    ...typography.caption,
    marginBottom: spacing.md,
  },
  inputContainer: {
    marginBottom: spacing.sm,
  },
  inputLabel: {
    ...typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
    fontSize: 16,
  },
  inputActive: {
    borderColor: colors.electricTeal,
  },
  completedText: {
    ...typography.small,
    color: colors.success,
    marginTop: spacing.sm,
  },
  bottomSection: {
    padding: spacing.md,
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
    marginBottom: spacing.md,
  },
  continueButtonText: {
    ...typography.body,
    fontWeight: '700',
    color: colors.deepNavy,
    marginRight: spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  modal: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
  },
  modalIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.heading,
    marginBottom: spacing.sm,
  },
  modalText: {
    ...typography.caption,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  autoSyncBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackgroundLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.lg,
  },
  autoSyncText: {
    ...typography.small,
    color: colors.success,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  modalButtonSecondary: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  modalButtonSecondaryText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  modalButtonPrimary: {
    flex: 1,
    backgroundColor: colors.electricTeal,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  modalButtonPrimaryText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.deepNavy,
  },
});
