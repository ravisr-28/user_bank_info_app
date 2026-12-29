import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { validateRegister } from '../utils/validators';

export function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async () => {
    setServerError('');
    const validation = validateRegister(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    try {
      await register(validation.sanitized);
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      setServerError(err.message || 'Unable to register account');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <View style={styles.brandRow}>
              <View style={styles.logoMark}>
                <Text style={styles.logoText}>TP</Text>
              </View>
              <View>
                <Text style={styles.brandTitle}>TaskPlanet Pay</Text>
                <Text style={styles.brandSub}>Manage Payment Information</Text>
              </View>
            </View>

            <Text style={styles.heading}>Create account</Text>
            <Text style={styles.subheading}>
              Save Bank, Paytm, UPI, PayPal &amp; USDT payout details
            </Text>

            {serverError ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorBannerText}>{serverError}</Text>
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={[styles.input, errors.username && styles.inputError]}
                placeholder="e.g. rahul_dev"
                placeholderTextColor={colors.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                value={form.username}
                onChangeText={(text) => handleChange('username', text)}
              />
              {errors.username ? (
                <Text style={styles.errorText}>{errors.username}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="you@example.com"
                placeholderTextColor={colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={form.email}
                onChangeText={(text) => handleChange('email', text)}
              />
              {errors.email ? (
                <Text style={styles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  style={[
                    styles.input,
                    styles.passwordInput,
                    errors.password && styles.inputError,
                  ]}
                  placeholder="At least 6 characters"
                  placeholderTextColor={colors.textMuted}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  value={form.password}
                  onChangeText={(text) => handleChange('password', text)}
                />
                <TouchableOpacity
                  style={styles.showBtn}
                  onPress={() => setShowPassword((prev) => !prev)}
                >
                  <Text style={styles.showBtnText}>
                    {showPassword ? 'Hide' : 'Show'}
                  </Text>
                </TouchableOpacity>
              </View>
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            <TouchableOpacity
              style={[styles.submitBtn, isSubmitting && styles.disabled]}
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.85}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitText}>Create Account</Text>
              )}
            </TouchableOpacity>

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.switchLink}>Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.bgPrimary,
    },
    flex: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 16,
    },
    card: {
      backgroundColor: colors.bgCard,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 20,
      padding: 22,
    },
    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: 20,
    },
    logoMark: {
      width: 42,
      height: 42,
      borderRadius: 13,
      backgroundColor: colors.accentBlue,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '800',
    },
    brandTitle: {
      fontSize: 18,
      fontWeight: '800',
      color: colors.textPrimary,
    },
    brandSub: {
      fontSize: 12,
      color: colors.textSecondary,
      marginTop: 2,
    },
    heading: {
      fontSize: 22,
      fontWeight: '800',
      color: colors.textPrimary,
      marginBottom: 4,
    },
    subheading: {
      fontSize: 13,
      color: colors.textSecondary,
      marginBottom: 20,
    },
    errorBanner: {
      backgroundColor: 'rgba(239, 68, 68, 0.12)',
      borderWidth: 1,
      borderColor: 'rgba(239, 68, 68, 0.4)',
      borderRadius: 12,
      padding: 12,
      marginBottom: 16,
    },
    errorBannerText: {
      color: colors.accentDangerText,
      fontSize: 13,
    },
    fieldGroup: {
      marginBottom: 14,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: colors.textPrimary,
      marginBottom: 6,
    },
    input: {
      backgroundColor: colors.bgInput,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      color: colors.textPrimary,
      fontSize: 14,
    },
    inputError: {
      borderColor: colors.accentDanger,
    },
    passwordWrap: {
      position: 'relative',
      justifyContent: 'center',
    },
    passwordInput: {
      paddingRight: 60,
    },
    showBtn: {
      position: 'absolute',
      right: 14,
    },
    showBtnText: {
      fontSize: 12,
      fontWeight: '700',
      color: colors.accentBlueBright,
    },
    errorText: {
      color: colors.accentDangerText,
      fontSize: 12,
      marginTop: 5,
    },
    submitBtn: {
      marginTop: 8,
      backgroundColor: colors.accentBlue,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: 'center',
    },
    submitText: {
      color: '#fff',
      fontSize: 15,
      fontWeight: '700',
    },
    disabled: {
      opacity: 0.6,
    },
    switchRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 18,
    },
    switchText: {
      color: colors.textSecondary,
      fontSize: 13,
    },
    switchLink: {
      color: colors.accentBlueBright,
      fontSize: 13,
      fontWeight: '700',
    },
  });
