import React, { useMemo, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ProfileModal({ visible, user, onClose, onLogout }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [showUserInfo, setShowUserInfo] = useState(false);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.dismiss} activeOpacity={1} onPress={onClose} />

        <View style={styles.dropdown}>
          {showUserInfo && (
            <View style={styles.userInfoHeader}>
              <Text style={styles.userName}>@{user?.username || 'user'}</Text>
              <Text style={styles.userEmail}>{user?.email || ''}</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setShowUserInfo((prev) => !prev)}
          >
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>👤</Text>
              <Text style={styles.menuText}>My Profile</Text>
            </View>
            <View style={styles.promoRow}>
              <View style={styles.promoBadge}>
                <Text style={styles.promoText}>Get 1300 ★</Text>
              </View>
              <Text style={styles.freeText}>Free</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>🔔</Text>
              <Text style={styles.menuText}>Notifications</Text>
            </View>
            <View style={styles.notifBadge}>
              <Text style={styles.notifText}>1</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>🎧</Text>
              <Text style={styles.menuText}>Help and Support</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={[styles.menuIcon, styles.orangeText]}>💬</Text>
              <Text style={[styles.menuText, styles.orangeText]}>Chat with US</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>🗯</Text>
              <Text style={styles.menuText}>Feedback</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>?</Text>
              <Text style={styles.menuText}>FAQ</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>ⓘ</Text>
              <Text style={styles.menuText}>About</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={onClose}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>⊞</Text>
              <Text style={styles.menuText}>Platform Listing</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              onClose();
              onLogout();
            }}
          >
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>↪</Text>
              <Text style={styles.menuText}>Sign Out</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(15, 23, 42, 0.25)',
      alignItems: 'flex-end',
      paddingTop: 58,
      paddingRight: 14,
    },
    dismiss: {
      ...StyleSheet.absoluteFillObject,
    },
    dropdown: {
      width: 252,
      backgroundColor: colors.bgCard,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.borderSubtle,
      paddingVertical: 6,
      elevation: 10,
    },
    userInfoHeader: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.borderSubtle,
      marginBottom: 4,
    },
    userName: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.textPrimary,
    },
    userEmail: {
      fontSize: 11,
      color: colors.textSecondary,
      marginTop: 2,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    menuLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    menuIcon: {
      width: 18,
      textAlign: 'center',
      fontSize: 14,
      color: colors.textSecondary,
    },
    menuText: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.textPrimary,
    },
    orangeText: {
      color: '#f97316',
    },
    promoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
    },
    promoBadge: {
      backgroundColor: '#1d63f5',
      paddingHorizontal: 6,
      paddingVertical: 3,
      borderRadius: 6,
    },
    promoText: {
      color: '#ffffff',
      fontSize: 10,
      fontWeight: '700',
    },
    freeText: {
      color: '#1d63f5',
      fontSize: 11,
      fontWeight: '600',
    },
    notifBadge: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: '#ef4444',
      alignItems: 'center',
      justifyContent: 'center',
    },
    notifText: {
      color: '#ffffff',
      fontSize: 11,
      fontWeight: '700',
    },
    divider: {
      height: 1,
      backgroundColor: colors.borderSubtle,
      marginHorizontal: 12,
      marginVertical: 4,
    },
  });
