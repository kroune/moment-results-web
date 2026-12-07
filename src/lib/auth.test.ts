import { describe, expect, it } from 'vitest';
import { ACCESS_KEY_STORAGE_KEY, clearAccessKey, initializeAuth, saveAccessKey, type KeyStorage } from './auth';

function memoryStorage(initial: string | null = null): KeyStorage & { value: string | null } {
  return {
    value: initial,
    getItem() { return this.value; },
    setItem(_key, value) { this.value = value; },
    removeItem() { this.value = null; },
  };
}

describe('synchronous auth initialization', () => {
  it('starts in checking state when a key already exists', () => {
    expect(initializeAuth(memoryStorage('synthetic-key'))).toEqual({ status: 'checking', key: 'synthetic-key' });
  });

  it('shows auth immediately when no usable key exists', () => {
    expect(initializeAuth(memoryStorage())).toEqual({ status: 'anonymous', key: null });
    expect(initializeAuth(memoryStorage('   '))).toEqual({ status: 'anonymous', key: null });
  });

  it('survives blocked localStorage and only persists through explicit save', () => {
    const blocked: KeyStorage = {
      getItem() { throw new Error('blocked'); },
      setItem() { throw new Error('blocked'); },
      removeItem() { throw new Error('blocked'); },
    };
    expect(initializeAuth(blocked)).toEqual({ status: 'anonymous', key: null });
    expect(() => saveAccessKey(blocked, 'synthetic-key')).not.toThrow();
    expect(() => clearAccessKey(blocked)).not.toThrow();
  });

  it('saves and clears the namespaced key', () => {
    const storage = memoryStorage();
    saveAccessKey(storage, 'synthetic-key');
    expect(storage.value).toBe('synthetic-key');
    expect(ACCESS_KEY_STORAGE_KEY).toContain('moment-results');
    clearAccessKey(storage);
    expect(storage.value).toBeNull();
  });
});
