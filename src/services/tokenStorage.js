import * as Keychain from 'react-native-keychain';
import { KEYCHAIN_SERVICE } from '../config/api';

export async function saveAuthToken(token) {
  if (!token) return;
  await Keychain.setGenericPassword('jwt', token, {
    service: KEYCHAIN_SERVICE,
  });
}

export async function getAuthToken() {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: KEYCHAIN_SERVICE,
    });
    if (credentials && credentials.password) {
      return credentials.password;
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearAuthToken() {
  try {
    await Keychain.resetGenericPassword({
      service: KEYCHAIN_SERVICE,
    });
  } catch {
    // Ignore reset failure if no entry exists
  }
}
