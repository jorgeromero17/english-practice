import type { Week } from '../data/types';

/** Rondas seguidas sin errores para dominar un tema. */
export const NEED = 3;
const STORAGE_KEY = 'english-practice-progress-v1';

export interface TopicProgress {
  streak: number;
  mastered: boolean;
  masteredAt?: string;
}
/** Clave "semana:tema" → progreso, p. ej. {"2:will": {...}} */
export type Progress = Record<string, TopicProgress>;

export interface RoundChange {
  kind: 'mastered' | 'streak' | 'still' | 'reset';
  topic: string;
  streak: number;
  errors: number;
  mastered: boolean;
}

type Listener = (p: Progress) => void;

let progress: Progress = load();
const listeners = new Set<Listener>();
let remoteSaver: ((p: Progress) => void) | null = null;

function load(): Progress {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch { return {}; }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
}
function emit() { listeners.forEach((fn) => fn(progress)); }

const key = (week: number, cat: string) => `${week}:${cat}`;

export const getProgress = () => progress;
export const topicState = (week: number, cat: string): TopicProgress => progress[key(week, cat)] ?? { streak: 0, mastered: false };
export const masteredCount = (w: Week) => Object.keys(w.cats).filter((c) => topicState(w.id, c).mastered).length;

/** Se suscribe a los cambios (local o desde la nube). Devuelve la función para cancelar. */
export function onProgressChange(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Guarda local y en la nube (si hay sesión). */
function save() {
  persist();
  remoteSaver?.(progress);
  emit();
}

/** Lo usa la sincronización: reemplaza el progreso sin volver a subirlo. */
export function replaceProgress(p: Progress) {
  progress = p ?? {};
  persist();
  emit();
}

/** Define (o quita) la función que sube el progreso a la nube. */
export function setRemoteSaver(fn: ((p: Progress) => void) | null) { remoteSaver = fn; }

/**
 * Aplica el resultado de una ronda completa: por tema, 0 errores → racha +1 (tope NEED);
 * con errores → racha a 0. Al llegar a NEED el tema queda dominado para siempre.
 */
export function recordRound(week: Week, byCat: Record<string, { ok: number; n: number }>): RoundChange[] {
  const changes: RoundChange[] = [];
  for (const cat of Object.keys(week.cats)) {
    const r = byCat[cat];
    if (!r?.n) continue;
    const st = { ...topicState(week.id, cat) };
    const errors = r.n - r.ok;
    const base = { topic: week.cats[cat], errors };
    if (errors === 0) {
      st.streak = Math.min(st.streak + 1, NEED);
      if (!st.mastered && st.streak >= NEED) {
        st.mastered = true;
        st.masteredAt = new Date().toISOString();
        changes.push({ ...base, kind: 'mastered', streak: st.streak, mastered: true });
      } else changes.push({ ...base, kind: st.mastered ? 'still' : 'streak', streak: st.streak, mastered: st.mastered });
    } else {
      if (st.streak > 0) changes.push({ ...base, kind: 'reset', streak: 0, mastered: st.mastered });
      st.streak = 0;
    }
    progress = { ...progress, [key(week.id, cat)]: st };
  }
  save();
  return changes;
}

/** Borra rachas y temas dominados de una semana. */
export function resetWeek(week: Week) {
  const next = { ...progress };
  for (const cat of Object.keys(week.cats)) delete next[key(week.id, cat)];
  progress = next;
  save();
}

/** Combina dos progresos: dominado si lo está en cualquiera; la racha más alta. */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const out: Progress = { ...a };
  for (const [k, v] of Object.entries(b ?? {})) {
    const x = out[k];
    if (!x) { out[k] = v; continue; }
    const merged: TopicProgress = { streak: Math.max(x.streak || 0, v.streak || 0), mastered: !!(x.mastered || v.mastered) };
    const at = [x.masteredAt, v.masteredAt].filter(Boolean).sort()[0];
    if (at) merged.masteredAt = at;
    out[k] = merged;
  }
  return out;
}
