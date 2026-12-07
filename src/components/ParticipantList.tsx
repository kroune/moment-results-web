import { useMemo, useState } from 'react';
import type { Participant } from '../types';
import { averageRating, countedDays, displayName, lastActivity } from '../lib/stats';
import { formatDateTime, formatRating } from '../lib/format';
import { Icon } from './Icon';

type StatusFilter = 'all' | 'active' | 'finished';

export function ParticipantList({ participants }: { participants: Participant[] }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase('ru');
    return participants
      .filter((participant) => {
        if (status === 'active' && !participant.active) return false;
        if (status === 'finished' && participant.active) return false;
        return !normalized || [displayName(participant), participant.username, participant.telegramId, participant.id]
          .some((value) => String(value).toLocaleLowerCase('ru').includes(normalized));
      })
      .sort((a, b) => (lastActivity(b) ?? '').localeCompare(lastActivity(a) ?? ''));
  }, [participants, query, status]);

  const active = participants.filter((participant) => participant.active).length;
  const totalDays = participants.reduce((sum, participant) => sum + countedDays(participant), 0);
  const totalEntries = participants.reduce((sum, participant) => sum + participant.entries.length, 0);

  function resetFilters() {
    setQuery('');
    setStatus('all');
  }

  return <section className="page-section participants-page">
    <div className="list-top">
      <header className="page-heading"><h1>Участники</h1><span>{participants.length}</span></header>
      <div className="list-summary" aria-label="Сводка"><span><strong>{active}</strong> активных</span><span><strong>{totalDays} / {totalEntries}</strong> дней учтено</span></div>
    </div>

    <div className="list-controls">
      <label className="search-control">
        <Icon name="search" size={17} />
        <span className="sr-only">Поиск участников</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Имя, username или ID" type="search" />
        {query && <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Очистить поиск">×</button>}
      </label>
      <div className="status-filters" role="group" aria-label="Фильтр по статусу">
        <button type="button" aria-pressed={status === 'all'} onClick={() => setStatus('all')}>Все</button>
        <button type="button" aria-pressed={status === 'active'} onClick={() => setStatus('active')}>Активные</button>
        <button type="button" aria-pressed={status === 'finished'} onClick={() => setStatus('finished')}>Завершили</button>
      </div>
    </div>

    {participants.length === 0 ? <div className="empty-state"><h2>Нет участников</h2><p>В загруженном снимке список пуст.</p></div>
      : filtered.length === 0 ? <div className="empty-state"><h2>Ничего не найдено</h2><button className="button secondary" onClick={resetFilters}>Сбросить фильтры</button></div>
        : <div className="table-shell participant-table-shell"><table className="participant-table">
          <thead><tr><th>Участник</th><th>Статус</th><th>Дни</th><th>Оценка / 5</th><th>Последняя активность</th><th><span className="sr-only">Открыть</span></th></tr></thead>
          <tbody>{filtered.map((participant) => {
            const activity = lastActivity(participant);
            return <tr className="participant-row" key={participant.id}>
              <td className="participant-cell"><a className="participant-link" href={`#/participants/${participant.id}/feed`}>
                <span className="participant-name"><strong>{displayName(participant)}</strong><span>{participant.username ? `@${participant.username}` : `ID ${participant.telegramId}`}</span></span>
              </a></td>
              <td data-label="Статус"><span className={`status-label ${participant.active ? 'active' : 'inactive'}`}><span className="status-marker" />{participant.active ? 'Активен' : 'Завершил'}</span></td>
              <td data-label="Дни"><div className="days-cell"><div><strong className="day-count">{countedDays(participant)}</strong><span className="cell-secondary"> / {participant.entries.length}</span></div><progress max={Math.max(participant.entries.length, 1)} value={countedDays(participant)} aria-label={`Учтено ${countedDays(participant)} из ${participant.entries.length} дней`} /></div></td>
              <td data-label="Оценка / 5"><span className="rating-value">{formatRating(averageRating(participant))}</span></td>
              <td data-label="Последняя активность">{activity ? <time className="activity-time" dateTime={activity} title={formatDateTime(activity, true)}>{formatDateTime(activity)}</time> : '—'}</td>
              <td className="row-action" aria-hidden="true"><span className="row-arrow">→</span></td>
            </tr>;
          })}</tbody>
        </table></div>}
  </section>;
}
