import type { Question, Week } from './types';

/**
 * Revisa el banco de preguntas. Se ejecuta al compilar (src/pages/index.astro):
 * si hay errores, el build falla y no se publica.
 */
export function validateBank(weeks: Week[], bank: Question[]): string[] {
  const errors: string[] = [];
  const byId = new Map(weeks.map((w) => [w.id, w]));
  bank.forEach((q, i) => {
    const where = `#${i} (semana ${q.week}, ${q.cat}): "${q.big ?? q.q}"`;
    const week = byId.get(q.week);
    if (!week) errors.push(`${where} → la semana ${q.week} no existe en WEEKS`);
    else if (!(q.cat in week.cats)) errors.push(`${where} → el tema "${q.cat}" no existe en la semana ${q.week}`);
    if (q.type === 'mc') {
      if (!q.opts.includes(q.a)) errors.push(`${where} → la respuesta "${q.a}" no está en opts`);
      if (new Set(q.opts).size !== q.opts.length) errors.push(`${where} → opts tiene opciones repetidas`);
    } else if (q.a.length === 0) errors.push(`${where} → no tiene respuestas aceptadas`);
    if (!q.why.trim()) errors.push(`${where} → falta la explicación (why)`);
  });
  for (const w of weeks) {
    for (const cat of Object.keys(w.cats))
      if (!bank.some((q) => q.week === w.id && q.cat === cat)) errors.push(`Semana ${w.id}: el tema "${cat}" no tiene preguntas`);
  }
  return errors;
}
