'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Send,
  CalendarDays,
  Clock,
  Wrench,
  Gamepad2,
  Settings,
  Wifi,
  WifiOff,
  BarChart3,
  ShieldCheck,
  CloudUpload,
} from 'lucide-react';
import {
  BATCH_EXAM_DATES,
  type AdminContentBundle,
  type AppSettings,
  type FontChoice,
  type PastPaperScore,
  type ScheduleTask,
  type StudyLogEntry,
  type UserSession,
} from '@/lib/types';
import { dbGet, dbSet } from '@/lib/db';
import { DEFAULT_ADMIN_BUNDLE } from '@/lib/defaultTeachers';
import { fetchCloudContentBundle, saveCloudContentBundle } from '@/lib/firebase';
import { UI_TEXT } from '@/lib/i18n';
import { playReminderSound } from '@/lib/sounds';
import AuthGate from '@/components/AuthGate';
import DashboardTab from '@/components/DashboardTab';
import RecordingsTab from '@/components/RecordingsTab';
import ScheduleTab from '@/components/ScheduleTab';
import StudyLogTab from '@/components/StudyLogTab';
import ToolkitTab from '@/components/ToolkitTab';
import GamesTab from '@/components/GamesTab';
import SettingsTab from '@/components/SettingsTab';
import AdminAnalyticsModal from '@/components/AdminAnalyticsModal';

type TabId = 'dashboard' | 'recordings' | 'schedule' | 'studylog' | 'toolkit' | 'games' | 'settings';

const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  theme: 'system',
  font: 'jakarta',
  glassIntensity: 2,
  animationLevel: 'full',
  examDate: BATCH_EXAM_DATES['2027'],
  dailyTargetMinutes: 360,
  geminiApiKey: '',
  geminiModel: 'gemini-3.8-flash',
  soundChimeEnabled: true,
  reminderSound: 'classic_bell',
  reminderVolume: 0.9,
  stream: 'bio',
  batch: '2027',
};

const FONT_VAR_MAP: Record<FontChoice, string> = {
  jakarta: 'var(--font-jakarta), var(--font-sinhala-sans), system-ui, sans-serif',
  inter: 'var(--font-inter), var(--font-sinhala-sans), system-ui, sans-serif',
  poppins: 'var(--font-poppins), var(--font-abhaya), system-ui, sans-serif',
  outfit: 'var(--font-outfit), var(--font-sinhala-serif), serif',
  monoStudy: 'var(--font-jetbrains), var(--font-sinhala-sans), monospace',
};

function WhatsAppIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.784 6.673L2.667 29.333l6.835-1.751A13.28 13.28 0 0 0 16.004 29.333C23.368 29.333 29.333 23.36 29.333 16S23.368 2.667 16.004 2.667zm7.768 18.789c-.324.912-1.883 1.744-2.616 1.853-.669.099-1.517.14-2.448-.154-.563-.179-1.288-.418-2.212-.819-3.892-1.681-6.433-5.616-6.628-5.875-.194-.259-1.584-2.109-1.584-4.024 0-1.915 1.003-2.857 1.359-3.246.356-.389.778-.486 1.037-.486.259 0 .518.003.745.014.239.012.56-.091.876.669.324.778 1.102 2.693 1.199 2.888.097.194.162.421.032.68-.13.259-.194.421-.389.648-.194.227-.409.507-.583.68-.194.194-.396.405-.17.794.227.389 1.007 1.662 2.163 2.692 1.486 1.325 2.739 1.736 3.128 1.93.389.194.616.162.843-.097.227-.259.972-1.134 1.231-1.523.259-.389.518-.324.875-.194.356.13 2.268 1.07 2.657 1.264.389.194.648.292.745.454.097.162.097.94-.227 1.852z" />
    </svg>
  );
}

