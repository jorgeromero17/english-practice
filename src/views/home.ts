import { h } from '../lib/dom';
import { masteredCount } from '../lib/progress';
import { WEEKS } from '../data/weeks';
import { questionsOf } from '../data/queries';
import type { Nav } from './types';

/** Lista de semanas. */
export function HomeView(nav: Nav) {
  return h('div', { class: 'grid gap-3' }, ...WEEKS.map((w) => {
    const total = Object.keys(w.cats).length;
    const mastered = masteredCount(w);
    return h('button', { type: 'button', class: 'card week-card', on: { click: () => nav.topics(w) } },
      h('header', null,
        h('div', { class: 'flex items-start justify-between gap-3' },
          h('h2', null, w.title),
          h('span', { class: 'badge shrink-0', 'data-variant': 'secondary' }, `${questionsOf(w).length} preguntas`)),
        h('p', null, w.desc)),
      mastered > 0 && h('section', { class: 'flex items-center gap-3' },
        h('div', { class: 'progress h-1.5 flex-1' }, h('span', { class: 'bg-success', style: `width:${(mastered / total) * 100}%` })),
        h('span', { class: 'text-xs font-semibold text-success whitespace-nowrap' }, `✓ ${mastered}/${total} dominados`)));
  }));
}
