# TaskPlanet Pay — Android App (React Native CLI)

Minimal, mobile-first Android app built with **React Native CLI** (JavaScript, no Expo, no NativeWind) for managing multiple payout methods (**Bank**, **USDT**, **UPI**, **Paytm**, **PayPal**) with encrypted JWT storage via `react-native-keychain` and Light/Dark theme support (Light default).

## Screenshots

| Login | Manage Payment | Profile Menu |
| :---: | :---: | :---: |
| <img src="./assets/Screenshot%202026-12-30%20at%201.27.25%E2%80%AFAM.png" width="240" alt="Login Screen" /> | <img src="./assets/Screenshot%202026-12-30%20at%201.28.36%E2%80%AFAM.png" width="240" alt="Manage Payment Screen" /> | <img src="./assets/Screenshot%202026-12-30%20at%201.28.50%E2%80%AFAM.png" width="240" alt="Profile Dropdown Menu" /> |

## Features
- **Auth**: Register, Login, Logout with JWT stored securely in Android Keystore via `react-native-keychain`.
- **Payment Methods**: Add, view, edit, and delete multiple **Bank**, **USDT**, **UPI**, **Paytm**, and **PayPal** accounts with per-type format validation and confirmation before delete.
- **UI/UX**: TaskPlanet-inspired Light (default) & Dark themes, vector brand icons (`react-native-svg`), bottom-sheet Add/Update & Delete Confirmation modals, and profile menu.
- **Single API Config**: Backend base URL configured in [`src/config/api.js`](src/config/api.js).

## Quick Setup
1. **Requirements**: Node.js `>= 22.11.0` (`nvm use`), JDK 21, Android SDK (`ANDROID_HOME`).
2. **Install**:
   ```bash
   nvm use
   npm install
   ```
3. **Configure API URL** in [`src/config/api.js`](src/config/api.js):
   - Production: `https://user-bank-info-backend.onrender.com/api`
   - Android Emulator (local backend): `http://10.0.2.2:5001/api`
   - Physical Device over USB (`adb reverse tcp:5001 tcp:5001`): `http://localhost:5001/api`

## Run on Emulator / Physical Device
```bash
# Emulator or USB-connected Android device (USB Debugging enabled)
npm run android
```

## Build Release APK
```bash
cd android
./gradlew assembleRelease
```
Output APK: `android/app/build/outputs/apk/release/app-release.apk`

Install on device/emulator:
```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```
