# TaskPlanet Pay — Mobile App (React Native CLI, Android Only)

React Native CLI Android application (JavaScript, no Expo, no NativeWind) implementing the TaskPlanet-inspired **Manage Payment** user experience with JWT persistence via `react-native-keychain` and React Navigation.

## Tech Stack
- React Native CLI `0.89.1` (Android only, JavaScript)
- React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
- `react-native-keychain` for encrypted JWT storage
- `react-native-screens` & `react-native-safe-area-context`
- React Native `StyleSheet` (dark TaskPlanet theme)

## Project Structure

```
mobile/
├── android/                          # Native Android Gradle project
├── src/
│   ├── config/api.js                 # Single API base URL & Keychain service config
│   ├── context/AuthContext.js        # Session hydration, login, register, logout
│   ├── navigation/AppNavigator.js    # Auth & App stacks (React Navigation)
│   ├── services/
│   │   ├── apiClient.js              # Fetch wrapper attaching Keychain JWT
│   │   ├── authService.js
│   │   ├── paymentService.js
│   │   └── tokenStorage.js           # react-native-keychain wrapper
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   └── ManagePaymentsScreen.js   # Payment options, cards, bottom sheet & delete modal
│   ├── components/
│   │   ├── ConfirmModal.js
│   │   ├── PaymentBottomSheet.js     # Dynamic Add/Update bottom sheet per paymentType
│   │   ├── PaymentBrandIcon.js
│   │   ├── PaymentCard.js
│   │   ├── ProfileModal.js
│   │   └── StateFeedback.js
│   ├── theme/colors.js
│   └── utils/validators.js           # Client-side validation for auth & all 5 types
├── __tests__/validators.test.js
├── App.js
├── .nvmrc                            # Node 22
└── package.json
```

## Prerequisites
- **Node.js** `>= 22.11.0` (run `nvm use` in `/mobile` to switch to Node 22)
- **JDK 17 or JDK 21** (`JAVA_HOME` configured)
- **Android Studio** + **Android SDK** (`ANDROID_HOME=$HOME/Library/Android/sdk`)
- `platform-tools` (`adb`) in your `PATH`

## Setup

1. Switch to Node 22 and install dependencies:
   ```bash
   cd mobile
   nvm use
   npm install
   ```

2. Configure the API URL in **one file** ([src/config/api.js](src/config/api.js)):
   - Android Emulator: `http://10.0.2.2:5000/api` (default)
   - Physical Android device via USB: `http://localhost:5000/api` (after running `adb reverse tcp:5000 tcp:5000`)
   - Production Vercel backend: `https://your-backend.vercel.app/api`

3. Run unit tests & lint:
   ```bash
   npm test
   npm run lint
   ```

## Running on an Android Emulator or Physical Device

### Option A: Physical Android Device (USB)
1. On your Android phone, enable **Developer Options** → **USB Debugging**.
2. Connect the phone via USB and verify it is recognized:
   ```bash
   adb devices
   ```
3. If testing against your local backend on port `5000`, forward both Metro (`8081`) and backend (`5000`) ports:
   ```bash
   adb reverse tcp:8081 tcp:8081
   adb reverse tcp:5000 tcp:5000
   ```
   And set `API_BASE_URL = 'http://localhost:5000/api'` in `src/config/api.js`.
4. Start Metro and run the app:
   ```bash
   npm start
   # in a second terminal:
   npm run android
   ```

### Option B: Android Emulator
1. Launch an Android Virtual Device (AVD) from Android Studio.
2. Keep `API_BASE_URL = 'http://10.0.2.2:5000/api'` in `src/config/api.js`.
3. Run:
   ```bash
   npm run android
   ```

## Building a Release APK

1. Point `API_BASE_URL` in `src/config/api.js` to your live HTTPS Vercel backend URL (release builds disallow plain HTTP cleartext traffic by default).
2. Generate a signing keystore (one-time) inside `android/app/`:
   ```bash
   keytool -genkeypair -v -storetype PKCS12 \
     -keystore android/app/my-upload-key.keystore \
     -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
   ```
3. Configure signing credentials in `android/gradle.properties` (do not commit passwords/keystore to Git) and wire `signingConfigs.release` in `android/app/build.gradle`:
   ```groovy
   MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
   MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
   MYAPP_UPLOAD_STORE_PASSWORD=*****
   MYAPP_UPLOAD_KEY_PASSWORD=*****
   ```
4. Build the release APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
5. Locate your installable APK at:
   ```
   android/app/build/outputs/apk/release/app-release.apk
   ```
6. Install on a connected device to test:
   ```bash
   adb install android/app/build/outputs/apk/release/app-release.apk
   ```
