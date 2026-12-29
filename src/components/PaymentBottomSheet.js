import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import {
  FIELD_DEFINITIONS,
  PAYMENT_TYPE_FIELDS,
  validatePayment,
} from '../utils/validators';
import { PaymentBrandIcon } from './PaymentBrandIcon';

const EMPTY_FORM = {
  accountHolderName: '',
  bankName: '',
  accountNumber: '',
  ifscCode: '',
  branchName: '',
  paytmNumber: '',
  upiId: '',
  paypalEmail: '',
  usdtAddress: '',
};

const SHEET_TITLES = {
  Bank: { add: 'Add Bank', update: 'Update Bank', ctaAdd: 'Add Bank', ctaUpdate: 'Update Bank' },
  Paytm: {
    add: 'Add Paytm Number',
    update: 'Update Paytm Number',
    ctaAdd: 'Add Paytm Number',
    ctaUpdate: 'Update Paytm',
  },
  UPI: {
    add: 'Add UPI ID',
    update: 'Update UPI ID',
    ctaAdd: 'Add UPI',
    ctaUpdate: 'Update UPI',
  },
  PayPal: {
    add: 'Add PayPal Email',
    update: 'Update PayPal Email',
    ctaAdd: 'Add PayPal',
    ctaUpdate: 'Update PayPal',
  },
  USDT: {
    add: 'Add USDT Address',
    update: 'Update USDT Address',
    ctaAdd: 'Add USDT',
    ctaUpdate: 'Update USDT',
  },
};

const CONFIRM_TARGET = {
  Bank: { field: 'accountNumber', label: 'Confirm Account Number' },
  Paytm: { field: 'paytmNumber', label: 'Confirm Paytm Number' },
  UPI: { field: 'upiId', label: 'Confirm UPI ID' },
  PayPal: { field: 'paypalEmail', label: 'Confirm PayPal Email' },
  USDT: { field: 'usdtAddress', label: 'Confirm USDT Address' },
};

const FIELD_ICONS = {
  bankName: 'Bank',
  accountHolderName: 'holder',
  accountNumber: 'account',
  ifscCode: 'ifsc',
  branchName: 'branch',
  paytmNumber: 'Paytm',
  upiId: 'UPI',
  paypalEmail: 'PayPal',
  usdtAddress: 'USDT',
};

