'use client';

import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Lock,
  X,
  AlertCircle,
  CheckCircle2,
  User,
  Calendar,
  BookOpen,
} from 'lucide-react';
import type { StudentBatchYear, UserSession } from '@/lib/types';
import {
  checkGoogleRedirectResult,
  findUserProfileCloud,
  isFirebaseConfigured,
  saveUserProfileCloud,
  signInWithGoogleFirebase,
} from '@/lib/firebase';

interface AuthGateProps {
  onAuthenticated: (session: UserSession) => void;
}

const REGISTERED_USERS_KEY = 'mindspark_registered_accounts_v1';
const PENDING_SIGNUP_KEY = 'mindspark_pending_google_signup';

function getStoredAccounts(): Record<string, UserSession> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(REGISTERED_USERS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, UserSession>) : {};
  } catch {
    return {};
  }
}

function saveStoredAccount(email: string, session: UserSession) {
  if (typeof window === 'undefined') return;
  try {
    const map = getStoredAccounts();
    map[email.toLowerCase()] = session;
    window.localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function GoogleLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.784 6.673L2.667 29.333l6.835-1.751A13.28 13.28 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667zm7.768 18.789c-.324.912-1.883 1.744-2.616 1.853-.669.099-1.517.14-2.448-.154-.563-.179-1.288-.418-2.212-.819-3.892-1.681-6.433-5.616-6.628-5.875-.194-.259-1.584-2.109-1.584-4.024 0-1.915 1.003-2.857 1.359-3.246.356-.389.778-.486 1.037-.486.259 0 .518.003.745.014.239.012.56-.091.876.669.324.778 1.102 2.693 1.199 2.888.097.194.162.421.032.68-.13.259-.194.421-.389.648-.194.227-.409.507-.583.68-.194.194-.396.405-.17.794.227.389 1.007 1.662 2.163 2.692 1.486 1.325 2.739 1.736 3.128 1.93.389.194.616.162.843-.097.227-.259.972-1.134 1.231-1.523.259-.389.518-.324.875-.194.356.13 2.268 1.07 2.657 1.264.389.194.648.292.745.454.097.162.097.94-.227 1.852z" />
    </svg>
  );
}

