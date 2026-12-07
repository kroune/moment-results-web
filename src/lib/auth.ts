export const ACCESS_KEY_STORAGE_KEY = 'moment-results.access-key.v1';

export interface KeyStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type AuthInitialization =
  | { status: 'anonymous'; key: null }
  | { status: 'checking'; key: string };

export function initializeAuth(storage: KeyStorage): AuthInitialization {
  try {
    const key = storage.getItem(ACCESS_KEY_STORAGE_KEY)?.trim();
    return key ? { status: 'checking', key } : { status: 'anonymous', key: null };
  } catch {
    return { status: 'anonymous', key: null };
  }
}

export function saveAccessKey(storage: KeyStorage, key: string): void {
  try {
    storage.setItem(ACCESS_KEY_STORAGE_KEY, key);
  } catch {
    // The key still works for this session if persistent storage is unavailable.
  }
}

export function clearAccessKey(storage: KeyStorage): void {
  try {
    storage.removeItem(ACCESS_KEY_STORAGE_KEY);
  } catch {
    // Storage can be disabled by browser privacy settings.
  }
}
