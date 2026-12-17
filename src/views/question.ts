import { h, withBlanks } from '../lib/dom';
import { capitalWarning, correctText, isCorrect } from '../lib/grading';
import { shuffle } from '../lib/random';
import { speak, spellApprox, spellSpeech } from '../lib/speech';
import type { Question } from '../data/types';
import { Button, Icon, Kbd, ProgressBar, TopicBadge, type View } from './components';
import type { Nav, Session } from './types';

/** Botón que lee un texto; si no hay voz, lo avisa. */
function SpeakButton(label: string, text: string, fallback: string) {
  const b = Button(label, { variant: 'outline', size: 'sm', icon: 'volume_up' });
  b.addEventListener('click', () => { if (!speak(text)) b.lastChild!.textContent = fallback; });
  return b;
}

function Prompt(q: Question) {
  if (!q.big && !q.sub && q.type !== 'listen') return null;
  return h('div', { class: 'prompt-panel' },
    q.big && h('div', { class: `prompt-big ${q.sentence ? 'is-sentence' : ''}` }, ...withBlanks(q.big)),
    q.sub && h('div', { class: 'hint-box' }, q.sub),
    q.type === 'listen' && SpeakButton('Escuchar deletreo', spellSpeech(q.word), 'Audio no disponible: usa la guía'),
    q.type === 'listen' && h('div', { class: 'hint-box' }, spellApprox(q.word)));
}

function Feedback(q: Question, ok: boolean, given: string) {
  const warn = ok ? capitalWarning(q, given) : null;
  return h('div', { class: 'feedback view-enter', 'data-ok': String(ok), role: 'status' },
    Icon(ok ? 'check_circle' : 'cancel', { fill: true, class: `text-xl ${ok ? 'text-success' : 'text-destructive'}` }),
    h('div', { class: 'grid gap-1.5' },
      h('p', { class: 'font-medium' }, ok ? '¡Correcto!' : h('span', null, 'Respuesta correcta: ', h('b', { class: 'font-semibold' }, correctText(q)))),
      warn && h('p', { class: 'flex items-center gap-1.5 font-medium text-warning' }, Icon('warning', { class: 'text-base' }), warn),
      h('p', { class: 'text-muted-foreground' }, q.why),
      q.pr && h('p', { class: 'flex flex-wrap items-center gap-2 text-muted-foreground' },
        'Pronunciación: ', h('b', { class: 'font-mono text-foreground' }, q.pr),
        SpeakButton('Escuchar', q.say ?? (q.type === 'mc' ? q.a : q.a[0]), 'Audio no disponible'))));
}

/** Una pregunta de la ronda. Atajos: 1–4 eligen opción, Enter revisa / avanza. */
export function QuestionView(nav: Nav, s: Session): View {
  const q = s.items[s.idx];
  const last = s.idx === s.items.length - 1;
  let answered = false;

  const feedback = h('div', { 'aria-live': 'polite' });
  const nextBtn = Button(last ? 'Ver resultado' : 'Siguiente', { iconRight: last ? 'emoji_events' : 'arrow_forward', onClick: () => nav.next(s), class: 'hidden' });
  const hint = h('span', { class: 'hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex' });
  const actions = h('div', { class: 'mt-6 flex items-center justify-between gap-3' }, hint, h('div', { class: 'ml-auto flex gap-2' }, nextBtn));

  function finish(ok: boolean, given: string) {
    answered = true;
    s.results.push({ q, ok, given });
    feedback.replaceChildren(Feedback(q, ok, given));
    nextBtn.classList.remove('hidden');
    hint.replaceChildren(Kbd('Enter'), 'para continuar');
    nextBtn.focus();
  }

  let answerArea: HTMLElement;
  let pick: ((i: number) => void) | null = null;
  if (q.type === 'mc') {
    const values = shuffle(q.opts);
    const opts = values.map((o) => Button(h('span', { class: 'flex-1' }, o), { variant: 'outline', class: 'option' }));
    opts.forEach((b, i) => b.prepend(Kbd(String(i + 1))));
    pick = (i) => {
      if (answered || !opts[i]) return;
      const ok = isCorrect(q, values[i]);
      opts.forEach((x, j) => { x.disabled = true; if (values[j] === q.a) x.dataset.state = 'correct'; });
      if (!ok) opts[i].dataset.state = 'wrong';
      finish(ok, values[i]);
    };
    opts.forEach((b, i) => b.addEventListener('click', () => pick!(i)));
    answerArea = h('div', { class: 'grid gap-2 sm:grid-cols-2' }, ...opts);
    hint.replaceChildren('Usa ', Kbd('1'), '–', Kbd(String(opts.length)), ' para responder');
  } else {
    const input = h('input', {
      type: 'text', class: 'input h-12 text-base', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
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
    const checkBtn = Button('Revisar', { icon: 'check', onClick: check });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); answered ? nav.next(s) : check(); } });
    actions.lastElementChild!.prepend(checkBtn);
    hint.replaceChildren(Kbd('Enter'), 'para revisar');
    answerArea = input;
    queueMicrotask(() => input.focus());
  }

  const view: View = h('div', null,
    h('div', { class: 'mb-6 flex items-center gap-3' },
      Button('', { variant: 'ghost', size: 'icon', icon: 'close', onClick: () => nav.topics(s.week), ariaLabel: 'Salir de la ronda', title: 'Salir' }),
      ProgressBar(((s.idx + (answered ? 1 : 0)) / s.items.length) * 100, { label: 'Avance de la ronda', class: 'flex-1' }),
      h('span', { class: 'font-mono text-xs text-muted-foreground tabular-nums' }, `${s.idx + 1}/${s.items.length}`)),
    h('div', { class: 'surface p-5 sm:p-6' },
      h('div', { class: 'mb-4 flex flex-wrap items-center gap-2' },
        TopicBadge(s.week, q.cat),
        s.isRetry && h('span', { class: 'badge', 'data-variant': 'secondary' }, Icon('replay', { class: 'text-sm' }), 'Repaso de errores')),
      h('h2', { class: 'mb-5 text-lg font-medium' }, q.q),
      h('div', { class: 'grid gap-4' }, Prompt(q), answerArea, feedback),
      actions));

  view.onKey = (e) => {
    if (pick && !answered && /^[1-9]$/.test(e.key)) { e.preventDefault(); pick(Number(e.key) - 1); }
  };
  return view;
}
