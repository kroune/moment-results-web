import type { Message } from '../types';
import { dayKey, formatDay, formatTime } from '../lib/format';
import { Icon } from './Icon';

function MessageBubble({ message }: { message: Message }) {
  if (message.kind === 'system') {
    return <div className="system-message"><span>{message.text}</span><time>{formatTime(message.timestamp)}</time></div>;
  }
  return <article className={`message-row ${message.kind}`}>
    <div className="message-bubble">
      <div className="message-author">{message.kind === 'user' ? 'Участник' : 'Дневник'}</div>
      {message.hasPhoto && <div className="photo-placeholder"><Icon name="photo" size={25} /><span>Фотография в записи</span><small>Просмотр фото недоступен</small></div>}
      {message.text && <p className="message-text">{message.text}</p>}
      <time dateTime={message.timestamp}>{formatTime(message.timestamp)}</time>
    </div>
  </article>;
}

export function Feed({ messages }: { messages: Message[] }) {
  const sorted = [...messages].sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp) || a.id.localeCompare(b.id));
  if (sorted.length === 0) return <div className="empty-state compact"><h2>Лента пока пуста</h2><p>Сообщения появятся здесь после следующего снимка данных.</p></div>;

  let previousDay = '';
  return <div className="feed" aria-label="Лента сообщений">
    {sorted.map((message, index) => {
      const day = dayKey(message.timestamp);
      const showSeparator = day !== previousDay;
      previousDay = day;
      return <div key={`${message.id}-${index}`}>
        {showSeparator && <div className="date-separator"><span>{formatDay(day)}</span></div>}
        <MessageBubble message={message} />
      </div>;
    })}
  </div>;
}
