import type { Participant } from '../types';
import { averageRating, countedDays, displayName } from '../lib/stats';
import { formatDay, formatRating } from '../lib/format';
import { Icon } from './Icon';
import { Feed } from './Feed';
import { DataView } from './DataView';

interface ParticipantDetailProps {
  participant: Participant;
  tab: 'feed' | 'data';
}

export function ParticipantDetail({ participant, tab }: ParticipantDetailProps) {
  const name = displayName(participant);
  return <section className="page-section detail-page">
    <a className="back-link" href="#/participants"><Icon name="back" size={17} />Все участники</a>
    <div className="profile-header">
      <div className="profile-identity">
        <span className="avatar large">{participant.firstName.charAt(0)}{participant.lastName.charAt(0)}</span>
        <div><div className="profile-title"><h1>{name}</h1><span className={`activity-badge ${participant.active ? 'active' : ''}`}>{participant.active ? 'Активен' : 'Завершил'}</span></div>
          <p>{participant.username ? `@${participant.username} · ` : ''}Участник с {formatDay(participant.startDay)}</p>
        </div>
      </div>
      <div className="profile-meta"><span>Группа <strong>{participant.orderGroup || '—'}</strong></span><span>Напоминания <strong>{participant.dayReminder ? 'включены' : 'выключены'}</strong></span></div>
    </div>
    <div className="detail-stats">
      <div><span>Учтено дней</span><strong>{countedDays(participant)}</strong><small>из {participant.entries.length} записей</small></div>
      <div><span>Средняя оценка</span><strong>{formatRating(averageRating(participant))}</strong><small>по заполненным дням</small></div>
      <div><span>Сообщений</span><strong>{participant.messages.length}</strong><small>в ленте диалога</small></div>
      <div><span>Отзывов</span><strong>{participant.feedback.length}</strong><small>обратной связи</small></div>
    </div>
    <nav className="tabs" aria-label="Разделы участника">
      <a href={`#/participants/${participant.id}/feed`} aria-current={tab === 'feed' ? 'page' : undefined}><Icon name="feed" />Лента</a>
      <a href={`#/participants/${participant.id}/data`} aria-current={tab === 'data' ? 'page' : undefined}><Icon name="data" />Данные</a>
    </nav>
    {tab === 'feed' ? <Feed messages={participant.messages} /> : <DataView participant={participant} />}
  </section>;
}
