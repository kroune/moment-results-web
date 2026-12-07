import { useState, type FormEvent } from 'react';
import { Icon } from './Icon';

export function Brand() {
  return <a className="brand" href="#/participants" aria-label="Моменты — к списку участников">
    <span className="brand-mark" aria-hidden="true"><span /></span>
    <span><strong>Моменты</strong><small>результаты исследования</small></span>
  </a>;
}

export function LoadingScreen() {
  return <main className="center-screen" aria-busy="true" aria-live="polite">
    <div className="loading-emblem"><span /><span /><span /></div>
    <p className="eyebrow">Моменты</p>
    <h1>Проверяем доступ</h1>
    <p className="muted">Это займёт всего несколько секунд</p>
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

  return <main className="auth-layout">
    <section className="auth-story">
      <Brand />
      <div className="story-copy">
        <p className="eyebrow">Дневниковое исследование</p>
        <h1>Маленькие наблюдения.<br /><em>Большая картина.</em></h1>
        <p>Исследуйте записи участников, следите за ритмом дней и сохраняйте данные для дальнейшей работы.</p>
      </div>
      <div className="story-note"><span>01</span><p>Только чтение<br />Никаких изменений в данных</p></div>
    </section>
    <section className="auth-panel">
      <form className="auth-card" onSubmit={submit}>
        <div className="key-illustration"><Icon name="key" size={28} /></div>
        <p className="eyebrow">Закрытая часть</p>
        <h2>Войти по ключу</h2>
        <p className="muted">Для просмотра результатов нужен ключ, выданный организаторами исследования.</p>
        {error && <div className="alert" role="alert"><Icon name="alert" /><span>{error}</span></div>}
        <label className="field-label" htmlFor="access-key">Ключ доступа</label>
        <input
          id="access-key"
          className="text-input key-input"
          type="password"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          placeholder="Введите ключ"
          autoComplete="current-password"
          spellCheck={false}
          required
          autoFocus
        />
        <button className="button primary wide" type="submit" disabled={busy || !key.trim()}>
          {busy ? <><span className="button-spinner" />Проверяем…</> : 'Открыть результаты'}
        </button>
        <p className="privacy-note">Ключ хранится только в этом браузере и не передаётся в адресной строке.</p>
      </form>
      <p className="auth-footer">Публичный архив · без аналитики и сторонних сервисов</p>
    </section>
  </main>;
}

interface ConnectionErrorProps {
  message: string;
  onRetry: () => void;
  onLogout: () => void;
}

export function ConnectionErrorScreen({ message, onRetry, onLogout }: ConnectionErrorProps) {
  return <main className="center-screen">
    <div className="error-illustration"><Icon name="alert" size={30} /></div>
    <p className="eyebrow">Нет соединения</p>
    <h1>Не удалось загрузить результаты</h1>
    <p className="muted error-copy">{message}</p>
    <div className="button-row centered">
      <button className="button primary" onClick={onRetry}>Повторить</button>
      <button className="button ghost" onClick={onLogout}>Удалить ключ</button>
    </div>
    <p className="privacy-note">Сохранённый ключ останется в браузере при повторной попытке.</p>
  </main>;
}
