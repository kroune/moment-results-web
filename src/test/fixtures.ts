import type { Entry, Participant } from '../types';

export function syntheticEntry(overrides: Partial<Entry> = {}): Entry {
  return {
    day: '2030-01-01',
    hasPhoto: true,
    rating: 5,
    words: ['синтетика', 'тест'],
    note: 'Выдуманная заметка для автоматического теста.',
    counted: true,
    streak: 1,
    photoFilledAt: '2030-01-01T10:00:00Z',
    ratingFilledAt: '2030-01-01T10:01:00Z',
    wordsFilledAt: '2030-01-01T10:02:00Z',
    noteFilledAt: '2030-01-01T10:03:00Z',
    ...overrides,
  };
}

export function syntheticParticipant(overrides: Partial<Participant> = {}): Participant {
  return {
    id: 101,
    telegramId: 900000001,
    username: 'synthetic_participant',
    firstName: 'Тест',
    lastName: 'Образец',
    startDay: '2030-01-01',
    active: true,
    orderGroup: 'synthetic-a',
    dayReminder: true,
    entries: [syntheticEntry()],
    feedback: [],
    messages: [],
    ...overrides,
  };
}
