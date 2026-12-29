import React, { useCallback, useMemo, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  createPayment,
  deletePayment,
  getMyPayments,
  updatePayment,
} from '../services/paymentService';
import { BottomNavVectorIcon, PaymentBrandIcon } from '../components/PaymentBrandIcon';
import { PaymentCard } from '../components/PaymentCard';
import { PaymentBottomSheet } from '../components/PaymentBottomSheet';
import { ConfirmModal } from '../components/ConfirmModal';
import { ProfileModal } from '../components/ProfileModal';
import { ErrorState, LoadingState } from '../components/StateFeedback';

const PAYMENT_OPTION_PILLS = [
  { type: 'Bank', label: 'Bank' },
  { type: 'USDT', label: 'USDT' },
  { type: 'UPI', label: 'UPI' },
  { type: 'Paytm', label: 'Paytm' },
  { type: 'PayPal', label: 'PayPal' },
];

const DISCLAIMER_ITEMS = [
  '1. Use only a bank account that matches your profile name.',
  '2. Do not link the same bank account to multiple Task Planet accounts.',
  '3. Fraudulent activity may result in account blocking.',
];

const BOTTOM_TABS = [
  { key: 'Home', label: 'Home' },
  { key: 'Tasks', label: 'Tasks' },
  { key: 'Social', label: 'Social' },
  { key: 'LeaderBoard', label: 'Leader Board' },
  { key: 'Chat', label: 'Chat' },
];

