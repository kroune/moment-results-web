import { useState, type FormEvent } from 'react';
import { Icon } from './Icon';

export function Brand() {
  return <a className="brand" href="#/participants" aria-label="Моменты — к списку участников">Моменты</a>;
}

export function LoadingScreen() {
  return <main className="center-screen" aria-busy="true" aria-label="Загрузка">
    <span className="loading-indicator" aria-hidden="true"><span /></span>
  </main>;
}

interface AuthScreenProps {
  error: string;
  busy: boolean;
  onSubmit: (key: string) => void;
}

export function AuthScreen({ error, busy, onSubmit }: AuthScreenProps) {
  const [key, setKey] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    const trimmed = key.trim();
    if (trimmed && !busy) onSubmit(trimmed);
  }

  return <main className="auth-page">
    <form className="auth-form" onSubmit={submit} aria-label="Вход">
      {error && <div className="alert" role="alert"><Icon name="alert" /><span>{error}</span></div>}
      <div className="auth-field">
        <label className="sr-only" htmlFor="access-key">Ключ доступа</label>
        <input
          id="access-key"
          className="text-input key-input"
          type="password"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          placeholder="Ключ"
          autoComplete="current-password"
          spellCheck={false}
          required
          autoFocus
        />
        <button className="button primary auth-submit" type="submit" disabled={busy || !key.trim()}>
          {busy ? <><span className="button-spinner" /><span className="sr-only">Проверяем…</span></> : 'Войти'}
        </button>
      </div>
    </form>
  </main>;
}

interface ConnectionErrorProps {
  message: string;
  onRetry: () => void;
  onLogout: () => void;
}

export function ConnectionErrorScreen({ message, onRetry, onLogout }: ConnectionErrorProps) {
  return <main className="center-screen">
    <div className="center-content">
      <h1>Не удалось загрузить данные</h1>
      <p className="muted error-copy" role="alert">{message}</p>
      <div className="button-row centered">
        <button className="button primary" onClick={onRetry}>Повторить</button>
        <button className="button secondary" onClick={onLogout}>Другой ключ</button>
      </div>
    </div>
  </main>;
}
