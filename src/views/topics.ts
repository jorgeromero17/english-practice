import { h } from '../lib/dom';
import { NEED, resetWeek, topicState } from '../lib/progress';
import { shuffle } from '../lib/random';
import { questionsOf } from '../data/queries';
import type { Week } from '../data/types';
import { Breadcrumb, Button, Card, StreakStatus, topicColor } from './components';
import type { Nav } from './types';

/** Selección de temas de una semana. `selected` se conserva entre rondas. */
export function TopicsView(nav: Nav, week: Week, selected: Set<string>) {
  const qs = questionsOf(week);
  const count = (cat: string) => qs.filter((q) => q.cat === cat).length;
  const chosen = () => qs.filter((q) => selected.has(q.cat));
  const rerender = () => nav.topics(week);

  const chips = Object.entries(week.cats).map(([cat, name]) => {
    const on = selected.has(cat);
    return h('button', {
      type: 'button',
      class: 'topic-chip',
      'aria-pressed': String(on),
      'data-mastered': topicState(week.id, cat).mastered || undefined,
      style: `--chip:${topicColor(week, cat)}`,
      on: { click: () => { on ? selected.delete(cat) : selected.add(cat); rerender(); } },
    },
      h('span', { class: 'text-xl font-semibold text-foreground' }, count(cat)),
      h('span', { class: 'text-xs leading-tight' }, name),
      StreakStatus(week.id, cat));
  });

  const total = chosen().length;
  const reset = Button(`Reiniciar progreso de ${week.title}`, { variant: 'link', size: 'sm', class: 'text-muted-foreground px-0' });
  reset.addEventListener('click', () => {
    if (reset.dataset.confirm) { resetWeek(week); return; }
    reset.dataset.confirm = '1';
    reset.textContent = '¿Seguro? Toca otra vez para borrar las rachas y temas dominados de esta semana';
    reset.dataset.variant = 'destructive';
  });

  return Card({},
    h('header', null,
      Breadcrumb('Semanas', nav.home, week.title),
      h('h2', { class: 'mt-2' }, '¿Qué quieres practicar?'),
      h('p', null,
        'Toca un tema para incluirlo o quitarlo. Las preguntas salen en orden aleatorio. Un tema queda ',
        h('b', null, 'dominado'), ` cuando lo completas ${NEED} veces seguidas sin errores (los puntos muestran tu racha).`)),
    h('section', { class: 'grid gap-4' },
      h('div', { class: 'grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-2' }, ...chips),
      h('p', { class: 'text-sm text-muted-foreground' },
        'No importan las mayúsculas, los acentos, los guiones ni el signo de interrogación. Con ',
        h('i', null, 'will'), ' puedes usar la forma completa o la contracción (', h('i', null, "won't"), ', ', h('i', null, "I'll"), ').')),
    h('footer', { class: 'flex flex-col items-start gap-3' },
      Button(`Empezar (${total} preguntas)`, { disabled: !total, onClick: () => nav.start(week, shuffle(chosen()), false) }),
      reset));
}
