import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { PaymentBrandIcon } from './PaymentBrandIcon';

function maskMiddle(value, startVisible = 2, endVisible = 4) {
  if (!value) return '';
  if (value.length <= startVisible + endVisible) return value;
  const stars = '*'.repeat(Math.min(7, value.length - startVisible - endVisible));
  return `${value.slice(0, startVisible)}${stars}${value.slice(-endVisible)}`;
}

export function PaymentCard({ payment, onEdit, onDelete }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const isBank = payment.paymentType === 'Bank';
  const cardTitle = isBank ? payment.bankName : payment.paymentType;

  const singleValue =
    payment.paytmNumber ||
    payment.upiId ||
    payment.paypalEmail ||
    payment.usdtAddress ||
    '';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.identity}>
          <PaymentBrandIcon type={payment.paymentType} size={26} />
          <Text style={styles.titleText} numberOfLines={1}>
            {cardTitle}
          </Text>
        </View>

        <View style={styles.blueBadge}>
          <Text style={styles.blueBadgeText}>{payment.paymentType}</Text>
        </View>
      </View>

      {isBank ? (
        <View style={styles.bankBody}>
          <View style={styles.bankRow}>
            <Text style={styles.primaryValue}>
              A/C No. {maskMiddle(payment.accountNumber, 2, 4)}
            </Text>
            <Text style={styles.primaryValue}>
              IFSC: {maskMiddle(payment.ifscCode, 2, 2)}
            </Text>
          </View>
          <View style={styles.bankSubRow}>
            <Text style={styles.secondaryValue} numberOfLines={1}>
              {payment.accountHolderName}
            </Text>
            <Text style={styles.branchText} numberOfLines={1}>
              {payment.branchName}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.singleBody}>
          <Text style={styles.primaryValue} numberOfLines={1} ellipsizeMode="middle">
            {singleValue}
          </Text>
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.footerRow}>
        <TouchableOpacity
          style={styles.editIconBtn}
          onPress={() => onEdit(payment)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 16 }}
          accessibilityLabel={`Edit ${payment.paymentType}`}
        >
          <Text style={styles.editIcon}>✎</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => onDelete(payment)}
          activeOpacity={0.75}
        >
          <View style={styles.removeCircle}>
            <Text style={styles.removeX}>×</Text>
          </View>
          <Text style={styles.removeText}>Remove Account</Text>
        </TouchableOpacity>
      </View>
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
      paddingHorizontal: 14,
      paddingTop: 14,
      paddingBottom: 12,
      marginBottom: 12,
      elevation: colors.mode === 'light' ? 2 : 0,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    identity: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      flex: 1,
    },
    titleText: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textPrimary,
      flexShrink: 1,
    },
    blueBadge: {
      backgroundColor: colors.accentBlue,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 6,
    },
    blueBadgeText: {
      color: '#ffffff',
      fontSize: 12,
      fontWeight: '700',
    },
    bankBody: {
      marginTop: 12,
      gap: 8,
    },
    bankRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
    },
    bankSubRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8,
    },
    singleBody: {
      marginTop: 12,
    },
    primaryValue: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textPrimary,
    },
    secondaryValue: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.textPrimary,
      flexShrink: 1,
    },
    branchText: {
      fontSize: 12,
      color: colors.textSecondary,
      flexShrink: 1,
    },
    divider: {
      height: 1,
      backgroundColor: colors.borderSubtle,
      marginTop: 14,
      marginBottom: 10,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    editIconBtn: {
      paddingVertical: 2,
      paddingHorizontal: 4,
    },
    editIcon: {
      fontSize: 17,
      color: colors.accentBlue,
      fontWeight: '700',
    },
    removeBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
    },
    removeCircle: {
      width: 18,
      height: 18,
      borderRadius: 9,
      borderWidth: 1.4,
      borderColor: colors.accentDangerText,
      alignItems: 'center',
      justifyContent: 'center',
    },
    removeX: {
      color: colors.accentDangerText,
      fontSize: 12,
      fontWeight: '700',
      lineHeight: 14,
    },
    removeText: {
      color: colors.accentDangerText,
      fontSize: 13,
      fontWeight: '600',
    },
  });
