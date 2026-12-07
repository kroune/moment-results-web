import type { Entry, Participant } from '../types';

export function countedDays(participant: Participant): number {
  return participant.entries.filter((entry) => entry.counted).length;
}

export function averageRating(participant: Participant): number | null {
  const ratings = participant.entries
    .map((entry) => entry.rating)
    .filter((rating): rating is number => rating !== null);
  if (ratings.length === 0) return null;
  return ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;
}

export function isEntryComplete(entry: Entry): boolean {
  return entry.hasPhoto && entry.rating !== null && entry.words.length > 0 && entry.note.trim().length > 0;
}

export function lastActivity(participant: Participant): string | null {
  const dates = [
    ...participant.entries.flatMap((entry) => [
      entry.day,
      entry.photoFilledAt,
      entry.ratingFilledAt,
      entry.wordsFilledAt,
      entry.noteFilledAt,
    ]),
    ...participant.feedback.map((item) => item.createdAt),
    ...participant.messages.filter((message) => message.kind === 'user').map((message) => message.timestamp),
  ].filter((value): value is string => value !== null && value.length > 0);

  return dates.reduce<string | null>((latest, value) => {
    if (!latest || Date.parse(value) > Date.parse(latest)) return value;
    return latest;
  }, null);
}

export function displayName(participant: Participant): string {
  return [participant.firstName, participant.lastName].filter(Boolean).join(' ') || participant.username || `Участник ${participant.id}`;
}
