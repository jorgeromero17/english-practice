import type { Question, Week } from '../data/types';

export interface Answer {
  q: Question;
  ok: boolean;
  given: string;
}

/** Una ronda de preguntas en curso. */
export interface Session {
  week: Week;
  items: Question[];
  idx: number;
  results: Answer[];
  /** "Repetir solo los errores": no cuenta para las rachas */
  isRetry: boolean;
}

/** Navegación entre pantallas (la implementa src/scripts/app.ts). */
export interface Nav {
  home(): void;
  topics(week: Week): void;
  start(week: Week, items: Question[], isRetry: boolean): void;
  next(session: Session): void;
}
