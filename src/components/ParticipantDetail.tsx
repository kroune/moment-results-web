import type { Participant } from '../types';
import { averageRating, countedDays, displayName } from '../lib/stats';
import { formatDay, formatRating } from '../lib/format';
import { Feed } from './Feed';
import { DataView } from './DataView';

interface ParticipantDetailProps {
  participant: Participant;
  tab: 'feed' | 'data';
}

export function ParticipantDetail({ participant, tab }: ParticipantDetailProps) {
  const name = displayName(participant);

  return <section className="page-section detail-page">
    <a className="back-link" href="#/participants">← Участники</a>
    <header className="profile-header">
      <div className="profile-identity">
        <div className="profile-title">
          <h1>{name}</h1>
          <span className={`status-label ${participant.active ? 'active' : 'inactive'}`}><span className="status-marker" />{participant.active ? 'Активен' : 'Завершил'}</span>
        </div>
        <p className="profile-contact">{participant.username && <span>@{participant.username}</span>}<span>ID {participant.telegramId}</span></p>
      </div>
      <dl className="profile-summary">
        <div><dt>Дни</dt><dd>{countedDays(participant)} / {participant.entries.length}</dd></div>
        <div><dt>Средняя / 5</dt><dd>{formatRating(averageRating(participant))}</dd></div>
        <div><dt>Группа</dt><dd>{participant.orderGroup || '—'}</dd></div>
        <div><dt>Начало</dt><dd>{formatDay(participant.startDay, true)}</dd></div>
        <div><dt>Напоминания</dt><dd>{participant.dayReminder ? 'Вкл.' : 'Выкл.'}</dd></div>
      </dl>
    </header>

    <nav className="tabs" aria-label="Разделы участника">
      <a href={`#/participants/${participant.id}/feed`} aria-current={tab === 'feed' ? 'page' : undefined}>Лента <span>{participant.messages.length}</span></a>
      <a href={`#/participants/${participant.id}/data`} aria-current={tab === 'data' ? 'page' : undefined}>Записи <span>{participant.entries.length}</span></a>
    </nav>

    {tab === 'feed' ? <Feed messages={participant.messages} entries={participant.entries} /> : <DataView participant={participant} />}
  </section>;
}
