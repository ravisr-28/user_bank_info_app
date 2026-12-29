import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { PaymentBrandIcon } from './PaymentBrandIcon';

function getSummaryValue(payment) {
  if (!payment) return '';
  switch (payment.paymentType) {
    case 'Bank':
      return `${payment.bankName} (${payment.accountNumber})`;
    case 'Paytm':
      return payment.paytmNumber;
    case 'UPI':
      return payment.upiId;
    case 'PayPal':
      return payment.paypalEmail;
    case 'USDT':
      return payment.usdtAddress;
    default:
      return '';
  }
}

export function ConfirmModal({
  visible,
  payment,
  isLoading = false,
  onCancel,
  onConfirm,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const paymentType = payment?.paymentType || 'Account';
  const summaryValue = getSummaryValue(payment);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.dismissZone}
          activeOpacity={1}
          onPress={onCancel}
        />

        <View style={styles.sheet}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>Delete Confirmation</Text>
            <TouchableOpacity
              onPress={onCancel}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.closeX}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.previewCard}>
            <View style={styles.previewTop}>
              <PaymentBrandIcon type={paymentType} size={22} />
              <Text style={styles.previewType}>{paymentType}</Text>
            </View>
            <Text style={styles.previewValue} numberOfLines={1} ellipsizeMode="middle">
              {paymentType}: {summaryValue}
            </Text>
          </View>

          <View style={styles.warningBox}>
            <Text style={styles.warningIcon}>⚠</Text>
            <Text style={styles.warningText}>
              Are you sure you want to delete this {paymentType}? This action cannot be undone.
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.cancelBtn, isLoading && styles.disabled]}
              onPress={onCancel}
              disabled={isLoading}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.deleteBtn, isLoading && styles.disabled]}
              onPress={onConfirm}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#ffffff" size="small" />
              ) : (
                <Text style={styles.deleteText}>Delete</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: colors.bgOverlay,
      justifyContent: 'flex-end',
    },
    dismissZone: {
      flex: 1,
    },
    sheet: {
      backgroundColor: colors.bgSheet,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      paddingHorizontal: 18,
      paddingTop: 18,
      paddingBottom: 24,
      borderTopWidth: 1,
      borderColor: colors.borderSubtle,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    title: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    closeX: {
      color: colors.textSecondary,
      fontSize: 16,
      fontWeight: '700',
    },
    previewCard: {
      backgroundColor: colors.bgSecondary,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      padding: 14,
      marginBottom: 14,
      gap: 8,
    },
    previewTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    previewType: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    previewValue: {
      fontSize: 14,
      color: colors.textPrimary,
    },
    warningBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: colors.warningBg,
      borderWidth: 1,
      borderColor: colors.warningBorder,
      borderRadius: 10,
      padding: 12,
      marginBottom: 18,
    },
    warningIcon: {
      color: colors.accentGold,
      fontSize: 18,
    },
    warningText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 19,
      color: colors.textPrimary,
    },
    actions: {
      flexDirection: 'row',
      gap: 12,
    },
    cancelBtn: {
      flex: 1,
      backgroundColor: colors.bgCardElevated,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 10,
      paddingVertical: 13,
      alignItems: 'center',
    },
    cancelText: {
      color: colors.textPrimary,
      fontSize: 14,
      fontWeight: '700',
    },
    deleteBtn: {
      flex: 1,
      backgroundColor: colors.accentDanger,
      borderRadius: 10,
      paddingVertical: 13,
      alignItems: 'center',
    },
    deleteText: {
      color: '#ffffff',
      fontSize: 14,
      fontWeight: '700',
    },
    disabled: {
      opacity: 0.65,
    },
  });
