import type { Snapshot } from '../types';
import { displayName } from './stats';

function safeCell(value: string | number | boolean | null): string {
  if (value === null) return '';
  let text = String(value);
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function snapshotToCsv(snapshot: Snapshot): string {
  const headers = ['recordType', 'participantId', 'telegramId', 'username', 'name', 'dateOrTimestamp', 'kind', 'day', 'rating', 'counted', 'streak', 'hasPhoto', 'text', 'words', 'note', 'source', 'photoFilledAt', 'ratingFilledAt', 'wordsFilledAt', 'noteFilledAt', 'active', 'orderGroup', 'dayReminder'];
  const rows: (string | number | boolean | null)[][] = [headers];

  for (const participant of snapshot.participants) {
    const base = [participant.id, participant.telegramId, participant.username, displayName(participant)];
    rows.push(['participant', ...base, participant.startDay, null, null, null, null, null, null, null, null, null, null, null, null, null, null, participant.active, participant.orderGroup, participant.dayReminder]);
    for (const entry of participant.entries) {
      rows.push(['entry', ...base, entry.day, null, entry.day, entry.rating, entry.counted, entry.streak, entry.hasPhoto, null, entry.words.join(' | '), entry.note, null, entry.photoFilledAt, entry.ratingFilledAt, entry.wordsFilledAt, entry.noteFilledAt, null, null, null]);
    }
    for (const feedback of participant.feedback) {
      rows.push(['feedback', ...base, feedback.createdAt, feedback.kind, null, null, null, null, null, feedback.text, null, null, null, null, null, null, null, null, null, null]);
    }
    for (const message of participant.messages) {
      rows.push(['message', ...base, message.timestamp, message.kind, null, null, null, null, message.hasPhoto, message.text, null, null, message.source, null, null, null, null, null, null, null]);
    }
  }

  return `\uFEFF${rows.map((row) => row.map(safeCell).join(',')).join('\r\n')}`;
}

export function downloadFile(content: string, type: string, filename: string): void {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}

export function exportSnapshot(snapshot: Snapshot, format: 'json' | 'csv'): void {
  const date = snapshot.generatedAt.slice(0, 10) || 'snapshot';
  if (format === 'json') {
    downloadFile(JSON.stringify(snapshot, null, 2), 'application/json;charset=utf-8', `moment-results-${date}.json`);
  } else {
    downloadFile(snapshotToCsv(snapshot), 'text/csv;charset=utf-8', `moment-results-${date}.csv`);
  }
}
