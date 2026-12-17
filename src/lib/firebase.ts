import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, type User } from 'firebase/auth';
import { getFirestore, doc, onSnapshot, setDoc, serverTimestamp, type Unsubscribe } from 'firebase/firestore';
import { getProgress, mergeProgress, replaceProgress, setRemoteSaver, type Progress } from './progress';

const app = initializeApp({
  apiKey: 'AIzaSyA9NNllC_B2m1D9fQ_F3wTzO3mqYzexU6g',
  authDomain: 'english-practice-17.firebaseapp.com',
  projectId: 'english-practice-17',
  storageBucket: 'english-practice-17.firebasestorage.app',
  messagingSenderId: '114123844724',
  appId: '1:114123844724:web:eb8e62aa2d63b1ea3a3521',
});
const auth = getAuth(app);
const db = getFirestore(app);

/** uid con el que ya se combinó el progreso de este navegador. */
const LINK_KEY = 'english-practice-synced-uid';

export async function signIn() {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
  } catch (e: any) {
    if (e?.code === 'auth/popup-blocked') await signInWithRedirect(auth, provider);
    else if (e?.code !== 'auth/popup-closed-by-user' && e?.code !== 'auth/cancelled-popup-request') console.warn(e);
  }
}

export const logOut = () => signOut(auth);

const parse = (json: unknown): Progress => {
  try { return typeof json === 'string' ? JSON.parse(json) : {}; } catch { return {}; }
};

/**
 * Sincroniza el progreso con Firestore (documento progress/{uid}).
 * - Primera vez con esta cuenta en este navegador: combina lo local con la nube.
 * - Después, la nube manda (así un reinicio hecho en otro dispositivo se respeta).
 * Llama a onUser cada vez que cambia la sesión.
 */
export function startSync(onUser: (user: User | null) => void) {
  let unsub: Unsubscribe | null = null;

  onAuthStateChanged(auth, (user) => {
    unsub?.();
    unsub = null;
    setRemoteSaver(null);
    onUser(user);
    if (!user) {
      localStorage.removeItem(LINK_KEY);
      return;
    }

    const ref = doc(db, 'progress', user.uid);
    const push = (p: Progress) =>
      setDoc(ref, { json: JSON.stringify(p), updatedAt: serverTimestamp() }).catch((e) => console.warn('No se pudo guardar en la nube', e));
    setRemoteSaver(push);

    let first = true;
    unsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.metadata.hasPendingWrites) return; // eco de nuestro propio guardado
        const remote = snap.exists() ? parse(snap.data().json) : {};
        if (first && localStorage.getItem(LINK_KEY) !== user.uid) {
          const merged = mergeProgress(getProgress(), remote);
          replaceProgress(merged);
          push(merged);
          localStorage.setItem(LINK_KEY, user.uid);
        } else {
          replaceProgress(remote);
        }
        first = false;
      },
      (e) => console.warn('No se pudo leer el progreso', e),
    );
  });
}
