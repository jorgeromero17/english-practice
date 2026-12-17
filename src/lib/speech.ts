/** Pronunciación aproximada de cada letra, en español. */
const APPROX: Record<string, string> = {
  A:'éi', B:'bi', C:'si', D:'di', E:'i', F:'ef', G:'yi', H:'éich', I:'ái', J:'yéi', K:'kéi', L:'el', M:'em',
  N:'en', O:'óu', P:'pi', Q:'kiú', R:'ar', S:'es', T:'ti', U:'iú', V:'vi', W:'dábel-iu', X:'eks', Y:'uái', Z:'zi',
};

/** Agrupa letras repetidas ("double s"). */
function groupLetters(word: string, f: (l: string) => string): string[] {
  const out: string[] = [], w = word.toUpperCase();
  for (let i = 0; i < w.length; i++) {
    if (w[i + 1] === w[i]) { out.push('double ' + f(w[i])); i++; }
    else out.push(f(w[i]));
  }
  return out;
}

export const spellApprox = (w: string) => groupLetters(w, (l) => APPROX[l] ?? l).join(' · ');
export const spellSpeech = (w: string) => groupLetters(w, (l) => l).join(', ');

/** Lee un texto en inglés. Devuelve false si el navegador no tiene voz. */
export function speak(text: string): boolean {
  try {
    if (!('speechSynthesis' in window)) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.7;
    const voice = speechSynthesis.getVoices().find((v) => v.lang?.startsWith('en'));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

/** Algunos navegadores cargan las voces de forma diferida. */
export function warmUpVoices() {
  try { if ('speechSynthesis' in window) speechSynthesis.getVoices(); } catch {}
}
