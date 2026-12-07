import type { Participant, Snapshot } from '../types';

const people = [
  ['Анна', 'Смирнова', 'anna_demo', true],
  ['Михаил', 'Козлов', 'mikhail_demo', true],
  ['Елена', 'Волкова', 'elena_demo', false],
  ['Дмитрий', 'Орлов', 'dmitry_demo', true],
  ['Ольга', 'Морозова', 'olga_demo', false],
  ['Игорь', 'Соколов', 'igor_demo', true],
] as const;

const wordSets = [
  ['спокойно', 'работа', 'прогулка'],
  ['усталость', 'дом', 'музыка'],
  ['встречи', 'концентрация', 'вечер'],
];

function dayAt(index: number): string {
  return `2030-01-${String(index + 1).padStart(2, '0')}`;
}

function createParticipant(person: typeof people[number], index: number): Participant {
  const [firstName, lastName, username, active] = person;
  const entries = Array.from({ length: 12 }, (_, dayIndex) => {
    const day = dayAt(dayIndex);
    const filled = dayIndex % 5 !== 4;
    const hasPhoto = filled && dayIndex % 4 !== 2;
    const timestamp = (minutes: number) => filled ? `${day}T18:${String(minutes).padStart(2, '0')}:00Z` : null;
    return {
      day,
      hasPhoto,
      rating: filled ? 3 + ((index + dayIndex) % 3) : null,
      words: filled ? wordSets[(index + dayIndex) % wordSets.length].slice(0, 1 + (dayIndex % 3)) : [],
      note: filled
        ? dayIndex % 4 === 2
          ? 'Сложный день, но вечером удалось выйти на прогулку и немного выдохнуть.'
          : 'Обычный день. Запомнилась короткая прогулка и спокойный вечер без работы.'
        : '',
      counted: filled,
      streak: dayIndex + 1,
      photoFilledAt: hasPhoto ? timestamp(10) : null,
      ratingFilledAt: timestamp(12),
      wordsFilledAt: timestamp(14),
      noteFilledAt: timestamp(15),
    };
  });

  const messages: Participant['messages'] = [{
    id: `${index}-start`, kind: 'system', timestamp: '2030-01-01T09:00:00Z',
    text: 'Начало дневникового исследования', hasPhoto: false, source: 'dev-fixture',
  }];

  for (let dayIndex = 0; dayIndex < 3; dayIndex += 1) {
    const day = dayAt(dayIndex);
    const id = `${index}-${dayIndex}`;
    messages.push(
      { id: `${id}-question`, kind: 'bot', timestamp: `${day}T18:00:00Z`, text: 'Как прошёл ваш день? Можно ответить парой слов или отправить фотографию.', hasPhoto: false, source: 'dev-fixture' },
      { id: `${id}-answer`, kind: 'user', timestamp: `${day}T18:12:00Z`, text: dayIndex === 1 ? 'Было много работы, но вечер получился спокойным.' : entries[dayIndex].note, hasPhoto: entries[dayIndex].hasPhoto, source: 'dev-fixture' },
      { id: `${id}-rating-question`, kind: 'bot', timestamp: `${day}T18:13:00Z`, text: 'Как бы вы оценили этот день от 1 до 5?', hasPhoto: false, source: 'dev-fixture' },
      { id: `${id}-rating`, kind: 'user', timestamp: `${day}T18:14:00Z`, text: String(entries[dayIndex].rating ?? 'Пропущу сегодня'), hasPhoto: false, source: 'dev-fixture' },
      { id: `${id}-saved`, kind: 'system', timestamp: `${day}T18:14:30Z`, text: 'Ответ сохранён в тестовом дневнике', hasPhoto: false, source: 'dev-fixture' },
    );
  }

  return {
    id: index + 1,
    telegramId: 900000001 + index,
    username,
    firstName,
    lastName,
    startDay: '2030-01-01',
    active,
    orderGroup: index % 2 === 0 ? 'A' : 'B',
    dayReminder: index % 3 !== 0,
    entries,
    feedback: index % 2 === 0 ? [{
      kind: 'ИТОГ',
      text: 'Стало проще замечать, из чего складывается день. Это синтетический отзыв для проверки интерфейса.',
      createdAt: '2030-01-13T10:00:00Z',
    }] : [],
    messages,
  };
}

export function createDemoSnapshot(): Snapshot {
  return {
    schemaVersion: 1,
    generatedAt: '2030-01-14T12:30:00Z',
    participants: people.map(createParticipant),
    coverage: {
      logFiles: 3,
      logLines: 1240,
      mappedLines: 1235,
      unknownLines: 5,
      duplicateUpdates: 2,
      warnings: ['Предупреждение из синтетического снимка для проверки интерфейса.'],
    },
  };
}
