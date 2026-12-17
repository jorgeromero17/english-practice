import { BANK } from './bank';
import type { Question, Week } from './types';

export const questionsOf = (w: Week): Question[] => BANK.filter((q) => q.week === w.id);
