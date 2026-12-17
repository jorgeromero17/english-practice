/** Helper mínimo para crear elementos sin innerHTML (el texto siempre se escapa). */
type Child = Node | string | number | false | null | undefined | Child[];
type Props = {
  class?: string;
  style?: string;
  on?: Partial<{ [K in keyof HTMLElementEventMap]: (e: HTMLElementEventMap[K]) => void }>;
  [attr: string]: unknown;
};

export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props | null = null, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'on') {
      for (const [ev, fn] of Object.entries(value as object)) el.addEventListener(ev, fn as EventListener);
    } else if (key === 'class') el.className = String(value);
    else if (key in el && typeof value !== 'string') (el as any)[key] = value;
    else el.setAttribute(key, value === true ? '' : String(value));
  }
  append(el, children);
  return el;
}

export function append(el: Node, children: Child[]) {
  for (const c of children.flat(Infinity as 1) as Child[]) {
    if (c === null || c === undefined || c === false) continue;
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

/** Reemplaza el contenido de un contenedor. */
export function mount(root: Element, ...children: Child[]) {
  root.replaceChildren();
  append(root, children);
}

/** Texto con espacios en blanco: convierte `<span class="blank"></span>` en un subrayado. */
export function withBlanks(text: string): Child[] {
  return text.split(/<span class=["']blank["']><\/span>/).flatMap((part, i) => (i ? [h('span', { class: 'blank' }), part] : [part]));
}

/** El mismo texto, plano: el espacio se muestra como ___. */
export const plain = (s: string) => s.replace(/<span class=["']blank["']><\/span>/g, '___').replace(/<[^>]+>/g, '');
