import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';

export function PaymentBrandIcon({ type, size = 22 }) {
  const { isDark } = useTheme();

  switch (type) {
    case 'Bank':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M12 3L2.5 8.2V10H21.5V8.2L12 3Z" fill="#e59b23" />
          <Rect x="4.5" y="11" width="2.4" height="7" rx="0.5" fill="#d97706" />
          <Rect x="8.8" y="11" width="2.4" height="7" rx="0.5" fill="#e59b23" />
          <Rect x="12.8" y="11" width="2.4" height="7" rx="0.5" fill="#d97706" />
          <Rect x="17.1" y="11" width="2.4" height="7" rx="0.5" fill="#e59b23" />
          <Rect x="2.5" y="18.8" width="19" height="2.4" rx="0.8" fill="#b45309" />
        </Svg>
      );

    case 'USDT':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="10.5" fill="#1ba27a" />
          <Path
            d="M7.2 7.2H16.8V9.4H13.2V11.1C15.5 11.25 17.2 11.78 17.2 12.42C17.2 13.06 15.5 13.59 13.2 13.74V17.6H10.8V13.74C8.5 13.59 6.8 13.06 6.8 12.42C6.8 11.78 8.5 11.25 10.8 11.1V9.4H7.2V7.2ZM12 13.22C14.3 13.22 15.9 12.85 15.9 12.42C15.9 11.99 14.3 11.62 12 11.62C9.7 11.62 8.1 11.99 8.1 12.42C8.1 12.85 9.7 13.22 12 13.22Z"
            fill="#ffffff"
          />
        </Svg>
      );

    case 'UPI':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path d="M9.5 3.5L16.5 12L6.5 20.5L9.5 3.5Z" fill="#098e44" />
          <Path d="M6 3.5L13 12L3 20.5L6 3.5Z" fill="#f37e20" />
        </Svg>
      );

    case 'Paytm':
      return (
        <View style={styles.paytmWrap}>
          <Text
            style={[
              styles.paytmText,
              isDark ? styles.paytmDarkText : styles.paytmLightText,
              {
                fontSize: Math.max(10, Math.round(size * 0.46)),
              },
            ]}
          >
            pay<Text style={styles.paytmCyan}>tm</Text>
          </Text>
        </View>
      );

    case 'PayPal':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M7.2 4.2H13.4C16.2 4.2 17.8 5.6 17.3 8.2C16.8 11 14.7 12.5 11.9 12.5H9.9L8.9 18.2H5.6L7.2 4.2Z"
            fill="#003087"
          />
          <Path
            d="M9.6 7.5H15C17.4 7.5 18.8 8.8 18.3 11.1C17.9 13.6 16 14.9 13.5 14.9H11.6L10.7 19.8H7.8L9.6 7.5Z"
            fill="#0079c1"
          />
        </Svg>
      );

    case 'confirm':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 2L14.6 3.7L17.6 3.5L19.1 6.2L21.7 7.8L21.3 10.8L22.6 13.5L20.6 15.8L20.4 18.8L17.5 19.9L15.6 22.2L12.7 21.4L9.8 22.5L7.8 20.3L4.8 19.6L4.3 16.6L2.1 14.6L3.2 11.8L2.5 8.8L4.9 7L6.1 4.2L9.1 4.1L12 2Z"
            fill="#84cc16"
          />
          <Path
            d="M8.5 12.2L10.9 14.6L15.8 9.6"
            stroke="#ffffff"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );

    case 'holder':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="8" r="4.2" fill="#fed7aa" />
          <Path
            d="M9 6.5C9.5 4.8 11 4.2 12.6 4.2C14.3 4.2 15.6 5.2 15.8 7C14.5 6.4 13.4 6.2 12 6.2C10.8 6.2 9.8 6.4 9 6.5Z"
            fill="#475569"
          />
          <Path
            d="M5 20.2C5.4 16.2 8.3 13.8 12 13.8C15.7 13.8 18.6 16.2 19 20.2H5Z"
            fill="#0284c7"
          />
        </Svg>
      );

    case 'account':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#3b82f6" />
          <Rect x="2.5" y="8" width="19" height="3" fill="#1e3a8a" />
          <Rect x="5" y="13.5" width="4.5" height="2.4" rx="0.6" fill="#bfdbfe" />
        </Svg>
      );

    case 'ifsc':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="3" y="4.5" width="2" height="15" fill="#475569" />
          <Rect x="6.2" y="4.5" width="1.2" height="15" fill="#64748b" />
          <Rect x="8.6" y="4.5" width="2.4" height="15" fill="#334155" />
          <Rect x="12.2" y="4.5" width="1.3" height="15" fill="#64748b" />
          <Rect x="14.7" y="4.5" width="2.3" height="15" fill="#475569" />
          <Rect x="18.2" y="4.5" width="1.2" height="15" fill="#64748b" />
          <Rect x="20.4" y="4.5" width="1.6" height="15" fill="#334155" />
        </Svg>
      );

    case 'branch':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.7 12 21.5 12 21.5C12 21.5 19 14.7 19 9.5C19 5.6 15.9 2.5 12 2.5Z"
            fill="#7c3aed"
          />
          <Circle cx="12" cy="9.5" r="2.8" fill="#ffffff" />
        </Svg>
      );

    default:
      return null;
  }
}

