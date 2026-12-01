/**
 * Permanent Offline-First Storage Engine (IndexedDB with automatic localStorage fallback
 * for legacy devices like iPhone 6 / iOS 12 and Android 6 WebView).
 */

const DB_NAME = 'ALStudyHubProDB';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';

function openDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function dbGet<T>(key: string, fallback: T): Promise<T> {
  if (typeof window === 'undefined') return fallback;
  try {
    const db = await openDB();
    if (db) {
      const result = await new Promise<T | undefined>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const getReq = store.get(key);
        getReq.onsuccess = () => resolve(getReq.result as T | undefined);
        getReq.onerror = () => resolve(undefined);
      });
      if (result !== undefined) return result;
    }
  } catch {
    // fallback to localStorage
  }
  try {
    const raw = window.localStorage.getItem(`alhub_${key}`);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // ignore storage quota / private mode error
  }
  return fallback;
}

export async function dbSet<T>(key: string, value: T): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`alhub_${key}`, JSON.stringify(value));
  } catch {
    // ignore
  }
  try {
    const db = await openDB();
    if (db) {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    }
  } catch {
    // fallback already saved in localStorage
  }
}

export async function exportFullBackup(): Promise<string> {
  const keys = [
    'settings',
    'schedule',
    'studyLogs',
    'syllabusProgress',
    'pastPaperScores',
    'adminBundle',
    'userSession',
  ];
  const data: Record<string, unknown> = {
    exportedAt: new Date().toISOString(),
    app: 'AL Study Hub Pro',
    version: '2.0.0',
  };
  for (const key of keys) {
    data[key] = await dbGet(key, null);
  }
  return JSON.stringify(data, null, 2);
}

export async function importFullBackup(jsonString: string): Promise<boolean> {
  try {
    const parsed = JSON.parse(jsonString) as Record<string, unknown>;
    const allowed = [
      'settings',
      'schedule',
      'studyLogs',
      'syllabusProgress',
      'pastPaperScores',
      'adminBundle',
    ];
    for (const key of allowed) {
      if (parsed[key] !== undefined && parsed[key] !== null) {
        await dbSet(key, parsed[key]);
      }
    }
    return true;
  } catch {
    return false;
  }
}
