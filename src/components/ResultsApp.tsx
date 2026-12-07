import type { Snapshot } from '../types';
import { useRoute } from '../lib/router';
import { exportSnapshot } from '../lib/export';
import { formatDateTime } from '../lib/format';
import { Brand, LoadingScreen } from './Screens';
import { Icon } from './Icon';
import { ParticipantList } from './ParticipantList';
import { ParticipantDetail } from './ParticipantDetail';
import { Coverage } from './Coverage';

export function ResultsApp({ snapshot, onLogout }: { snapshot: Snapshot; onLogout: () => void }) {
  const route = useRoute();
  const participant = route.name === 'participant' ? snapshot.participants.find((item) => item.id === route.id) : undefined;

  return <div className="app-shell">
    <header className="app-header">
      <div className="header-inner">
        <Brand />
        <div className="header-actions">
          <time className="snapshot-time" dateTime={snapshot.generatedAt} title={formatDateTime(snapshot.generatedAt, true)}>{formatDateTime(snapshot.generatedAt)}</time>
          <div className="export-group" aria-label="Экспорт снимка">
            <button className="button secondary small" onClick={() => exportSnapshot(snapshot, 'json')} title="Скачать все загруженные данные в JSON"><Icon name="download" size={15} /><span>JSON</span></button>
            <button className="button secondary small" onClick={() => exportSnapshot(snapshot, 'csv')} title="Скачать все загруженные данные в CSV"><Icon name="download" size={15} /><span>CSV</span></button>
          </div>
          <button className="button logout-button" onClick={onLogout} title="Удалить сохранённый ключ и выйти"><Icon name="logout" size={17} /><span>Выйти</span></button>
        </div>
      </div>
    </header>

    <main className="main-content">
      {route.name === 'list' && <ParticipantList participants={snapshot.participants} />}
      {route.name === 'participant' && participant && <ParticipantDetail participant={participant} tab={route.tab} />}
      {(route.name === 'not-found' || (route.name === 'participant' && !participant)) && <div className="empty-state not-found">
        <h1>Страница не найдена</h1>
        <p>Такого участника или раздела нет в загруженном снимке.</p>
        <a className="button secondary" href="#/participants">К участникам</a>
      </div>}
    </main>
    <Coverage coverage={snapshot.coverage} />
  </div>;
}

export { LoadingScreen };
