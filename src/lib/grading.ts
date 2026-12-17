import type { Question } from '../data/types';

/**
 * Normaliza una respuesta: ignora mayúsculas, acentos, guiones y signos,
 * y expande contracciones (won't → will not, I'm → I am…).
 */
export function normalize(s: string, q: Pick<Question, 'pron' | 'noAnd'>): string {
  s = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  if (q.pron) return s.replace(/[/ː:\s.\-'"]/g, '');
  s = s
    .replace(/\bwon't\b/g, 'will not').replace(/\bwont\b/g, 'will not')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\b(he|she|it|what|where|who|that)'s\b/g, '$1 is')
    .replace(/\bisn't\b/g, 'is not').replace(/\baren't\b/g, 'are not')
    .replace(/\b(i|you|he|she|it|we|they)'ll\b/g, '$1 will');
  s = s.replace(/[-–—]/g, ' ').replace(/[?.!,¿¡"]/g, ' ');
  if (q.noAnd) s = s.replace(/\band\b/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}

/** ¿La respuesta escrita coincide con alguna aceptada? */
export function isCorrect(q: Question, given: string): boolean {
  if (q.type === 'mc') return given === q.a;
  const g = normalize(given, q);
  return q.a.some((a) => normalize(a, q) === g);
}

const SENTENCE_CATS = ['will', 'goingto', 'tobe', 'whgoing'];

/** La respuesta correcta tal como se muestra al usuario. */
export function correctText(q: Question): string {
  if (q.type === 'mc') return q.a;
  if (q.type === 'listen') return q.word.toLowerCase();
  let a = q.a[0];
  if (q.cat === 'num')
    return a.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)\b/g, '$1-$2');
  if (SENTENCE_CATS.includes(q.cat) || (q.cat === 'wh' && q.sentence))
    a += /^(will|am|is|are|when|where|what|who|why|how|which|whose)\b/i.test(a) ? '?' : '.';
  return a;
}

/** Aviso si acertó pero escribió un día o mes sin mayúscula. */
export function capitalWarning(q: Question, given: string): string | null {
  const g = given.trim();
  if (q.type === 'mc' || !q.cap || !g || g[0] === g[0].toUpperCase()) return null;
  return `Recuerda: días y meses van con mayúscula → ${q.a[0]}`;
}
