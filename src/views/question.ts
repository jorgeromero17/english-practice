import { h, withBlanks } from '../lib/dom';
import { capitalWarning, correctText, isCorrect } from '../lib/grading';
import { shuffle } from '../lib/random';
import { speak, spellApprox, spellSpeech } from '../lib/speech';
import type { Question } from '../data/types';
import { Alert, Breadcrumb, Button, Card, ProgressBar, TopicBadge } from './components';
import type { Nav, Session } from './types';

/** Botón que lee un texto; si no hay voz, lo avisa. */
function SpeakButton(label: string, text: string, fallback: string) {
  const b = Button(label, { variant: 'outline', size: 'sm' });
  b.addEventListener('click', () => { if (!speak(text)) b.textContent = fallback; });
  return b;
}

function Prompt(q: Question) {
  return h('div', { class: 'grid gap-3' },
    q.big && h('div', { class: `prompt-big ${q.sentence ? 'is-sentence' : ''}` }, ...withBlanks(q.big)),
    q.sub && h('div', { class: 'hint-box' }, `🔊 ${q.sub}`),
    q.type === 'listen' && h('div', { class: 'grid justify-items-center gap-3' },
      SpeakButton('🔊 Escuchar deletreo', spellSpeech(q.word), 'Audio no disponible: usa la guía'),
      h('div', { class: 'hint-box w-full' }, spellApprox(q.word))));
}

function Feedback(q: Question, ok: boolean, given: string) {
  const warn = ok ? capitalWarning(q, given) : null;
  return Alert(ok ? 'success' : 'destructive',
    h('strong', { class: 'block' }, ok ? '✔ ¡Correcto!' : h('span', null, '✘ Respuesta correcta: ', h('b', { class: 'text-foreground' }, correctText(q)))),
    warn && h('p', { class: 'text-warning font-semibold' }, `⚠ ${warn}`),
    h('p', { class: 'text-foreground/85' }, q.why),
    q.pr && h('p', { class: 'flex flex-wrap items-center gap-2 text-foreground/85' },
      '🔊 Pronunciación: ', h('b', null, q.pr),
      SpeakButton('Escuchar', q.say ?? (q.type === 'mc' ? q.a : q.a[0]), 'Audio no disponible')));
}

/** Una pregunta de la ronda. */
export function QuestionView(nav: Nav, s: Session) {
  const q = s.items[s.idx];
  const last = s.idx === s.items.length - 1;
  let answered = false;

  const feedback = h('div', { 'aria-live': 'polite' });
  const nextBtn = Button(last ? 'Ver resultado' : 'Siguiente →', { onClick: () => nav.next(s), class: 'hidden' });
  const actions = h('footer', { class: 'flex gap-2' }, nextBtn);

  function finish(ok: boolean, given: string) {
    answered = true;
    s.results.push({ q, ok, given });
    feedback.replaceChildren(Feedback(q, ok, given));
    nextBtn.classList.remove('hidden');
    nextBtn.focus();
  }

  let answerArea: HTMLElement;
  if (q.type === 'mc') {
    const opts = shuffle(q.opts).map((o) => Button(o, { variant: 'outline', class: 'option h-auto min-h-11 whitespace-normal' }));
    opts.forEach((b, _i, all) => b.addEventListener('click', () => {
      if (answered) return;
      const given = b.textContent ?? '';
      const ok = isCorrect(q, given);
      all.forEach((x) => { x.disabled = true; if (x.textContent === q.a) x.dataset.state = 'correct'; });
      if (!ok) b.dataset.state = 'wrong';
      finish(ok, given);
    }));
    answerArea = h('div', { class: 'grid grid-cols-2 gap-2' }, ...opts);
  } else {
    const input = h('input', {
      type: 'text', class: 'input h-11 text-base', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
      placeholder: q.type === 'listen' ? 'Escribe la palabra…' : q.pron ? 'Ej.: como suena en español…' : 'Escribe tu respuesta…',
      'aria-label': 'Tu respuesta',
    });
    const check = () => {
      if (answered) return;
      if (!input.value.trim()) { input.focus(); return; }
      input.disabled = true;
      checkBtn.remove();
      finish(isCorrect(q, input.value), input.value);
    };
    const checkBtn = Button('Revisar', { onClick: check });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') answered ? nav.next(s) : check(); });
    actions.prepend(checkBtn);
    answerArea = input;
    queueMicrotask(() => input.focus());
  }

  return Card({},
    h('header', { class: 'grid gap-3' },
      Breadcrumb('Salir', () => nav.topics(s.week), s.week.title),
      h('div', { class: 'flex items-center justify-between text-sm text-muted-foreground' },
        TopicBadge(s.week, q.cat), h('span', null, `${s.idx + 1} / ${s.items.length}`)),
      ProgressBar((s.idx / s.items.length) * 100, 'Avance de la ronda'),
      h('h2', { class: 'mt-2 text-lg' }, q.q)),
    h('section', { class: 'grid gap-4' }, Prompt(q), answerArea, feedback),
    actions);
}
