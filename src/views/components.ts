/** Componentes de interfaz (clases de Basecoat = estilo shadcn/ui). */
import { h } from '../lib/dom';
import { NEED, topicState } from '../lib/progress';
import type { Week } from '../data/types';

type Child = Parameters<typeof h>[2];
type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive';

export function Button(
  label: Child,
  opts: { variant?: Variant; size?: 'sm' | 'lg' | 'xs'; onClick?: () => void; disabled?: boolean; class?: string; id?: string } = {},
) {
  return h('button', {
    type: 'button',
    class: `btn ${opts.class ?? ''}`,
    'data-variant': opts.variant,
    'data-size': opts.size,
    disabled: opts.disabled,
    id: opts.id,
    on: opts.onClick ? { click: opts.onClick } : undefined,
  }, label);
}

export function Card(opts: { class?: string } = {}, ...children: Child[]) {
  return h('div', { class: `card ${opts.class ?? ''}` }, ...children);
}

/** Color del tema según su posición en la semana (1…9). */
export const topicColor = (week: Week, cat: string) => `var(--topic-${(Object.keys(week.cats).indexOf(cat) % 9) + 1})`;

export function TopicBadge(week: Week, cat: string) {
  return h('span', { class: 'badge', 'data-variant': 'outline', style: `color:${topicColor(week, cat)};border-color:currentColor` }, week.cats[cat]);
}

export function ProgressBar(pct: number, label?: string) {
  return h('div', { class: 'progress h-1.5', role: 'progressbar', 'aria-valuenow': Math.round(pct), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': label },
    h('span', { style: `width:${pct}%` }));
}

/** "← Semanas / Semana 3" */
export function Breadcrumb(backLabel: string, onBack: () => void, current: string) {
  return h('nav', { class: 'flex items-center gap-1 text-sm text-muted-foreground', 'aria-label': 'Navegación' },
    Button(`← ${backLabel}`, { variant: 'ghost', size: 'sm', onClick: onBack, class: '-ml-2' }),
    h('span', null, '/'),
    h('span', { class: 'px-2 text-foreground font-medium' }, current));
}

/** Racha (● ● ○) o "✓ Dominado". */
export function StreakStatus(weekId: number, cat: string) {
  const st = topicState(weekId, cat);
  if (st.mastered)
    return h('span', { class: 'text-xs font-semibold text-success' }, `✓ Dominado${st.streak < NEED ? ` · racha ${st.streak}/${NEED}` : ''}`);
  return h('span', { class: 'flex gap-1', 'aria-label': `Racha ${st.streak} de ${NEED}` },
    ...Array.from({ length: NEED }, (_, i) => h('span', { class: `size-2 rounded-full ${i < st.streak ? 'bg-primary' : 'bg-border'}` })));
}

export function Alert(kind: 'info' | 'success' | 'destructive', ...children: Child[]) {
  return h('div', { class: `alert alert-${kind}`, role: kind === 'destructive' ? 'alert' : 'status', 'data-variant': kind === 'destructive' ? 'destructive' : undefined },
    h('div', null, ...children));
}
