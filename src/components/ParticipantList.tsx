import { useMemo, useState } from 'react';
import type { Participant } from '../types';
import { averageRating, countedDays, displayName, lastActivity } from '../lib/stats';
import { formatDateTime, formatDay, formatRating } from '../lib/format';
import { Icon } from './Icon';

function initials(participant: Participant): string {
  return `${participant.firstName.charAt(0)}${participant.lastName.charAt(0)}`.toUpperCase() || '·';
}

export function ParticipantList({ participants }: { participants: Participant[] }) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('ru');
    return participants
      .filter((participant) => !normalized || [displayName(participant), participant.username, participant.telegramId, participant.id]
        .some((value) => String(value).toLocaleLowerCase('ru').includes(normalized)))
      .sort((a, b) => (lastActivity(b) ?? '').localeCompare(lastActivity(a) ?? ''));
  }, [participants, query]);

  const totalDays = participants.reduce((sum, participant) => sum + countedDays(participant), 0);
  const active = participants.filter((participant) => participant.active).length;

  return <section className="page-section">
    <div className="page-heading list-heading">
      <div><p className="eyebrow">Архив наблюдений</p><h1>Участники</h1><p className="muted">Истории дней, собранные в одном месте</p></div>
      <div className="summary-strip" aria-label="Сводка">
        <div><strong>{participants.length}</strong><span>всего</span></div>
        <div><strong>{active}</strong><span>активны</span></div>
        <div><strong>{totalDays}</strong><span>дней учтено</span></div>
      </div>
    </div>

    <div className="list-toolbar">
      <label className="search-box">
        <Icon name="search" />
        <span className="sr-only">Поиск участников</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Имя, username или ID…" type="search" />
      </label>
      {query && <span className="result-count" aria-live="polite">Найдено: {filtered.length}</span>}
    </div>

    {participants.length === 0 ? <div className="empty-state"><h2>Пока нет участников</h2><p>Снимок загружен, но список участников пуст.</p></div>
      : filtered.length === 0 ? <div className="empty-state"><h2>Ничего не найдено</h2><p>Попробуйте изменить запрос или <button className="text-button" onClick={() => setQuery('')}>сбросить поиск</button>.</p></div>
        : <div className="table-shell participant-table-shell"><table className="participant-table">
          <thead><tr><th>Участник</th><th>Старт</th><th>Учтено дней</th><th>Средняя оценка</th><th>Последняя активность</th><th><span className="sr-only">Открыть</span></th></tr></thead>
          <tbody>{filtered.map((participant) => {
            const activity = lastActivity(participant);
            return <tr key={participant.id}>
              <td data-label="Участник"><a className="participant-link" href={`#/participants/${participant.id}/feed`}>
                <span className="avatar">{initials(participant)}</span>
                <span className="participant-name"><strong>{displayName(participant)}</strong><span>{participant.username ? `@${participant.username}` : `ID ${participant.telegramId}`}</span></span>
                <span className={`status-dot ${participant.active ? 'active' : ''}`} title={participant.active ? 'Активен' : 'Неактивен'} />
              </a></td>
              <td data-label="Старт">{formatDay(participant.startDay, true)}</td>
              <td data-label="Учтено дней"><strong className="day-count">{countedDays(participant)}</strong><span className="subtle"> / {participant.entries.length}</span></td>
              <td data-label="Средняя оценка"><span className="rating-value">{formatRating(averageRating(participant))}</span></td>
              <td data-label="Последняя активность">{activity ? formatDateTime(activity) : '—'}</td>
              <td><a className="round-link" href={`#/participants/${participant.id}/feed`} aria-label={`Открыть ${displayName(participant)}`}>→</a></td>
            </tr>;
          })}</tbody>
        </table></div>}
  </section>;
}