export function PaymentBottomSheet({
  visible,
  paymentType,
  initialPayment = null,
  onClose,
  onSubmit,
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const isEditing = Boolean(initialPayment);
  const activeType = initialPayment?.paymentType || paymentType || 'Bank';

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [confirmValue, setConfirmValue] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    if (initialPayment) {
      setFormValues({
        ...EMPTY_FORM,
        accountHolderName: initialPayment.accountHolderName || '',
        bankName: initialPayment.bankName || '',
        accountNumber: initialPayment.accountNumber || '',
        ifscCode: initialPayment.ifscCode || '',
        branchName: initialPayment.branchName || '',
        paytmNumber: initialPayment.paytmNumber || '',
        upiId: initialPayment.upiId || '',
        paypalEmail: initialPayment.paypalEmail || '',
        usdtAddress: initialPayment.usdtAddress || '',
      });
      const target = CONFIRM_TARGET[activeType];
      setConfirmValue(target ? initialPayment[target.field] || '' : '');
    } else {
      setFormValues(EMPTY_FORM);
      setConfirmValue('');
    }
    setFieldErrors({});
    setServerError('');
  }, [visible, initialPayment, activeType]);

  const titleMeta = SHEET_TITLES[activeType] || SHEET_TITLES.Bank;
  const activeFields = PAYMENT_TYPE_FIELDS[activeType] || [];
  const confirmMeta = CONFIRM_TARGET[activeType];

  const handleFieldChange = (fieldKey, value) => {
    setFormValues((prev) => ({ ...prev, [fieldKey]: value }));
    if (fieldErrors[fieldKey]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldKey];
        return next;
      });
    }
  };

  const handleSubmit = async () => {
    setServerError('');
    const { isValid, errors, payload } = validatePayment(activeType, formValues);
    const nextErrors = { ...errors };

    if (!isEditing && confirmMeta) {
      const primaryDef = FIELD_DEFINITIONS[confirmMeta.field];
      const primaryVal = primaryDef.normalize(formValues[confirmMeta.field] || '');
      const confirmedVal = primaryDef.normalize(confirmValue || '');
      if (!confirmedVal) {
        nextErrors.__confirm = `${confirmMeta.label} is required`;
      } else if (primaryVal !== confirmedVal) {
        nextErrors.__confirm = `${confirmMeta.label} does not match`;
      }
    }

    if (!isValid || Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(payload);
      onClose();
    } catch (err) {
      if (err.errors && typeof err.errors === 'object') {
        setFieldErrors(err.errors);
      }
      setServerError(err.message || 'Failed to save payment method');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderBankFieldOrder =
    activeType === 'Bank'
      ? ['bankName', 'accountHolderName', 'accountNumber', 'ifscCode', 'branchName']
      : activeFields;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.backdropArea}>
          <TouchableOpacity
            style={styles.dismissZone}
            activeOpacity={1}
            onPress={onClose}
          />
          <View style={styles.closeBtnRow}>
            <TouchableOpacity
              style={styles.floatingCloseBtn}
              onPress={onClose}
              accessibilityLabel="Close payment sheet"
            >
              <Text style={styles.floatingCloseX}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.sheet}>
          <View style={styles.dragHandle} />

          <View style={styles.sheetHeader}>
            <Text style={styles.sheetTitle}>
              {isEditing ? titleMeta.update : titleMeta.add}
            </Text>
            <PaymentBrandIcon type={activeType} size={28} />
          </View>

          {serverError ? (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>{serverError}</Text>
            </View>
          ) : null}

          <ScrollView
            style={styles.formScroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {renderBankFieldOrder.map((fieldKey) => {
              const def = FIELD_DEFINITIONS[fieldKey];
              const error = fieldErrors[fieldKey];
              return (
                <View style={styles.inputWrapper} key={fieldKey}>
                  {isEditing && (
                    <Text style={styles.floatingLabel}>
                      Enter {def.label}
                    </Text>
                  )}
                  <View style={[styles.inputBox, error && styles.inputBoxError]}>
                    <PaymentBrandIcon
                      type={FIELD_ICONS[fieldKey] || activeType}
                      size={24}
                    />
                    <TextInput
                      style={styles.textInput}
                      placeholder={`Enter ${def.label}`}
                      placeholderTextColor={colors.textSecondary}
                      keyboardType={def.keyboardType || 'default'}
                      autoCapitalize={def.autoCapitalize || 'none'}
                      autoCorrect={false}
                      value={formValues[fieldKey]}
                      onChangeText={(text) => handleFieldChange(fieldKey, text)}
                    />
                  </View>
                  {error ? <Text style={styles.errorText}>{error}</Text> : null}
                </View>
              );
            })}

            {!isEditing && confirmMeta && (
              <View style={styles.inputWrapper}>
                <View
                  style={[
                    styles.inputBox,
                    fieldErrors.__confirm && styles.inputBoxError,
                  ]}
                >
                  <PaymentBrandIcon type="confirm" size={24} />
                  <TextInput
                    style={styles.textInput}
                    placeholder={confirmMeta.label}
                    placeholderTextColor={colors.textSecondary}
                    keyboardType={
                      FIELD_DEFINITIONS[confirmMeta.field]?.keyboardType || 'default'
                    }
                    autoCapitalize={
                      FIELD_DEFINITIONS[confirmMeta.field]?.autoCapitalize || 'none'
                    }
                    autoCorrect={false}
                    value={confirmValue}
                    onChangeText={(text) => {
                      setConfirmValue(text);
                      if (fieldErrors.__confirm) {
                        setFieldErrors((prev) => {
                          const next = { ...prev };
                          delete next.__confirm;
                          return next;
                        });
                      }
                    }}
                  />
                </View>
                {fieldErrors.__confirm ? (
                  <Text style={styles.errorText}>{fieldErrors.__confirm}</Text>
                ) : null}
              </View>
            )}
          </ScrollView>

          <TouchableOpacity
            style={[styles.greenBtn, isSubmitting && styles.disabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
            activeOpacity={0.85}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.greenBtnText}>
                {isEditing ? titleMeta.ctaUpdate : titleMeta.ctaAdd}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    backdropArea: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    dismissZone: {
      flex: 1,
    },
    closeBtnRow: {
      alignItems: 'flex-end',
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
    floatingCloseBtn: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: colors.bgCard,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    floatingCloseX: {
      color: colors.textPrimary,
      fontSize: 15,
      fontWeight: '700',
    },
    sheet: {
      backgroundColor: colors.bgSheet,
      borderTopLeftRadius: 22,
      borderTopRightRadius: 22,
      paddingHorizontal: 18,
      paddingTop: 10,
      paddingBottom: 22,
      maxHeight: '82%',
      borderTopWidth: 1,
      borderColor: colors.borderSubtle,
    },
    dragHandle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.borderStrong,
      alignSelf: 'center',
      marginBottom: 14,
    },
    sheetHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    sheetTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    errorBanner: {
      backgroundColor: 'rgba(239, 68, 68, 0.14)',
      borderWidth: 1,
      borderColor: 'rgba(239, 68, 68, 0.45)',
      borderRadius: 10,
      padding: 10,
      marginBottom: 12,
    },
    errorBannerText: {
      color: colors.accentDangerText,
      fontSize: 13,
    },
    formScroll: {
      maxHeight: 360,
    },
    inputWrapper: {
      marginBottom: 12,
    },
    floatingLabel: {
      fontSize: 11,
      fontWeight: '700',
      color: colors.accentBlueBright,
      marginLeft: 36,
      marginBottom: -7,
      zIndex: 2,
      backgroundColor: colors.bgSheet,
      alignSelf: 'flex-start',
      paddingHorizontal: 4,
    },
    inputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: colors.bgInput,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      paddingHorizontal: 12,
      minHeight: 48,
    },
    inputBoxError: {
      borderColor: colors.accentDanger,
    },
    textInput: {
      flex: 1,
      color: colors.textPrimary,
      fontSize: 14,
      paddingVertical: 10,
    },
    errorText: {
      color: colors.accentDangerText,
      fontSize: 12,
      marginTop: 4,
      marginLeft: 4,
    },
    greenBtn: {
      marginTop: 8,
      backgroundColor: colors.accentGreen,
      borderRadius: 10,
      paddingVertical: 14,
      alignItems: 'center',
    },
    greenBtnText: {
      color: '#ffffff',
      fontSize: 15,
      fontWeight: '700',
    },
    disabled: {
      opacity: 0.65,
    },
  });
