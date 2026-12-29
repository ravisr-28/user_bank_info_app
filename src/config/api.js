/**
 * Central API configuration for the Android mobile app.
 *
 * Local development options:
 * - Android Emulator (default): http://10.0.2.2:5001/api
 * - Physical Android device over USB (with `adb reverse tcp:5001 tcp:5001`):
 *     http://localhost:5001/api
 * - Physical device on same Wi-Fi: http://<YOUR_LAN_IP>:5001/api
 * - Production (Vercel): https://your-backend.vercel.app/api
 */
export const API_BASE_URL = 'https://user-bank-info-backend.onrender.com/api';

export const KEYCHAIN_SERVICE = 'com.taskplanetpay.jwt';
