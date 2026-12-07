export interface Entry {
  day: string;
  hasPhoto: boolean;
  rating: number | null;
  words: string[];
  note: string;
  counted: boolean;
  streak: number;
  photoFilledAt: string | null;
  ratingFilledAt: string | null;
  wordsFilledAt: string | null;
  noteFilledAt: string | null;
}

export interface Feedback {
  kind: string;
  text: string;
  createdAt: string;
}

export interface Message {
  id: string;
  kind: 'user' | 'bot' | 'system';
  timestamp: string;
  text: string;
  hasPhoto: boolean;
  source: string;
}

export interface Participant {
  id: number;
  telegramId: number;
  username: string;
  firstName: string;
  lastName: string;
  startDay: string;
  active: boolean;
  orderGroup: string;
  dayReminder: boolean;
  entries: Entry[];
  feedback: Feedback[];
  messages: Message[];
}

export interface Coverage {
  logFiles: number;
  logLines: number;
  mappedLines: number;
  unknownLines: number;
  duplicateUpdates: number;
  warnings: string[];
}

export interface Snapshot {
  schemaVersion: number;
  generatedAt: string;
  participants: Participant[];
  coverage: Coverage;
}