export function ManagePaymentsScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const [sheetVisible, setSheetVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('Bank');
  const [editingPayment, setEditingPayment] = useState(null);

  const [deletingPayment, setDeletingPayment] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const loadPayments = useCallback(async (refresh = false) => {
    if (refresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError('');
    try {
      const data = await getMyPayments();
      setPayments(data.payments || []);
    } catch (err) {
      setError(err.message || 'Unable to load payment methods.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadPayments(false);
    }, [loadPayments])
  );

  const handleOpenAdd = (type) => {
    setEditingPayment(null);
    setSelectedType(type);
    setSheetVisible(true);
  };

  const handleOpenEdit = (payment) => {
    setEditingPayment(payment);
    setSelectedType(payment.paymentType);
    setSheetVisible(true);
  };

  const handleSavePayment = async (payload) => {
    if (editingPayment) {
      const data = await updatePayment(editingPayment._id, payload);
      setPayments((prev) =>
        prev.map((item) =>
          item._id === editingPayment._id ? data.payment : item
        )
      );
    } else {
      const data = await createPayment(payload);
      setPayments((prev) => [data.payment, ...prev]);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPayment) return;
    setIsDeleting(true);
    try {
      await deletePayment(deletingPayment._id);
      setPayments((prev) =>
        prev.filter((item) => item._id !== deletingPayment._id)
      );
      setDeletingPayment(null);
    } catch (err) {
      setError(err.message || 'Failed to delete payment method.');
      setDeletingPayment(null);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top App Bar matching TaskPlanet */}
      <View style={styles.topBar}>
        <Text style={styles.topTitle} numberOfLines={1}>
          My Payment ...
        </Text>

        <View style={styles.topRightGroup}>
          <View style={styles.pointsChip}>
            <Text style={styles.pointsNum}>50</Text>
            <View style={styles.starBadge}>
              <Text style={styles.starText}>★</Text>
            </View>
          </View>

          <View style={styles.walletChip}>
            <Text style={styles.walletText}>₹0.00</Text>
          </View>

          <TouchableOpacity
            onPress={toggleTheme}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            accessibilityLabel={
              isDark ? 'Switch to light mode' : 'Switch to dark mode'
            }
          >
            <Text style={styles.moonIcon}>{isDark ? '☀' : '☾'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.avatarRing}
            onPress={() => setProfileOpen(true)}
            accessibilityLabel="Open profile menu"
          >
            <View style={styles.avatarPercentBadge}>
              <Text style={styles.avatarPercentText}>22%</Text>
            </View>
            <View style={styles.avatarInner}>
              <Text style={styles.avatarInitial}>
                {(user?.username || 'U').charAt(0).toUpperCase()}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => loadPayments(true)}
            tintColor={colors.accentBlueBright}
          />
        }
      >
        {/* Add Payment Options Pill Grid */}
        <Text style={styles.sectionHeading}>Add Payment Options</Text>

        <View style={styles.optionsGrid}>
          {PAYMENT_OPTION_PILLS.map((opt) => (
            <TouchableOpacity
              key={opt.type}
              style={styles.optionPill}
              onPress={() => handleOpenAdd(opt.type)}
              activeOpacity={0.8}
            >
              <PaymentBrandIcon type={opt.type} size={22} />
              <Text style={styles.optionLabel}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Saved Payment Accounts List */}
        {isLoading ? (
          <LoadingState label="Loading saved payment accounts..." />
        ) : error ? (
          <ErrorState message={error} onRetry={() => loadPayments(false)} />
        ) : payments.length === 0 ? (
          <View style={styles.emptyNotice}>
            <Text style={styles.emptyTitle}>No payment options added yet</Text>
            <Text style={styles.emptySub}>
              Tap any option above (Bank, USDT, UPI, Paytm, or PayPal) to add your payout account.
            </Text>
          </View>
        ) : (
          <View style={styles.cardsContainer}>
            {payments.map((payment) => (
              <PaymentCard
                key={payment._id}
                payment={payment}
                onEdit={handleOpenEdit}
                onDelete={setDeletingPayment}
              />
            ))}
          </View>
        )}

        {/* Disclaimer Header & Box */}
        <View style={styles.disclaimerHeader}>
          <Text style={styles.bulbIcon}>💡</Text>
          <Text style={styles.disclaimerTitle}>Disclaimer</Text>
        </View>

        <View style={styles.disclaimerCard}>
          {DISCLAIMER_ITEMS.map((line, index) => (
            <View
              key={line}
              style={[
                styles.disclaimerRow,
                index < DISCLAIMER_ITEMS.length - 1 && styles.disclaimerRowBorder,
              ]}
            >
              <Text style={styles.disclaimerText}>{line}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar (non-Home tabs disabled) */}
      <View style={styles.bottomNav}>
        {BOTTOM_TABS.map((tab) => {
          const isActive = tab.key === 'Home';
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.navItem}
              disabled={!isActive}
              activeOpacity={1}
            >
              <BottomNavVectorIcon
                tab={tab.key}
                color={isActive ? colors.textBottomNavActive : colors.textBottomNav}
                size={19}
              />
              <Text
                style={[styles.navLabel, isActive && styles.navTextActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <PaymentBottomSheet
        visible={sheetVisible}
        paymentType={selectedType}
        initialPayment={editingPayment}
        onClose={() => setSheetVisible(false)}
        onSubmit={handleSavePayment}
      />

      <ConfirmModal
        visible={Boolean(deletingPayment)}
        payment={deletingPayment}
        isLoading={isDeleting}
        onCancel={() => setDeletingPayment(null)}
        onConfirm={handleConfirmDelete}
      />

      <ProfileModal
        visible={profileOpen}
        user={user}
        onClose={() => setProfileOpen(false)}
        onLogout={logout}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.bgPrimary,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      paddingVertical: 10,
      backgroundColor: colors.bgPrimary,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    topTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.textPrimary,
      flexShrink: 1,
    },
    topRightGroup: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    pointsChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: colors.bgChipPoints,
      borderRadius: 999,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    pointsNum: {
      color: '#ef4444',
      fontSize: 12,
      fontWeight: '800',
    },
    starBadge: {
      width: 17,
      height: 17,
      borderRadius: 9,
      backgroundColor: '#eab308',
      alignItems: 'center',
      justifyContent: 'center',
    },
    starText: {
      color: '#ffffff',
      fontSize: 10,
      fontWeight: '900',
    },
    walletChip: {
      backgroundColor: colors.bgChipWallet,
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
    },
    walletText: {
      color: '#16a34a',
      fontSize: 12,
      fontWeight: '700',
    },
    moonIcon: {
      color: colors.moonColor,
      fontSize: 19,
      fontWeight: '700',
    },
    avatarRing: {
      width: 38,
      height: 38,
      borderRadius: 19,
      borderWidth: 2,
      borderColor: '#22c55e',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    avatarPercentBadge: {
      position: 'absolute',
      top: -6,
      backgroundColor: '#16a34a',
      paddingHorizontal: 4,
      borderRadius: 6,
      zIndex: 2,
    },
    avatarPercentText: {
      color: '#ffffff',
      fontSize: 8,
      fontWeight: '800',
    },
    avatarInner: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: '#2563eb',
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitial: {
      color: '#ffffff',
      fontSize: 13,
      fontWeight: '800',
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 14,
      paddingTop: 14,
      paddingBottom: 24,
    },
    sectionHeading: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.textPrimary,
      textAlign: 'center',
      marginBottom: 14,
    },
    optionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 10,
      marginBottom: 20,
    },
    optionPill: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      backgroundColor: colors.bgPill,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 999,
      paddingHorizontal: 14,
      paddingVertical: 9,
      minWidth: '30%',
    },
    optionLabel: {
      color: colors.textPrimary,
      fontSize: 13,
      fontWeight: '600',
    },
    cardsContainer: {
      marginBottom: 6,
    },
    emptyNotice: {
      backgroundColor: colors.bgCard,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      borderRadius: 14,
      padding: 18,
      alignItems: 'center',
      marginBottom: 18,
    },
    emptyTitle: {
      color: colors.textPrimary,
      fontSize: 14,
      fontWeight: '700',
      marginBottom: 4,
    },
    emptySub: {
      color: colors.textSecondary,
      fontSize: 12,
      textAlign: 'center',
      lineHeight: 18,
    },
    disclaimerHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
      marginBottom: 8,
    },
    bulbIcon: {
      fontSize: 16,
    },
    disclaimerTitle: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    disclaimerCard: {
      backgroundColor: colors.bgDisclaimer,
      borderWidth: 1,
      borderColor: colors.borderDisclaimer,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 4,
    },
    disclaimerRow: {
      paddingVertical: 10,
    },
    disclaimerRowBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
    },
    disclaimerText: {
      fontSize: 13,
      lineHeight: 19,
      color: colors.textPrimary,
    },
    bottomNav: {
      flexDirection: 'row',
      backgroundColor: colors.bgBottomNav,
      borderTopWidth: 1,
      borderTopColor: colors.borderSubtle,
      paddingVertical: 8,
      paddingHorizontal: 6,
    },
    navItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
    },
    navIcon: {
      fontSize: 17,
      color: colors.textBottomNav,
    },
    navLabel: {
      fontSize: 10,
      fontWeight: '600',
      color: colors.textBottomNav,
    },
    navTextActive: {
      color: colors.textBottomNavActive,
    },
  });
