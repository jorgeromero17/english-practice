import { h, plain } from '../lib/dom';
import { correctText } from '../lib/grading';
import type { IconName } from '../lib/icons';
import { NEED, type RoundChange } from '../lib/progress';
import { spellApprox } from '../lib/speech';
import { Button, Dot, Icon, PageHeader, StreakStatus, topicColor, type View } from './components';
import type { Nav, Session } from './types';

/** Aciertos y total por tema. */
export function tallyByTopic(results: Session['results']) {
  const byCat: Record<string, { ok: number; n: number }> = {};
  for (const r of results) {
    const c = (byCat[r.q.cat] ??= { ok: 0, n: 0 });
    c.n++;
    if (r.ok) c.ok++;
  }
  return byCat;
}

const CHANGE: Record<RoundChange['kind'], { icon: IconName; cls: string }> = {
  mastered: { icon: 'workspace_premium', cls: 'text-primary' },
  streak: { icon: 'local_fire_department', cls: 'text-primary' },
  still: { icon: 'check_circle', cls: 'text-success' },
  reset: { icon: 'restart_alt', cls: 'text-muted-foreground' },
};

function changeText(c: RoundChange): (string | HTMLElement)[] {
  const t = h('b', { class: 'font-medium text-foreground' }, c.topic);
  switch (c.kind) {
    case 'mastered': return ['¡Dominaste ', t, '!'];
    case 'streak': return [t, ` · racha ${c.streak}/${NEED} sin errores`];
    case 'still': return [t, ' · sigue dominado, otra ronda perfecta'];
    case 'reset': return [t, ` · la racha vuelve a 0 (${c.errors} error${c.errors > 1 ? 'es' : ''})${c.mastered ? ', sigue dominado' : ''}`];
  }
}

function message(p: number, weekTitle: string) {
  if (p >= 0.9) return '¡Excelente!';
  if (p >= 0.7) return '¡Muy bien! Repasa los errores';
  if (p >= 0.5) return 'Vas bien, sigue practicando';
  return `Repasa la ${weekTitle} y vuelve a intentarlo`;
}

/** Resultado de la ronda. `changes`: cómo cambiaron las rachas (vacío en "Repetir solo los errores"). */
export function SummaryView(nav: Nav, s: Session, changes: RoundChange[]): View {
  const { week, results } = s;
  const ok = results.filter((r) => r.ok).length;
  const wrong = results.filter((r) => !r.ok);
  const pct = Math.round((ok / results.length) * 100);
  const byCat = tallyByTopic(results);

  const hero = h('div', { class: 'surface mb-4 flex flex-col items-center gap-5 p-6 sm:flex-row sm:p-8' },
    h('div', { class: 'score-ring shrink-0', style: `--p:${pct}` },
      h('div', { class: 'text-center' },
        h('p', { class: 'font-mono text-3xl font-semibold tabular-nums' }, `${pct}%`),
        h('p', { class: 'font-mono text-xs text-muted-foreground' }, `${ok}/${results.length}`))),
    h('div', { class: 'grid gap-1 text-center sm:text-left' },
      h('p', { class: 'font-mono text-xs uppercase tracking-widest text-primary' }, s.isRetry ? 'Repaso de errores' : 'Resultado'),
      h('h2', { class: 'text-2xl font-semibold tracking-tight' }, message(ok / results.length, week.title)),
      h('p', { class: 'text-sm text-muted-foreground' },
        s.isRetry ? 'Esta ronda fue solo de errores, así que no cuenta para las rachas.' : wrong.length ? `${wrong.length} para repasar abajo.` : 'Sin errores en toda la ronda.')));

  const topics = h('div', { class: 'mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3' },
    ...Object.keys(week.cats).filter((c) => byCat[c]).map((c) => h('div', { class: 'topic-chip', 'aria-pressed': 'true' },
      h('span', { class: 'flex items-center gap-2 text-sm font-medium text-foreground' }, Dot(topicColor(week, c)), week.cats[c]),
      h('span', { class: 'flex w-full items-center justify-between' },
        h('span', { class: `font-mono text-sm ${byCat[c].ok === byCat[c].n ? 'text-success' : 'text-foreground'}` }, `${byCat[c].ok}/${byCat[c].n}`),
        StreakStatus(week.id, c)))));

  const progress = changes.length > 0 && h('div', { class: 'surface mb-4 grid gap-2.5 p-4' },
    h('h3', { class: 'text-sm font-semibold' }, 'Progreso'),
    ...changes.map((c) => h('p', { class: 'flex items-center gap-2 text-sm text-muted-foreground' },
      Icon(CHANGE[c.kind].icon, { fill: true, class: `text-lg ${CHANGE[c.kind].cls}` }), h('span', null, ...changeText(c)))));

  const review = wrong.length > 0 && h('div', { class: 'surface mb-4 p-4' },
    h('h3', { class: 'mb-2 flex items-center gap-2 text-sm font-semibold' }, Icon('target', { class: 'text-primary' }), 'Para repasar'),
    h('ul', { class: 'divide-y' }, ...wrong.map(({ q, given }) => h('li', { class: 'grid gap-1 py-3 text-sm' },
      q.big || q.type === 'listen'
        ? h('p', null, h('b', { class: 'font-medium' }, q.type === 'listen' ? spellApprox(q.word) : plain(q.big!)), h('span', { class: 'text-muted-foreground' }, ` — ${q.q}`))
        : h('p', { class: 'font-medium' }, q.q),
      h('p', { class: 'flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs' },
        h('span', { class: 'flex items-center gap-1 text-destructive' }, Icon('close', { class: 'text-sm' }), given),
        h('span', { class: 'flex items-center gap-1 text-success' }, Icon('check', { class: 'text-sm' }), correctText(q)))))));

  return h('div', null,
    PageHeader({ back: { label: week.title, onClick: () => nav.topics(week) }, title: 'Ronda terminada' }),
    hero, topics, progress, review,
    h('div', { class: 'flex flex-wrap justify-center gap-2' },
      wrong.length > 0 && Button('Repetir solo los errores', { icon: 'replay', onClick: () => nav.start(week, wrong.map((r) => r.q), true) }),
      Button('Elegir temas', { variant: 'outline', icon: 'tune', onClick: () => nav.topics(week) })));
}
