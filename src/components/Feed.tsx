import { useMemo, useState } from 'react';
import type { Entry, Message } from '../types';
import { dayKey, formatDay, formatRating, formatTime } from '../lib/format';
import { Icon } from './Icon';

function MessageRow({ message }: { message: Message }) {
  if (message.kind === 'system') {
    return <div className="system-message">
      <p>{message.text}</p>
      <time dateTime={message.timestamp}>{formatTime(message.timestamp)}</time>
    </div>;
  }

  return <article className={`message ${message.kind}`}>
    <div className="message-meta">
      <span className="message-author">{message.kind === 'user' ? 'Участник' : 'Бот'}</span>
      <time dateTime={message.timestamp}>{formatTime(message.timestamp)}</time>
    </div>
    <div className="message-content">
      {message.hasPhoto && <div className="photo-placeholder"><Icon name="photo" size={15} /><span>Фото · файл недоступен</span></div>}
      {message.text && <p className="message-text">{message.text}</p>}
    </div>
  </article>;
}

function DayEntry({ entry }: { entry?: Entry }) {
  return <aside className="feed-entry" aria-label="Запись за выбранный день">
    <h2>Запись</h2>
    {!entry ? <p className="muted">Нет записи</p> : <>
      <dl className="feed-entry-stats">
        <div><dt>Оценка / 5</dt><dd>{formatRating(entry.rating)}</dd></div>
        <div><dt>Фото</dt><dd>{entry.hasPhoto ? 'Есть' : 'Нет'}</dd></div>
      </dl>
      <h3>Слова</h3>
      <p>{entry.words.length > 0 ? entry.words.join(' · ') : '—'}</p>
      <h3>Заметка</h3>
      <p className="feed-entry-note">{entry.note || '—'}</p>
    </>}
  </aside>;
}

export function Feed({ messages, entries = [] }: { messages: Message[]; entries?: Entry[] }) {
  const days = useMemo(() => {
    const sorted = [...messages].sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp) || a.id.localeCompare(b.id));
    return sorted.reduce<{ day: string; messages: Message[] }[]>((groups, message) => {
      const day = dayKey(message.timestamp);
      const current = groups.at(-1);
      if (current?.day === day) current.messages.push(message);
      else groups.push({ day, messages: [message] });
      return groups;
    }, []);
  }, [messages]);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  if (days.length === 0) return <div className="empty-state"><h2>Нет сообщений</h2></div>;

  const selectedIndex = days.findIndex(({ day }) => day === selectedDay);
  const activeIndex = selectedIndex >= 0 ? selectedIndex : days.length - 1;
  const activeDay = days[activeIndex];

  return <div className="feed" aria-label="Лента сообщений">
    <nav className="feed-days" aria-label="Дни диалога">
      {[...days].reverse().map(({ day, messages: dayMessages }) => <button
        type="button"
        className="feed-day-button"
        aria-pressed={activeDay.day === day}
        onClick={() => setSelectedDay(day)}
        key={day}
      ><span>{formatDay(day)}</span><span>{dayMessages.length}</span></button>)}
    </nav>

    <section className="feed-conversation" aria-label={`Сообщения за ${formatDay(activeDay.day)}`}>
      <h2 className="feed-selected-date">{formatDay(activeDay.day)}</h2>
      <div>{activeDay.messages.map((message, index) => <MessageRow message={message} key={`${message.id}-${index}`} />)}</div>
      <div className="feed-pager">
        <button className="button secondary small" disabled={activeIndex === 0} onClick={() => setSelectedDay(days[activeIndex - 1].day)}>← Предыдущий день</button>
        <button className="button secondary small" disabled={activeIndex === days.length - 1} onClick={() => setSelectedDay(days[activeIndex + 1].day)}>Следующий день →</button>
      </div>
    </section>

    <DayEntry entry={entries.find((entry) => entry.day === activeDay.day)} />
  </div>;
}
