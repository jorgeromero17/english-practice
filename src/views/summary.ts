import { h, plain } from '../lib/dom';
import { correctText } from '../lib/grading';
import { NEED, topicState, type RoundChange } from '../lib/progress';
import { spellApprox } from '../lib/speech';
import { Alert, Breadcrumb, Button, Card, StreakStatus } from './components';
import type { Nav, Session } from './types';

function changeText(c: RoundChange): (string | HTMLElement)[] {
  const t = h('b', null, c.topic);
  switch (c.kind) {
    case 'mastered': return ['🏆 ¡Dominaste ', t, '!'];
    case 'streak': return ['🔥 ', t, `: racha ${c.streak}/${NEED} sin errores`];
    case 'still': return ['✓ ', t, ': sigue dominado, otra ronda perfecta'];
    case 'reset': return ['↺ ', t, `: la racha vuelve a 0 (${c.errors} error${c.errors > 1 ? 'es' : ''})${c.mastered ? ' — sigue marcado como dominado' : ''}`];
  }
}

function message(p: number, weekTitle: string) {
  if (p >= 0.9) return '¡Excelente! 🎉';
  if (p >= 0.7) return '¡Muy bien! Repasa los errores 👍';
  if (p >= 0.5) return 'Vas bien, sigue practicando 💪';
  return `Repasa la ${weekTitle} y vuelve a intentarlo 📚`;
}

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

/** Resultado de la ronda. `changes`: cómo cambiaron las rachas (vacío en "Repetir solo los errores"). */
export function SummaryView(nav: Nav, s: Session, changes: RoundChange[]) {
  const { week, results } = s;
  const ok = results.filter((r) => r.ok).length;
  const wrong = results.filter((r) => !r.ok);
  const byCat = tallyByTopic(results);
  const progressBox = s.isRetry
    ? Alert('info', h('p', null, 'Esta ronda fue solo de errores, así que no cuenta para las rachas. Para avanzar, practica el tema completo.'))
    : changes.length > 0 && Alert('info', h('strong', null, 'Progreso'), ...changes.map((c) => h('p', null, ...changeText(c))));

  const review = wrong.length
    ? h('div', { class: 'grid gap-2' },
        h('h3', { class: 'font-semibold' }, 'Para repasar'),
        ...wrong.map(({ q, given }) => h('div', { class: 'border-t pt-2 text-sm' },
          h('p', null, h('b', null, q.type === 'listen' ? spellApprox(q.word) : plain(q.big ?? q.q)), ` — ${q.q}`),
          h('p', null, 'Tu respuesta: ', h('span', { class: 'text-destructive' }, given), ' · Correcta: ', h('span', { class: 'font-semibold text-success' }, correctText(q))))))
    : h('p', { class: 'text-center text-muted-foreground' }, '¡Sin errores! 🙌');

  return Card({},
    h('header', null,
      Breadcrumb('Semanas', nav.home, week.title),
      h('div', { class: 'mt-4 text-center' },
        h('p', { class: 'text-sm text-muted-foreground' }, 'Tu resultado'),
        h('p', { class: 'text-5xl font-bold tracking-tight text-foreground' }, `${ok} / ${results.length}`),
        h('p', { class: 'mt-1 text-foreground' }, message(ok / results.length, week.title)))),
    h('section', { class: 'grid gap-4' },
      h('div', { class: 'grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2' },
        ...Object.keys(week.cats).filter((c) => byCat[c]).map((c) => h('div', { class: 'topic-chip', 'data-mastered': topicState(week.id, c).mastered || undefined },
          h('span', { class: 'text-xl font-semibold text-foreground' }, `${byCat[c].ok}/${byCat[c].n}`),
          h('span', { class: 'text-xs leading-tight' }, week.cats[c]),
          StreakStatus(week.id, c)))),
      progressBox,
      review),
    h('footer', { class: 'flex flex-wrap justify-center gap-2' },
      wrong.length > 0 && Button('Repetir solo los errores', { onClick: () => nav.start(week, wrong.map((r) => r.q), true) }),
      Button('Elegir temas', { variant: 'outline', onClick: () => nav.topics(week) })));
}
