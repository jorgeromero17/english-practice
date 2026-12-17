/** Arranque de la app y navegación entre pantallas. */
import { mount } from '../lib/dom';
import { onProgressChange, recordRound } from '../lib/progress';
import { shuffle } from '../lib/random';
import { warmUpVoices } from '../lib/speech';
import type { Question, Week } from '../data/types';
import { HomeView } from '../views/home';
import { TopicsView } from '../views/topics';
import { QuestionView } from '../views/question';
import { SummaryView, tallyByTopic } from '../views/summary';
import type { Nav, Session } from '../views/types';
import { initAuthBar } from './auth-bar';

const root = document.getElementById('app')!;

type Screen = { name: 'home' } | { name: 'topics'; week: Week } | { name: 'quiz' } | { name: 'summary' };
let screen: Screen = { name: 'home' };
/** Temas elegidos por semana (se conservan al volver a la pantalla de temas). */
const selection = new Map<number, Set<string>>();

function show(next: Screen, view: HTMLElement) {
  const changed = next.name !== screen.name;
  screen = next;
  mount(root, view);
  if (changed) window.scrollTo({ top: 0 });
}

const nav: Nav = {
  home() {
    show({ name: 'home' }, HomeView(nav));
  },
  topics(week: Week) {
    if (!selection.has(week.id)) selection.set(week.id, new Set(Object.keys(week.cats)));
    show({ name: 'topics', week }, TopicsView(nav, week, selection.get(week.id)!));
  },
  start(week: Week, items: Question[], isRetry: boolean) {
    const session: Session = { week, items: isRetry ? shuffle(items) : items, idx: 0, results: [], isRetry };
    show({ name: 'quiz' }, QuestionView(nav, session));
  },
  next(s: Session) {
    s.idx++;
    if (s.idx < s.items.length) show({ name: 'quiz' }, QuestionView(nav, s));
    else {
      // Las rachas se actualizan aquí, una sola vez por ronda ("Repetir solo los errores" no cuenta).
      const changes = s.isRetry ? [] : recordRound(s.week, tallyByTopic(s.results));
      show({ name: 'summary' }, SummaryView(nav, s, changes));
    }
  },
};

// Si el progreso cambia (sincronización, reinicio), repinta solo las pantallas de selección.
onProgressChange(() => {
  if (screen.name === 'home') nav.home();
  else if (screen.name === 'topics') nav.topics(screen.week);
});

warmUpVoices();
nav.home();
initAuthBar();
