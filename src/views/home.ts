import { h } from '../lib/dom';
import { masteredCount } from '../lib/progress';
import { WEEKS } from '../data/weeks';
import { BANK } from '../data/bank';
import { questionsOf } from '../data/queries';
import { Icon, PageHeader, ProgressBar, type View } from './components';
import type { Nav } from './types';

function Stat(icon: Parameters<typeof Icon>[0], value: string | number, label: string) {
  return h('div', { class: 'stat' },
    h('span', { class: 'stat-label' }, Icon(icon, { class: 'text-sm' }), label),
    h('span', { class: 'stat-value' }, value));
}

/** Lista de semanas. */
export function HomeView(nav: Nav): View {
  const totalTopics = WEEKS.reduce((n, w) => n + Object.keys(w.cats).length, 0);
  const mastered = WEEKS.reduce((n, w) => n + masteredCount(w), 0);

  return h('div', null,
    PageHeader({ eyebrow: 'EduCourse · English', title: '¿Qué repasamos hoy?', subtitle: 'Elige una semana y practica sus temas. Domina cada tema con 3 rondas seguidas sin errores.' }),
    h('div', { class: 'mb-8 grid grid-cols-3 gap-2 sm:gap-3' },
      Stat('layers', WEEKS.length, 'Semanas'),
      Stat('quiz', BANK.length, 'Preguntas'),
      Stat('workspace_premium', `${mastered}/${totalTopics}`, 'Dominados')),
    h('div', { class: 'grid gap-3 sm:grid-cols-2' }, ...WEEKS.map((w) => {
      const total = Object.keys(w.cats).length;
      const done = masteredCount(w);
      return h('button', { type: 'button', class: 'week-card group', on: { click: () => nav.topics(w) } },
        h('div', { class: 'flex items-center justify-between' },
          h('span', { class: 'font-mono text-xs text-muted-foreground' }, `W${String(w.id).padStart(2, '0')} · ${questionsOf(w).length} preguntas`),
          Icon('arrow_forward', { class: 'text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary' })),
        h('div', { class: 'grid gap-1' },
          h('h2', { class: 'text-lg font-semibold tracking-tight' }, w.title),
          h('p', { class: 'line-clamp-2 text-sm text-muted-foreground' }, w.desc)),
        h('div', { class: 'mt-auto grid gap-1.5' },
          h('div', { class: 'flex justify-between text-xs text-muted-foreground' },
            h('span', null, `${total} temas`),
            h('span', { class: done ? 'text-primary font-medium' : '' }, done ? `${done}/${total} dominados` : 'Sin dominar')),
          ProgressBar((done / total) * 100, { label: 'Temas dominados' })));
    })));
}
