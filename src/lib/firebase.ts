import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  type Auth,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  type Firestore,
} from 'firebase/firestore';
import type { AdminContentBundle, UserSession } from './types';

const firebaseConfig = {
  apiKey: (process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '').trim(),
  authDomain: (process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '').trim(),
  projectId: (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '').trim(),
  storageBucket: (process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '').trim(),
  messagingSenderId: (process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '').trim(),
  appId: (process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '').replace(/\s+/g, ''),
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.authDomain
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (typeof window !== 'undefined' && isFirebaseConfigured) {
  app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

export interface GoogleAuthResult {
  uid: string;
  name: string;
  email: string;
  photoURL?: string;
}

export async function signInWithGoogleFirebase(): Promise<GoogleAuthResult> {
  if (!auth) {
    throw new Error(
      'Firebase Auth is not configured. Please add NEXT_PUBLIC_FIREBASE_* keys in Vercel / .env.local.'
    );
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  provider.addScope('email');
  provider.addScope('profile');

  try {
    const result = await signInWithPopup(auth, provider);
    return {
      uid: result.user.uid,
      name: result.user.displayName || 'A/L Student',
      email: result.user.email || '',
      photoURL: result.user.photoURL || undefined,
    };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/popup-blocked') {
      await signInWithRedirect(auth, provider);
      throw new Error('Redirecting to Google Sign-In...');
    }
    throw err;
  }
}

export async function checkGoogleRedirectResult(): Promise<GoogleAuthResult | null> {
  if (!auth) return null;
  try {
    const result = await getRedirectResult(auth);
    if (result?.user) {
      return {
        uid: result.user.uid,
        name: result.user.displayName || 'A/L Student',
        email: result.user.email || '',
        photoURL: result.user.photoURL || undefined,
      };
    }
  } catch {
    // ignore
  }
  return null;
}

function normalizeEmailKey(email: string): string {
  return email.trim().toLowerCase().replace(/[^a-z0-9@._-]/g, '_');
}

/**
 * Cross-device Cloud Account Sync: saves registered student profile permanently to Firestore
 * so logging in on iPhone, Android, or Laptop works seamlessly and Admin Analytics never loses data.
 */
export async function saveUserProfileCloud(session: UserSession): Promise<boolean> {
  if (!db) return false;
  try {
    await setDoc(doc(db, 'student_profiles_uid', session.id), session, { merge: true });
    if (session.email) {
      await setDoc(doc(db, 'student_profiles_email', normalizeEmailKey(session.email)), session, {
        merge: true,
      });
    }
    return true;
  } catch {
    return false;
  }
}

export async function findUserProfileCloud(
  uid?: string,
  email?: string
): Promise<UserSession | null> {
  if (db) {
    try {
      if (email) {
        const snapEmail = await getDoc(
          doc(db, 'student_profiles_email', normalizeEmailKey(email))
        );
        if (snapEmail.exists()) return snapEmail.data() as UserSession;
      }
      if (uid) {
        const snapUid = await getDoc(doc(db, 'student_profiles_uid', uid));
        if (snapUid.exists()) return snapUid.data() as UserSession;
      }
    } catch {
      // fall through to Google Sheets backup
    }
  }

  // Backup check via Google Sheets Analytics registry
  if (email) {
    try {
      const res = await fetch('/api/analytics', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const found = (data?.recentUsers || []).find(
          (u: { contact?: string }) =>
            (u.contact || '').toLowerCase() === email.trim().toLowerCase()
        );
        if (found) {
          const now = new Date().toISOString();
          return {
            id: uid || found.id,
            name: found.name || 'A/L Student',
            email,
            phone: found.phone || '',
            provider: 'google',
            role: 'student',
            batch: found.batch || '2027',
            stream: found.stream === 'maths' ? 'maths' : 'bio',
            createdAt: found.lastActiveAt || now,
            lastActiveAt: now,
          };
        }
      }
    } catch {
      // ignore
    }
  }

  return null;
}

/**
 * Fetch ALL permanently stored student profiles from Firestore for Admin Analytics.
 */
export async function fetchAllUserProfilesCloud(): Promise<UserSession[]> {
  if (!db) return [];
  const results: UserSession[] = [];
  try {
    const [emailSnap, uidSnap] = await Promise.all([
      getDocs(collection(db, 'student_profiles_email')).catch(() => null),
      getDocs(collection(db, 'student_profiles_uid')).catch(() => null),
    ]);
    if (emailSnap) {
      emailSnap.forEach((d) => {
        const data = d.data() as UserSession;
        if (data && data.role !== 'admin') results.push(data);
      });
    }
    if (uidSnap) {
      uidSnap.forEach((d) => {
        const data = d.data() as UserSession;
        if (data && data.role !== 'admin') results.push(data);
      });
    }
  } catch {
    // ignore
  }
  return results;
}

export async function fetchCloudContentBundle(): Promise<AdminContentBundle | null> {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, 'al_study_hub', 'content_bundle'));
    if (snap.exists()) {
      return snap.data() as AdminContentBundle;
    }
  } catch {
    // fallback
  }
  return null;
}

export async function saveCloudContentBundle(bundle: AdminContentBundle): Promise<boolean> {
  if (!db) return false;
  try {
    await setDoc(doc(db, 'al_study_hub', 'content_bundle'), bundle, { merge: true });
    return true;
  } catch {
    return false;
  }
}
