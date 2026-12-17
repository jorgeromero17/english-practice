/** Componentes de interfaz (clases de Basecoat = estilo shadcn/ui + íconos de Google). */
import { h } from '../lib/dom';
import type { IconName } from '../lib/icons';
import { NEED, topicState } from '../lib/progress';
import type { Week } from '../data/types';

export type Child = Parameters<typeof h>[2];
type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive';

/** Vista de una pantalla; onKey recibe los atajos de teclado mientras está visible. */
export type View = HTMLElement & { onKey?: (e: KeyboardEvent) => void };

export function Icon(name: IconName, opts: { fill?: boolean; class?: string } = {}) {
  return h('span', { class: `icon ${opts.class ?? ''}`, 'data-fill': opts.fill, 'aria-hidden': 'true' }, name);
}

export function Button(
  label: Child,
  opts: {
    variant?: Variant; size?: 'sm' | 'lg' | 'xs' | 'icon'; onClick?: () => void; disabled?: boolean; class?: string;
    icon?: IconName; iconRight?: IconName; title?: string; ariaLabel?: string;
  } = {},
) {
  return h('button', {
    type: 'button',
    class: `btn ${opts.class ?? ''}`,
    'data-variant': opts.variant,
    'data-size': opts.size,
    disabled: opts.disabled,
    title: opts.title,
    'aria-label': opts.ariaLabel,
    on: opts.onClick ? { click: opts.onClick } : undefined,
  }, opts.icon && Icon(opts.icon), label, opts.iconRight && Icon(opts.iconRight));
}

/** Color del tema según su posición en la semana (1…9). */
export const topicColor = (week: Week, cat: string) => `var(--topic-${(Object.keys(week.cats).indexOf(cat) % 9) + 1})`;

export const Dot = (color: string) => h('span', { class: 'dot', style: `--c:${color}` });

export function TopicBadge(week: Week, cat: string) {
  return h('span', { class: 'badge gap-1.5 font-medium', 'data-variant': 'outline' }, Dot(topicColor(week, cat)), week.cats[cat]);
}

export function ProgressBar(pct: number, opts: { label?: string; class?: string; barClass?: string } = {}) {
  return h('div', {
    class: `progress h-1.5 ${opts.class ?? ''}`, role: 'progressbar', 'aria-valuenow': Math.round(pct), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': opts.label,
  }, h('span', { class: opts.barClass, style: `width:${pct}%` }));
}

/** Botón "atrás" + título de la pantalla. */
export function PageHeader(opts: { back?: { label: string; onClick: () => void }; eyebrow?: string; title: string; subtitle?: Child }) {
  return h('div', { class: 'mb-6 grid gap-1' },
    opts.back && Button(opts.back.label, { variant: 'ghost', size: 'sm', icon: 'arrow_back', onClick: opts.back.onClick, class: '-ml-2 mb-2 w-fit text-muted-foreground' }),
    opts.eyebrow && h('p', { class: 'font-mono text-xs uppercase tracking-widest text-primary' }, opts.eyebrow),
    h('h1', { class: 'text-2xl font-semibold tracking-tight sm:text-3xl' }, opts.title),
    opts.subtitle && h('p', { class: 'text-muted-foreground' }, opts.subtitle));
}

/** Racha (▮▮▯) o "Dominado". */
export function StreakStatus(weekId: number, cat: string) {
  const st = topicState(weekId, cat);
  if (st.mastered)
    return h('span', { class: 'flex items-center gap-1 text-xs font-medium text-primary' },
      Icon('workspace_premium', { fill: true, class: 'text-sm' }), st.streak < NEED ? `Dominado · ${st.streak}/${NEED}` : 'Dominado');
  return h('span', { class: 'flex items-center gap-1', title: `Racha: ${st.streak} de ${NEED} rondas sin errores`, 'aria-label': `Racha ${st.streak} de ${NEED}` },
    ...Array.from({ length: NEED }, (_, i) => h('span', { class: `h-1 w-4 rounded-full ${i < st.streak ? 'bg-primary' : 'bg-border'}` })));
}

/** Aviso con ícono. */
export function Note(icon: IconName, ...children: Child[]) {
  return h('div', { class: 'note', role: 'status' }, Icon(icon, { class: 'text-primary' }), h('div', { class: 'grid gap-1' }, ...children));
}

export const Kbd = (k: string) => h('kbd', { class: 'kbd' }, k);