export function BottomNavVectorIcon({ tab, color, size = 19 }) {
  switch (tab) {
    case 'Home':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H14.5V14.5H9.5V21H4C3.45 21 3 20.55 3 20V10.5Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'Tasks':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x="5" y="4" width="14" height="17" rx="2" stroke={color} strokeWidth="1.8" />
          <Path d="M9 2.5H15V5.5H9V2.5Z" stroke={color} strokeWidth="1.6" />
          <Path
            d="M8.5 10.5L10.2 12.2L13.5 9M8.5 15.5L10.2 17.2L13.5 14"
            stroke={color}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'Social':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
          <Ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth="1.5" />
          <Path d="M3.5 9.5H20.5M3.5 14.5H20.5" stroke={color} strokeWidth="1.5" />
        </Svg>
      );
    case 'LeaderBoard':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 2L13.2 4.4L15.8 4.8L13.9 6.6L14.4 9.2L12 8L9.6 9.2L10.1 6.6L8.2 4.8L10.8 4.4L12 2Z"
            fill="#facc15"
          />
          <Rect x="3" y="13" width="5.5" height="8" rx="1" fill="#22c55e" />
          <Rect x="9.25" y="10" width="5.5" height="11" rx="1" fill="#f97316" />
          <Rect x="15.5" y="14.5" width="5.5" height="6.5" rx="1" fill="#16a34a" />
          <SvgText x="5.75" y="19" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="800">
            2
          </SvgText>
          <SvgText x="12" y="17.5" textAnchor="middle" fill="#fff" fontSize="6" fontWeight="800">
            1
          </SvgText>
          <SvgText x="18.25" y="19.5" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="800">
            3
          </SvgText>
        </Svg>
      );
    case 'Chat':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 3.5C6.9 3.5 3 7 3 11.4C3 13.7 4.1 15.8 5.9 17.2L4.8 20.8L8.8 19C9.8 19.3 10.9 19.4 12 19.4C17.1 19.4 21 15.8 21 11.4C21 7 17.1 3.5 12 3.5Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <Circle cx="8.5" cy="11.5" r="1.2" fill={color} />
          <Circle cx="12" cy="11.5" r="1.2" fill={color} />
          <Circle cx="15.5" cy="11.5" r="1.2" fill={color} />
        </Svg>
      );
    default:
      return null;
  }
}

const styles = StyleSheet.create({
  paytmWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  paytmText: {
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  paytmLightText: {
    color: '#002970',
  },
  paytmDarkText: {
    color: '#e2e8f0',
  },
  paytmCyan: {
    color: '#00baf2',
  },
});