export default function HomePage() {
  const [hydrated, setHydrated] = useState(false);
  const [session, setSession] = useState<UserSession | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [isOnline, setIsOnline] = useState(true);

  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [schedule, setSchedule] = useState<ScheduleTask[]>([]);
  const [studyLogs, setStudyLogs] = useState<StudyLogEntry[]>([]);
  const [syllabusProgress, setSyllabusProgress] = useState<Record<string, boolean>>({});
  const [pastPaperScores, setPastPaperScores] = useState<PastPaperScore[]>([]);
  const [adminBundle, setAdminBundle] = useState<AdminContentBundle>(DEFAULT_ADMIN_BUNDLE);
  const [syncBadge, setSyncBadge] = useState<string>('');
  const [showAnalytics, setShowAnalytics] = useState(false);

  const triggerAlarmSound = useCallback(() => {
    playReminderSound(settings.reminderSound || 'classic_bell', settings.reminderVolume ?? 0.9);
  }, [settings.reminderSound, settings.reminderVolume]);

  const pullLatestAdminContent = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.onLine) return;
    const cloud = await fetchCloudContentBundle();
    if (cloud && cloud.teachers?.length) {
      const merged = { ...DEFAULT_ADMIN_BUNDLE, ...cloud };
      setAdminBundle(merged);
      await dbSet('adminBundle', merged);
      return;
    }
    try {
      const res = await fetch('/api/sync', { cache: 'no-store' });
      const data = await res.json();
      if (data?.bundle?.teachers?.length) {
        const merged = { ...DEFAULT_ADMIN_BUNDLE, ...data.bundle };
        setAdminBundle(merged);
        await dbSet('adminBundle', merged);
      }
    } catch {
      // keep local
    }
  }, []);

  const loadAllLocalData = useCallback(async () => {
    const [savedSession, savedSettings, savedSchedule, savedLogs, savedSyl, savedPP, savedBundle] =
      await Promise.all([
        dbGet<UserSession | null>('userSession', null),
        dbGet<AppSettings>('settings', DEFAULT_SETTINGS),
        dbGet<ScheduleTask[]>('schedule', []),
        dbGet<StudyLogEntry[]>('studyLogs', []),
        dbGet<Record<string, boolean>>('syllabusProgress', {}),
        dbGet<PastPaperScore[]>('pastPaperScores', []),
        dbGet<AdminContentBundle>('adminBundle', DEFAULT_ADMIN_BUNDLE),
      ]);

    setSession(savedSession);
    setSettings({ ...DEFAULT_SETTINGS, ...savedSettings });
    setSchedule(savedSchedule);
    setStudyLogs(savedLogs);
    setSyllabusProgress(savedSyl);
    setPastPaperScores(savedPP);
    setAdminBundle({ ...DEFAULT_ADMIN_BUNDLE, ...savedBundle });
    setHydrated(true);

    await pullLatestAdminContent();
  }, [pullLatestAdminContent]);

  useEffect(() => {
    loadAllLocalData();
    if (typeof window !== 'undefined') {
      setIsOnline(navigator.onLine);
      const onOnline = () => {
        setIsOnline(true);
        pullLatestAdminContent();
      };
      const onOffline = () => setIsOnline(false);
      window.addEventListener('online', onOnline);
      window.addEventListener('offline', onOffline);

      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
      }

      return () => {
        window.removeEventListener('online', onOnline);
        window.removeEventListener('offline', onOffline);
      };
    }
  }, [loadAllLocalData, pullLatestAdminContent]);

  // Live background sync so student devices reflect Admin edits immediately
  useEffect(() => {
    if (!isOnline || !session || session.role === 'admin') return;
    const id = setInterval(() => {
      pullLatestAdminContent();
    }, 25000);
    return () => clearInterval(id);
  }, [isOnline, session, pullLatestAdminContent]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark =
      settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);

    root.classList.toggle('dark', isDark);
    root.classList.toggle('glass-off', settings.glassIntensity === 0);
    root.classList.toggle('glass-enabled', settings.glassIntensity > 0);
    root.style.setProperty('--glass-blur', `${settings.glassIntensity * 7}px`);
    root.style.setProperty('--app-font', FONT_VAR_MAP[settings.font] || FONT_VAR_MAP.jakarta);

    root.classList.remove('anim-off', 'anim-reduced');
    if (settings.animationLevel === 'off') root.classList.add('anim-off');
    if (settings.animationLevel === 'reduced') root.classList.add('anim-reduced');
  }, [settings]);

  // Loud Exact-Time & 5-Minute Warning Reminder Engine
  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      const today = now.toISOString().slice(0, 10);
      const nowMins = now.getHours() * 60 + now.getMinutes();

      setSchedule((prev) => {
        let changed = false;
        const next = prev.map((task) => {
          if (!task.reminderEnabled || task.completed || task.date !== today) return task;
          const [hh, mm] = task.startTime.split(':').map(Number);
          const taskMins = hh * 60 + mm;
          const diff = taskMins - nowMins;

          if (diff === 5 && !task.notified5Min) {
            changed = true;
            if (settings.soundChimeEnabled) triggerAlarmSound();
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('⏰ 5 Minutes Until Study Block', {
                body: `${task.unit} starts at ${task.startTime}`,
              });
            }
            return { ...task, notified5Min: true };
          }
          if (diff === 0 && !task.notifiedExact) {
            changed = true;
            if (settings.soundChimeEnabled) triggerAlarmSound();
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('🚀 Time to Study!', {
                body: `${task.unit} (${task.startTime}–${task.endTime})`,
              });
            }
            return { ...task, notifiedExact: true };
          }
          return task;
        });
        if (changed) dbSet('schedule', next);
        return changed ? next : prev;
      });
    }, 20000);
    return () => clearInterval(id);
  }, [settings.soundChimeEnabled, triggerAlarmSound]);

  const handleUpdateAdminBundle = async (next: AdminContentBundle) => {
    const stamped: AdminContentBundle = {
      ...next,
      version: (next.version || 1) + 1,
      updatedAt: new Date().toISOString(),
    };
    setAdminBundle(stamped);
    await dbSet('adminBundle', stamped);
    setSyncBadge('Syncing Live...');

    await Promise.all([
      saveCloudContentBundle(stamped),
      fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bundle: stamped }),
      }).catch(() => {}),
    ]);
    setSyncBadge('Synced Live ✓');
    setTimeout(() => setSyncBadge(''), 3000);
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen study-canvas flex items-center justify-center text-slate-600 dark:text-slate-300 text-sm font-semibold">
        Loading Mind Spark...
      </div>
    );
  }

  if (!session) {
    return (
      <AuthGate
        onAuthenticated={async (user) => {
          setSession(user);
          await dbSet('userSession', user);
          const autoExamDate = BATCH_EXAM_DATES[user.batch] || BATCH_EXAM_DATES['2027'];
          const updatedSettings: AppSettings = {
            ...settings,
            batch: user.batch,
            stream: user.stream,
            examDate: autoExamDate,
          };
          setSettings(updatedSettings);
          await dbSet('settings', updatedSettings);
        }}
      />
    );
  }

  const isAdmin = session.role === 'admin';
  const t = UI_TEXT[settings.language];

  const navItems: Array<{
    id: TabId;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: t.navDashboard, shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'recordings', label: t.navRecordings, shortLabel: 'Telegram', icon: Send },
    { id: 'schedule', label: t.navSchedule, shortLabel: 'Plan', icon: CalendarDays },
    { id: 'studylog', label: t.navStudyLog, shortLabel: 'Focus', icon: Clock },
    { id: 'toolkit', label: t.navToolkit, shortLabel: 'Toolkit', icon: Wrench },
    { id: 'games', label: t.navGames, shortLabel: 'Games', icon: Gamepad2 },
    { id: 'settings', label: t.navSettings, shortLabel: 'Set', icon: Settings },
  ];

  return (
    <div className="min-h-screen study-canvas text-slate-900 dark:text-slate-100 flex flex-col md:flex-row">
      {/* Desktop Glassmorphic Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 p-4 shrink-0">
        <div className="glass-card rounded-3xl p-4 flex flex-col h-full justify-between sticky top-4 max-h-[calc(100vh-2rem)]">
          <div className="space-y-6">
            <div className="px-2 pt-1">
              <h1 className="text-lg font-extrabold tracking-tight">
                Mind <span className="text-sky-500">Spark</span>
              </h1>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {session.name} • {isAdmin ? 'Admin Mode' : `${session.batch} A/L`}
              </p>
            </div>

            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full px-3.5 py-2.5 rounded-2xl text-sm font-semibold flex items-center gap-3 text-left ${
                      active
                        ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/25'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowAnalytics(true)}
              className="w-full py-2.5 px-3.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-600 dark:text-amber-300 text-xs font-bold flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4" /> Admin Analytics
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 px-4 pt-4 pb-24 md:pb-8 max-w-5xl w-full mx-auto space-y-4">
        <header className="glass-card rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                isOnline
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
              }`}
            >
              {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
              {isOnline ? t.onlinePill : t.offlinePill}
            </span>

            <a
              href="https://wa.me/94762901453?text=Hello%20Admin%20Januzz%2C%20I%20need%20help%20with%20Mind%20Spark"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#128C7E] dark:text-[#25D366] border border-[#25D366]/35 shadow-sm"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              Contact Admin Januzz
            </a>
          </div>

          {isAdmin && (
            <div className="flex items-center gap-2 flex-wrap">
              {syncBadge && (
                <span className="text-xs font-bold text-emerald-500 inline-flex items-center gap-1">
                  <CloudUpload className="w-3.5 h-3.5" /> {syncBadge}
                </span>
              )}
              <button
                type="button"
                onClick={() => setShowAnalytics(true)}
                className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Analytics
              </button>
            </div>
          )}
        </header>

        {activeTab === 'dashboard' && (
          <div key="dashboard" className="animate-tab-enter">
            <DashboardTab
              settings={settings}
              schedule={schedule}
              studyLogs={studyLogs}
              adminBundle={adminBundle}
              isAdmin={isAdmin}
              onUpdateAnnouncement={(announcement) =>
                handleUpdateAdminBundle({ ...adminBundle, announcement })
              }
              onQuickJump={(tab) => setActiveTab(tab)}
            />
          </div>
        )}

        {activeTab === 'recordings' && (
          <div key="recordings" className="animate-tab-enter">
            <RecordingsTab
              language={settings.language}
              bundle={adminBundle}
              isAdmin={isAdmin}
              onUpdateBundle={handleUpdateAdminBundle}
            />
          </div>
        )}

        {activeTab === 'schedule' && (
          <div key="schedule" className="animate-tab-enter">
            <ScheduleTab
              language={settings.language}
              tasks={schedule}
              reminderSound={settings.reminderSound || 'classic_bell'}
              onChangeSound={(sound) => {
                const next = { ...settings, reminderSound: sound };
                setSettings(next);
                dbSet('settings', next);
                playReminderSound(sound, settings.reminderVolume ?? 0.9);
              }}
              onAddTask={(task) => {
                const next = [...schedule, task];
                setSchedule(next);
                dbSet('schedule', next);
              }}
              onToggleComplete={(id) => {
                const next = schedule.map((s) =>
                  s.id === id ? { ...s, completed: !s.completed } : s
                );
                setSchedule(next);
                dbSet('schedule', next);
              }}
              onToggleReminder={(id) => {
                const next = schedule.map((s) =>
                  s.id === id ? { ...s, reminderEnabled: !s.reminderEnabled } : s
                );
                setSchedule(next);
                dbSet('schedule', next);
              }}
              onDeleteTask={(id) => {
                const next = schedule.filter((s) => s.id !== id);
                setSchedule(next);
                dbSet('schedule', next);
              }}
              onTestChime={triggerAlarmSound}
            />
          </div>
        )}

        {activeTab === 'studylog' && (
          <div key="studylog" className="animate-tab-enter">
            <StudyLogTab
              language={settings.language}
              logs={studyLogs}
              onAddLog={(entry) => {
                const next = [entry, ...studyLogs];
                setStudyLogs(next);
                dbSet('studyLogs', next);
              }}
              onPlayChime={triggerAlarmSound}
            />
          </div>
        )}

        {activeTab === 'toolkit' && (
          <div key="toolkit" className="animate-tab-enter">
            <ToolkitTab
              settings={settings}
              isOnline={isOnline}
              bundle={adminBundle}
              isAdmin={isAdmin}
              onUpdateBundle={handleUpdateAdminBundle}
              syllabusProgress={syllabusProgress}
              onToggleUnit={(unitId) => {
                const next = { ...syllabusProgress, [unitId]: !syllabusProgress[unitId] };
                setSyllabusProgress(next);
                dbSet('syllabusProgress', next);
              }}
              pastPaperScores={pastPaperScores}
              onAddScore={(score) => {
                const next = [...pastPaperScores, score];
                setPastPaperScores(next);
                dbSet('pastPaperScores', next);
              }}
              onImportAiSchedule={(tasks) => {
                const next = [...schedule, ...tasks];
                setSchedule(next);
                dbSet('schedule', next);
              }}
            />
          </div>
        )}

        {activeTab === 'games' && (
          <div key="games" className="animate-tab-enter">
            <GamesTab
              language={settings.language}
              bundle={adminBundle}
              isAdmin={isAdmin}
              onUpdateBundle={handleUpdateAdminBundle}
              onPlaySound={triggerAlarmSound}
            />
          </div>
        )}

        {activeTab === 'settings' && (
          <div key="settings" className="animate-tab-enter">
            <SettingsTab
              settings={settings}
              onUpdate={(next) => {
                setSettings(next);
                dbSet('settings', next);
              }}
              onLogout={async () => {
                setSession(null);
                await dbSet('userSession', null);
              }}
              onBackupImported={loadAllLocalData}
            />
          </div>
        )}
      </main>

      {/* Mobile Glassmorphic Bottom Navigation (7 Tabs) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 px-1.5 pt-2 pb-safe bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-t border-slate-200/70 dark:border-slate-800">
        <div className="grid grid-cols-7 gap-0.5 max-w-lg mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl ${
                  active
                    ? 'text-sky-600 dark:text-sky-400 bg-sky-500/12'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[9px] font-bold mt-0.5 truncate max-w-full">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Owner-Only Admin Analytics Modal */}
      {isAdmin && (
        <AdminAnalyticsModal open={showAnalytics} onClose={() => setShowAnalytics(false)} />
      )}
    </div>
  );
}
