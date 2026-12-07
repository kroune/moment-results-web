import type { Snapshot } from '../types';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081').replace(/\/+$/, '');

export type RequestErrorKind = 'invalid-key' | 'network' | 'invalid-response';

export class SnapshotRequestError extends Error {
  constructor(public readonly kind: RequestErrorKind, message: string) {
    super(message);
    this.name = 'SnapshotRequestError';
  }
}

function isSnapshot(value: unknown): value is Snapshot {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<Snapshot>;
  return typeof candidate.schemaVersion === 'number'
    && typeof candidate.generatedAt === 'string'
    && Array.isArray(candidate.participants)
    && Boolean(candidate.coverage)
    && Array.isArray(candidate.coverage?.warnings);
}

export async function fetchSnapshot(key: string): Promise<Snapshot> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(`${API_BASE_URL}/api/results/v1/snapshot`, {
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
      credentials: 'omit',
      signal: controller.signal,
    });

    if (response.status === 401 || response.status === 403) {
      throw new SnapshotRequestError('invalid-key', 'Ключ доступа не принят сервером.');
    }
    if (!response.ok) {
      throw new SnapshotRequestError('network', `Сервер вернул ошибку ${response.status}.`);
    }

    const data: unknown = await response.json();
    if (!isSnapshot(data)) {
      throw new SnapshotRequestError('invalid-response', 'Сервер вернул данные неизвестного формата.');
    }
    return data;
  } catch (error) {
    if (error instanceof SnapshotRequestError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new SnapshotRequestError('network', 'Сервер не ответил вовремя. Попробуйте ещё раз.');
    }
    throw new SnapshotRequestError('network', 'Не удалось связаться с сервером. Проверьте соединение и попробуйте ещё раз.');
  } finally {
    window.clearTimeout(timeout);
  }
}
