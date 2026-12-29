import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function LoadingState({ label = 'Loading payment methods...' }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <ActivityIndicator size="large" color={colors.accentBlueBright} />
      <Text style={styles.loadingText}>{label}</Text>
    </View>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'Unable to load payment methods.',
  onRetry,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.card}>
      <View style={styles.errorCircle}>
        <Text style={styles.errorSymbol}>!</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={onRetry}
          activeOpacity={0.85}
        >
          <Text style={styles.actionBtnText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.bgCard,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 14,
      padding: 26,
      alignItems: 'center',
      marginBottom: 14,
    },
    loadingText: {
      marginTop: 12,
      fontSize: 13,
      color: colors.textSecondary,
    },
    errorCircle: {
      width: 48,
      height: 48,
      borderRadius: 14,
      backgroundColor: 'rgba(239, 68, 68, 0.14)',
      borderWidth: 1,
      borderColor: 'rgba(239, 68, 68, 0.4)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    errorSymbol: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.accentDangerText,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textPrimary,
      marginBottom: 6,
      textAlign: 'center',
    },
    message: {
      fontSize: 13,
      lineHeight: 19,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 18,
    },
    actionBtn: {
      paddingHorizontal: 20,
      paddingVertical: 11,
      borderRadius: 999,
      backgroundColor: colors.accentBlue,
    },
    actionBtnText: {
      color: '#ffffff',
      fontSize: 13,
      fontWeight: '700',
    },
  });
