import { useMemo, useState } from 'react';
import type { Participant } from '../types';
import { dayKey, formatDateTime, formatDay, formatRating } from '../lib/format';
import { isEntryComplete } from '../lib/stats';
import { Icon } from './Icon';

type Completeness = 'all' | 'complete' | 'incomplete';

function FilledAt({ value }: { value: string | null }) {
  return value ? <time className="filled-at" dateTime={value} title={formatDateTime(value, true)}>{formatDateTime(value)}</time> : <span className="filled-at empty">Время не указано</span>;
}

export function DataView({ participant }: { participant: Participant }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [completeness, setCompleteness] = useState<Completeness>('all');
  const hasFilters = Boolean(from || to || completeness !== 'all');

  const entries = useMemo(() => participant.entries.filter((entry) => {
    if (from && entry.day < from) return false;
    if (to && entry.day > to) return false;
    if (completeness === 'complete' && !isEntryComplete(entry)) return false;
    if (completeness === 'incomplete' && isEntryComplete(entry)) return false;
    return true;
  }).sort((a, b) => b.day.localeCompare(a.day)), [participant.entries, from, to, completeness]);

  const feedback = useMemo(() => participant.feedback.filter((item) => {
    const day = dayKey(item.createdAt);
    return (!from || day >= from) && (!to || day <= to);
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [participant.feedback, from, to]);

  function reset() {
    setFrom('');
    setTo('');
    setCompleteness('all');
  }

  return <div className="data-view">
    <div className="filters" aria-label="Фильтры данных">
      <label><span>С даты</span><input type="date" value={from} max={to || undefined} onChange={(event) => setFrom(event.target.value)} /></label>
      <label><span>По дату</span><input type="date" value={to} min={from || undefined} onChange={(event) => setTo(event.target.value)} /></label>
      <label><span>Заполненность</span><select value={completeness} onChange={(event) => setCompleteness(event.target.value as Completeness)}>
        <option value="all">Все записи</option><option value="complete">Полные</option><option value="incomplete">Есть пробелы</option>
      </select></label>
      {hasFilters && <button className="button ghost small" onClick={reset}>Сбросить</button>}
      <span className="filter-count">{entries.length} из {participant.entries.length} дней</span>
    </div>

    {entries.length === 0 ? <div className="empty-state compact"><h2>Записей не найдено</h2><p>{hasFilters ? 'Попробуйте изменить или сбросить фильтры.' : 'У участника пока нет дневниковых записей.'}</p>{hasFilters && <button className="button ghost" onClick={reset}>Сбросить фильтры</button>}</div>
      : <div className="table-shell entries-shell"><table className="entries-table">
        <thead><tr><th>День</th><th>Статус</th><th>Фото</th><th>Оценка</th><th>Слова</th><th>Заметка</th><th>Серия</th></tr></thead>
        <tbody>{entries.map((entry) => <tr key={entry.day}>
          <td className="entry-day"><strong>{formatDay(entry.day, true)}</strong>{entry.counted && <span className="counted-badge">Учтён</span>}</td>
          <td><span className={`complete-badge ${isEntryComplete(entry) ? 'complete' : ''}`}>{isEntryComplete(entry) ? 'Полная' : 'Есть пробелы'}</span></td>
          <td><div className="data-cell">{entry.hasPhoto ? <span className="photo-yes"><Icon name="photo" size={16} />Есть</span> : <span className="muted">Нет</span>}<FilledAt value={entry.photoFilledAt} /></div></td>
          <td><div className="data-cell"><strong className="entry-rating">{formatRating(entry.rating)}</strong><FilledAt value={entry.ratingFilledAt} /></div></td>
          <td><div className="data-cell">{entry.words.length > 0 ? <div className="word-list">{entry.words.map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}</div> : <span className="muted">—</span>}<FilledAt value={entry.wordsFilledAt} /></div></td>
          <td><div className="data-cell note-cell">{entry.note ? <p>{entry.note}</p> : <span className="muted">—</span>}<FilledAt value={entry.noteFilledAt} /></div></td>
          <td><span className="streak">{entry.streak > 0 ? `${entry.streak} дн.` : '—'}</span></td>
        </tr>)}</tbody>
      </table></div>}

    <section className="feedback-section">
      <div className="section-title"><div><p className="eyebrow">После исследования</p><h2>Обратная связь</h2></div><span className="soft-badge">{feedback.length}</span></div>
      {feedback.length === 0 ? <div className="empty-inline">{hasFilters ? 'В выбранном периоде обратной связи нет.' : 'Участник ещё не оставил обратную связь.'}</div>
        : <div className="feedback-grid">{feedback.map((item, index) => <article className="feedback-card" key={`${item.createdAt}-${index}`}>
          <div><span className="kind-badge">{item.kind}</span><time dateTime={item.createdAt}>{formatDateTime(item.createdAt, true)}</time></div>
          <p>{item.text}</p>
        </article>)}</div>}
    </section>
  </div>;
}
