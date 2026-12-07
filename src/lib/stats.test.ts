import { describe, expect, it } from 'vitest';
import { averageRating, countedDays, isEntryComplete, lastActivity } from './stats';
import { syntheticEntry, syntheticParticipant } from '../test/fixtures';

describe('derived participant statistics', () => {
  it('counts only counted entries and ignores missing ratings in the average', () => {
    const participant = syntheticParticipant({
      entries: [
        syntheticEntry({ rating: 4, counted: true }),
        syntheticEntry({ day: '2030-01-02', rating: null, counted: false }),
        syntheticEntry({ day: '2030-01-03', rating: 8, counted: true }),
      ],
    });
    expect(countedDays(participant)).toBe(2);
    expect(averageRating(participant)).toBe(6);
  });

  it('returns null average when no ratings exist', () => {
    expect(averageRating(syntheticParticipant({ entries: [syntheticEntry({ rating: null })] }))).toBeNull();
  });

  it('requires all four entry fields for completeness', () => {
    expect(isEntryComplete(syntheticEntry())).toBe(true);
    expect(isEntryComplete(syntheticEntry({ hasPhoto: false }))).toBe(false);
    expect(isEntryComplete(syntheticEntry({ words: [] }))).toBe(false);
    expect(isEntryComplete(syntheticEntry({ note: '   ' }))).toBe(false);
    expect(isEntryComplete(syntheticEntry({ rating: null }))).toBe(false);
  });

  it('uses the latest entry timestamp, feedback, or message as last activity', () => {
    const participant = syntheticParticipant({
      feedback: [{ kind: 'synthetic', text: 'Тестовый отзыв', createdAt: '2030-01-04T12:00:00Z' }],
      messages: [
        { id: 'synthetic-message', kind: 'user', timestamp: '2030-01-05T12:00:00+03:00', text: 'Тест', hasPhoto: false, source: 'fixture' },
        { id: 'synthetic-bot-message', kind: 'bot', timestamp: '2030-01-06T12:00:00Z', text: 'Напоминание', hasPhoto: false, source: 'fixture' },
      ],
    });
    expect(lastActivity(participant)).toBe('2030-01-05T12:00:00+03:00');
    expect(lastActivity(syntheticParticipant({ entries: [] }))).toBeNull();
  });
});
