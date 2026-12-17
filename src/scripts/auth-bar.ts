/** Conecta la barra de sesión (src/components/AuthBar.astro) con Firebase. */
export async function initAuthBar() {
  const bar = document.getElementById('auth-bar');
  if (!bar) return;
  const $ = (sel: string) => bar.querySelector<HTMLElement>(sel)!;
  try {
    const { startSync, signIn, logOut } = await import('../lib/firebase');
    $('[data-login]').addEventListener('click', signIn);
    $('[data-logout]').addEventListener('click', () => logOut());
    startSync((user) => {
      bar.dataset.state = user ? 'in' : 'out';
      $('[data-user]').textContent = user?.displayName || user?.email || '';
    });
  } catch (e) {
    console.warn('No se pudo cargar Firebase; el progreso se guarda solo en este navegador.', e);
    bar.dataset.state = 'off';
  }
}