export default function AuthGate({ onAuthenticated }: AuthGateProps) {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [batch, setBatch] = useState<StudentBatchYear | ''>('');
  const [stream, setStream] = useState<'bio' | 'maths' | ''>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');

  const isSignupComplete = name.trim().length >= 2 && batch !== '' && stream !== '';

  const trackUserAnalytics = (session: UserSession) => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: session.id,
        name: session.name,
        contact: session.email || '-',
        provider: session.provider,
        batch: session.batch,
        stream: session.stream,
      }),
    }).catch(() => {});
  };

  useEffect(() => {
    checkGoogleRedirectResult().then(async (res) => {
      if (!res) return;
      const pendingRaw = window.sessionStorage.getItem(PENDING_SIGNUP_KEY);
      if (pendingRaw) {
        window.sessionStorage.removeItem(PENDING_SIGNUP_KEY);
        const pending = JSON.parse(pendingRaw) as {
          name: string;
          batch: StudentBatchYear;
          stream: 'bio' | 'maths';
        };
        const now = new Date().toISOString();
        const session: UserSession = {
          id: res.uid,
          name: pending.name || res.name,
          email: res.email,
          photoURL: res.photoURL,
          provider: 'google',
          role: 'student',
          stream: pending.stream,
          batch: pending.batch,
          createdAt: now,
          lastActiveAt: now,
        };
        saveStoredAccount(res.email, session);
        await saveUserProfileCloud(session);
        trackUserAnalytics(session);
        onAuthenticated(session);
      } else {
        const cloudUser = await findUserProfileCloud(res.uid, res.email);
        const localUser = getStoredAccounts()[res.email.toLowerCase()];
        const existing = cloudUser || localUser;
        if (existing) {
          const updated = { ...existing, id: res.uid, lastActiveAt: new Date().toISOString() };
          saveStoredAccount(res.email, updated);
          trackUserAnalytics(updated);
          onAuthenticated(updated);
        } else {
          setErrorMsg("ඔබේ ගිණුම තවම ලියාපදිංචි කර නැත. Can't Log In ? Register First.");
          setMode('login');
        }
      }
    });
  }, [onAuthenticated]);

  const handleGoogleSignUp = async () => {
    setErrorMsg(null);
    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('කරුණාකර ඔබේ සම්පූර්ණ නම ඇතුළත් කරන්න (Please enter your name).');
      return;
    }
    if (!batch) {
      setErrorMsg('කරුණාකර ඔබේ A/L Batch එක (2027 / 2028 / 2029) තෝරන්න.');
      return;
    }
    if (!stream) {
      setErrorMsg('කරුණාකර ඔබේ Stream එක (Biology හෝ Combined Maths) තෝරන්න.');
      return;
    }
    if (!isFirebaseConfigured) {
      setErrorMsg(
        'Google Sign-In සක්‍රිය නැත: Vercel Environment Variables හි NEXT_PUBLIC_FIREBASE_* Keys 6 ඇතුළත් කර Redeploy කරන්න.'
      );
      return;
    }

    setLoading(true);
    try {
      window.sessionStorage.setItem(
        PENDING_SIGNUP_KEY,
        JSON.stringify({ name: name.trim(), batch, stream })
      );
      const res = await signInWithGoogleFirebase();
      window.sessionStorage.removeItem(PENDING_SIGNUP_KEY);

      const now = new Date().toISOString();
      const session: UserSession = {
        id: res.uid,
        name: name.trim(),
        email: res.email,
        photoURL: res.photoURL,
        provider: 'google',
        role: 'student',
        stream,
        batch,
        createdAt: now,
        lastActiveAt: now,
      };

      saveStoredAccount(res.email, session);
      await saveUserProfileCloud(session);
      trackUserAnalytics(session);
      onAuthenticated(session);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google Sign-Up cancelled';
      if (msg.includes('auth/unauthorized-domain')) {
        setErrorMsg(
          'මෙම වෙබ් ඩොමේන් එක Firebase Console → Authentication → Settings → Authorized domains වෙත Add කරන්න.'
        );
      } else if (msg.includes('popup-closed-by-user')) {
        setErrorMsg('Google පිවිසුම් කවුළුව වසා දමන ලදී. Continue ලබා දීමට නැවත ඔබන්න.');
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogIn = async () => {
    setErrorMsg(null);
    if (!isFirebaseConfigured) {
      setErrorMsg(
        'Google Sign-In සක්‍රිය නැත: Vercel Environment Variables හි NEXT_PUBLIC_FIREBASE_* Keys 6 ඇතුළත් කර Redeploy කරන්න.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await signInWithGoogleFirebase();
      // Check Cloud (Firestore + Google Sheets) FIRST so cross-device login (Laptop <-> iPhone <-> Android) works seamlessly!
      const cloudExisting = await findUserProfileCloud(res.uid, res.email);
      const localExisting = getStoredAccounts()[res.email.toLowerCase()];
      const existing = cloudExisting || localExisting;

      if (!existing) {
        setErrorMsg("මෙම Google ගිණුම තවම ලියාපදිංචි කර නැත. Can't Log In ? Register First.");
        return;
      }

      const session: UserSession = {
        ...existing,
        id: res.uid,
        photoURL: res.photoURL,
        lastActiveAt: new Date().toISOString(),
      };
      saveStoredAccount(res.email, session);
      await saveUserProfileCloud(session);
      trackUserAnalytics(session);
      onAuthenticated(session);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google Log-In failed';
      if (msg.includes('auth/unauthorized-domain')) {
        setErrorMsg(
          'මෙම වෙබ් ඩොමේන් එක Firebase Console → Authentication → Settings → Authorized domains වෙත Add කරන්න.'
        );
      } else if (msg.includes('popup-closed-by-user')) {
        setErrorMsg('Google පිවිසුම් කවුළුව වසා දමන ලදී. නැවත උත්සාහ කරන්න.');
      } else {
        setErrorMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUser, password: adminPass }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        setAdminError(data.error || 'වැරදි පරිශීලක නාමය හෝ මුරපදය');
        return;
      }
      const now = new Date().toISOString();
      onAuthenticated({
        id: 'admin_januzz',
        name: 'Admin Januzz',
        email: 'admin@mindspark.lk',
        provider: 'admin',
        role: 'admin',
        stream: 'bio',
        batch: '2027',
        createdAt: now,
        lastActiveAt: now,
      });
    } catch {
      setAdminError('Admin සම්බන්ධතා දෝෂයකි');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen study-canvas flex flex-col items-center justify-between px-4 py-8 text-slate-900 dark:text-slate-100">
      <div className="w-full max-w-md my-auto space-y-6 animate-tab-enter">
        {/* Mind Spark Brand Header with MS Black & White Logo */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl overflow-hidden bg-black shadow-2xl ring-2 ring-white/20 animate-pulse-soft">
            <img src="/logo.png" alt="Mind Spark MS Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              MIND <span className="text-sky-500">SPARK</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              ශ්‍රී ලංකා උසස් පෙළ විද්‍යා හා ගණිත අධ්‍යයන වේදිකාව • 2027 / 2028 / 2029
            </p>
          </div>
        </div>

        {/* Auth Glass Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl">
          <div className="text-center space-y-1">
            <h2 className="text-lg font-bold">
              {mode === 'signup' ? 'Create Student Account' : 'Welcome Back to Mind Spark'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === 'signup'
                ? 'ඇතුළු වීමට පෙර ඔබේ නම, Batch එක සහ Stream එක අනිවාර්යයෙන්ම පුරවන්න'
                : 'ඕනෑම උපාංගයකින් ඔබ ලියාපදිංචි වූ Google ගිණුමෙන් පිවිසෙන්න'}
            </p>
          </div>

          {mode === 'signup' ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-sky-500" /> ඔබේ නම (Your Name) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="උදා: කසුන් පෙරේරා"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setErrorMsg(null);
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300/70 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-500" /> A/L Exam Batch *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['2027', '2028', '2029'] as StudentBatchYear[]).map((yr) => {
                    const active = batch === yr;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          setBatch(yr);
                          setErrorMsg(null);
                        }}
                        className={`py-2.5 rounded-xl text-sm font-bold border ${
                          active
                            ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-transparent shadow-md shadow-sky-500/25'
                            : 'bg-white/70 dark:bg-slate-900/70 border-slate-300/70 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-sky-400'
                        }`}
                      >
                        {yr} A/L
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-purple-500" /> Subject Stream *
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setStream('bio');
                      setErrorMsg(null);
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-1.5 ${
                      stream === 'bio'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                        : 'bg-white/70 dark:bg-slate-900/70 border-slate-300/70 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {stream === 'bio' && <CheckCircle2 className="w-4 h-4" />}
                    Biology Stream
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStream('maths');
                      setErrorMsg(null);
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border flex items-center justify-center gap-1.5 ${
                      stream === 'maths'
                        ? 'bg-sky-500/20 border-sky-500 text-sky-700 dark:text-sky-300'
                        : 'bg-white/70 dark:bg-slate-900/70 border-slate-300/70 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {stream === 'maths' && <CheckCircle2 className="w-4 h-4" />}
                    Combined Maths
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleSignUp}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-3 shadow-md ${
                  isSignupComplete
                    ? 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700'
                    : 'bg-slate-200/70 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border border-slate-300/50 dark:border-slate-700/60'
                }`}
              >
                <GoogleLogo className="w-5 h-5" />
                {loading ? 'Opening Google...' : 'Register with Google'}
              </button>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 text-center border-t border-slate-200/60 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Do you have an account on{' '}
                  <span className="font-bold text-slate-800 dark:text-slate-200">MIND SPARK</span>?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMsg(null);
                    }}
                    className="text-sky-600 dark:text-sky-400 font-bold hover:underline"
                  >
                    Log In Here
                  </button>
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                type="button"
                disabled={loading}
                onClick={handleGoogleLogIn}
                className="w-full py-3.5 px-4 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-bold text-sm flex items-center justify-center gap-3 shadow-md"
              >
                <GoogleLogo className="w-5 h-5" />
                {loading ? 'Checking Account...' : 'Log In with Google'}
              </button>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 text-center border-t border-slate-200/60 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Can&apos;t Log In ?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup');
                      setErrorMsg(null);
                    }}
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    Register First
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-center gap-2.5">
        <a
          href="https://wa.me/94762901453?text=Hello%20Admin%20Januzz%2C%20I%20need%20help%20with%20Mind%20Spark"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#128C7E] dark:text-[#25D366] border border-[#25D366]/35 shadow-sm"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          Contact Admin Januzz
        </a>

        <button
          type="button"
          onClick={() => setShowAdminModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 bg-white/50 dark:bg-slate-900/50 border border-slate-300/50 dark:border-slate-800"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Admin Portal
        </button>
      </div>

      {showAdminModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAdminLogin}
            className="glass-card animate-modal-pop w-full max-w-sm rounded-3xl p-6 space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => setShowAdminModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/15 text-amber-500">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-base">Mind Spark Admin Access</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Live Pencil-Edit Mode &amp; Student Analytics
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                required
                placeholder="Admin Username"
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
              />
              <input
                type="password"
                required
                placeholder="Admin Password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            {adminError && <p className="text-xs text-rose-500 font-medium">{adminError}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold text-sm shadow-md"
            >
              {loading ? 'Verifying...' : 'Unlock Admin Panel'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
