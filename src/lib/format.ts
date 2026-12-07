const dayFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
const shortDayFormatter = new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const fullDateTimeFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const timeFormatter = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' });

function validDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDay(value: string, short = false): string {
  const date = validDate(value.length === 10 ? `${value}T12:00:00` : value);
  return date ? (short ? shortDayFormatter : dayFormatter).format(date) : value;
}

export function formatDateTime(value: string, full = false): string {
  const date = validDate(value);
  return date ? (full ? fullDateTimeFormatter : dateTimeFormatter).format(date) : value;
}

export function formatTime(value: string): string {
  const date = validDate(value);
  return date ? timeFormatter.format(date) : '';
}

export function dayKey(timestamp: string): string {
  const date = validDate(timestamp);
  if (!date) return timestamp.slice(0, 10);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatRating(value: number | null): string {
  return value === null ? '—' : value.toLocaleString('ru-RU', { maximumFractionDigits: 1 });
}
