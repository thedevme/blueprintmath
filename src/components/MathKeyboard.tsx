import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme';

interface MathKeyboardProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClear: () => void;
}

export const MathKeyboard: React.FC<MathKeyboardProps> = ({
  onKeyPress,
  onBackspace,
  onClear,
}) => {
  const rows = [
    ['7', '8', '9', '÷', 'x'],
    ['4', '5', '6', '×', 'y'],
    ['1', '2', '3', '-', '('],
    ['0', '.', '=', '+', ')'],
  ];

  const renderKey = (key: string, index: number) => {
    const isOperator = ['÷', '×', '-', '+', '='].includes(key);
    const isVariable = ['x', 'y'].includes(key);
    const isBracket = ['(', ')'].includes(key);

    return (
      <TouchableOpacity
        key={`${key}-${index}`}
        style={[
          styles.key,
          isOperator && styles.operatorKey,
          isVariable && styles.variableKey,
          isBracket && styles.bracketKey,
        ]}
        onPress={() => onKeyPress(key)}
      >
        <Text
          style={[
            styles.keyText,
            isOperator && styles.operatorKeyText,
            isVariable && styles.variableKeyText,
          ]}
        >
          {key}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Function Row */}
      <View style={styles.functionRow}>
        <TouchableOpacity
          style={styles.functionKey}
          onPress={() => onKeyPress('/')}
        >
          <Text style={styles.functionKeyText}>a/b</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.functionKey}
          onPress={() => onKeyPress('^')}
        >
          <Text style={styles.functionKeyText}>x²</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.functionKey}
          onPress={() => onKeyPress('√')}
        >
          <Text style={styles.functionKeyText}>√</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.functionKey}
          onPress={() => onKeyPress('π')}
        >
          <Text style={styles.functionKeyText}>π</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.functionKey} onPress={onClear}>
          <Text style={[styles.functionKeyText, styles.clearText]}>C</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.functionKey} onPress={onBackspace}>
          <Ionicons name="backspace-outline" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Number/Operator Rows */}
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, keyIndex) => renderKey(key, keyIndex))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  functionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  functionKey: {
    flex: 1,
    height: 40,
    marginHorizontal: 2,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.cardBackgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  functionKeyText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  clearText: {
    color: colors.error,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  key: {
    flex: 1,
    height: 48,
    marginHorizontal: 2,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  keyText: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  operatorKey: {
    backgroundColor: colors.cardBackgroundLight,
  },
  operatorKeyText: {
    color: colors.electricTeal,
  },
  variableKey: {
    backgroundColor: colors.cardBackgroundLight,
    borderColor: colors.electricTeal,
  },
  variableKeyText: {
    color: colors.electricTeal,
    fontStyle: 'italic',
  },
  bracketKey: {
    backgroundColor: colors.cardBackgroundLight,
  },
});
