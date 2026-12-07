import { useCallback, useEffect, useState } from 'react';
import type { Snapshot } from './types';
import { clearAccessKey, saveAccessKey, type AuthInitialization } from './lib/auth';
import { fetchSnapshot, SnapshotRequestError } from './lib/api';
import { AuthScreen, ConnectionErrorScreen, LoadingScreen } from './components/Screens';
import { ResultsApp } from './components/ResultsApp';

type AuthState = AuthInitialization | { status: 'authenticated'; key: string } | { status: 'connection-error'; key: string };

export default function App({ initialAuth }: { initialAuth: AuthInitialization }) {
  const [auth, setAuth] = useState<AuthState>(initialAuth);
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const authenticate = useCallback(async (key: string, savedKey: boolean) => {
    setError('');
    if (savedKey) setAuth({ status: 'checking', key });
    else setBusy(true);
    try {
      const result = await fetchSnapshot(key);
      // Persistence happens only after the API accepted the key and returned valid data.
      saveAccessKey(window.localStorage, key);
      setSnapshot(result);
      setAuth({ status: 'authenticated', key });
    } catch (requestError) {
      const known = requestError instanceof SnapshotRequestError;
      const message = known ? requestError.message : 'Произошла непредвиденная ошибка. Попробуйте ещё раз.';
      if (known && requestError.kind === 'invalid-key') {
        clearAccessKey(window.localStorage);
        setSnapshot(null);
        setAuth({ status: 'anonymous', key: null });
        setError('Ключ недействителен или больше не имеет доступа. Проверьте ключ у организаторов.');
      } else if (savedKey) {
        setAuth({ status: 'connection-error', key });
        setError(message);
      } else {
        setAuth({ status: 'anonymous', key: null });
        setError(message);
      }
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (initialAuth.status === 'checking') void authenticate(initialAuth.key, true);
  }, [authenticate, initialAuth]);

  function logout() {
    clearAccessKey(window.localStorage);
    setSnapshot(null);
    setError('');
    setAuth({ status: 'anonymous', key: null });
    window.location.hash = '#/participants';
  }

  if (auth.status === 'checking') return <LoadingScreen />;
  if (auth.status === 'connection-error') return <ConnectionErrorScreen message={error} onRetry={() => void authenticate(auth.key, true)} onLogout={logout} />;
  if (auth.status === 'authenticated' && snapshot) return <ResultsApp snapshot={snapshot} onLogout={logout} />;
  return <AuthScreen error={error} busy={busy} onSubmit={(key) => void authenticate(key, false)} />;
}
