import { h } from '../lib/dom';
import { NEED, resetWeek, topicState } from '../lib/progress';
import { shuffle } from '../lib/random';
import { questionsOf } from '../data/queries';
import type { Week } from '../data/types';
import { Button, Dot, Icon, PageHeader, StreakStatus, topicColor, type View } from './components';
import type { Nav } from './types';

/** Selección de temas de una semana. `selected` se conserva entre rondas. */
export function TopicsView(nav: Nav, week: Week, selected: Set<string>): View {
  const qs = questionsOf(week);
  const cats = Object.keys(week.cats);
  const count = (cat: string) => qs.filter((q) => q.cat === cat).length;
  const chosen = () => qs.filter((q) => selected.has(q.cat));
  const rerender = () => nav.topics(week);
  const allOn = cats.every((c) => selected.has(c));

  const chips = cats.map((cat) => {
    const on = selected.has(cat);
    return h('button', {
      type: 'button', class: 'topic-chip', 'aria-pressed': String(on),
      on: { click: () => { on ? selected.delete(cat) : selected.add(cat); rerender(); } },
    },
      h('span', { class: 'check' }, Icon('check')),
      h('span', { class: 'flex items-center gap-2 pr-6 text-sm font-medium text-foreground' }, Dot(topicColor(week, cat)), week.cats[cat]),
      h('span', { class: 'flex w-full items-center justify-between gap-2' },
        h('span', { class: 'font-mono text-xs' }, `${count(cat)} preg.`),
        StreakStatus(week.id, cat)));
  });

  const total = chosen().length;
  const mastered = cats.filter((c) => topicState(week.id, c).mastered).length;

  const reset = Button(`Reiniciar progreso de ${week.title}`, { variant: 'ghost', size: 'sm', icon: 'restart_alt', class: '-ml-2 text-muted-foreground' });
  reset.addEventListener('click', () => {
    if (reset.dataset.confirm) { resetWeek(week); return; }
    reset.dataset.confirm = '1';
    reset.dataset.variant = 'destructive';
    reset.lastChild!.textContent = '¿Seguro? Toca otra vez para borrar rachas y temas dominados';
  });

  return h('div', null,
    PageHeader({
      back: { label: 'Semanas', onClick: nav.home },
      eyebrow: `${week.title} · ${mastered}/${cats.length} dominados`,
      title: '¿Qué quieres practicar?',
      subtitle: week.desc,
    }),
    h('div', { class: 'mb-3 flex items-center justify-between' },
      h('p', { class: 'text-sm text-muted-foreground' }, `${selected.size} de ${cats.length} temas`),
      Button(allOn ? 'Quitar todos' : 'Elegir todos', {
        variant: 'ghost', size: 'sm', icon: allOn ? 'close' : 'done_all',
        onClick: () => { allOn ? selected.clear() : cats.forEach((c) => selected.add(c)); rerender(); },
      })),
    h('div', { class: 'grid grid-cols-2 gap-2 sm:grid-cols-3' }, ...chips),
    h('div', { class: 'mt-6 grid gap-2 text-sm text-muted-foreground' },
      h('p', { class: 'flex gap-2' }, Icon('info', { class: 'text-base' }),
        h('span', null, `Un tema queda dominado con ${NEED} rondas seguidas sin errores. No importan mayúsculas, acentos ni signos; con `, h('i', null, 'will'), ' vale la contracción.'))),
    h('div', { class: 'mt-4' }, reset),
    h('div', { class: 'action-bar' },
      h('span', { class: 'text-sm text-muted-foreground' }, h('b', { class: 'font-mono text-foreground' }, total), ' preguntas'),
      Button('Empezar', { iconRight: 'arrow_forward', disabled: !total, onClick: () => nav.start(week, shuffle(chosen()), false) })));
}
