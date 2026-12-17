/** Conecta el menú de cuenta (src/components/AccountMenu.astro) con Firebase. */
import type { User } from 'firebase/auth';

function initials(user: User) {
  const n = (user.displayName || user.email || '?').trim();
  return n.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
}

function paintUser(root: HTMLElement, user: User) {
  root.querySelectorAll<HTMLElement>('[data-avatar]').forEach((el) => {
    el.replaceChildren();
    if (user.photoURL) {
      const img = document.createElement('img');
      img.src = user.photoURL;
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      img.className = 'size-full object-cover';
      img.onerror = () => { el.textContent = initials(user); };
      el.append(img);
    } else el.textContent = initials(user);
  });
  root.querySelector('[data-name]')!.textContent = user.displayName || 'Tu cuenta';
  root.querySelector('[data-email]')!.textContent = user.email || '';
}

export async function initAccount() {
  const root = document.getElementById('account');
  if (!root) return;
  const menu = root.querySelector<HTMLDetailsElement>('[data-menu]')!;

  // Cerrar el menú al hacer clic fuera o con Escape
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target as Node)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary')?.focus(); } });

  try {
    const { startSync, signIn, logOut } = await import('../lib/firebase');
    root.querySelector('[data-login]')!.addEventListener('click', signIn);
    root.querySelector('[data-logout]')!.addEventListener('click', () => { menu.open = false; logOut(); });
    startSync((user) => {
      root.dataset.state = user ? 'in' : 'out';
      if (user) paintUser(root, user);
    });
  } catch (e) {
    console.warn('No se pudo cargar Firebase; el progreso se guarda solo en este navegador.', e);
    root.dataset.state = 'off';
  }
}
