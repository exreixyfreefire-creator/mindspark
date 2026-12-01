'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Sparkles,
  CalendarClock,
  Pencil,
  Check,
  Flame,
  BookOpen,
} from 'lucide-react';
import type {
  AdminContentBundle,
  AppSettings,
  ScheduleTask,
  StudyLogEntry,
} from '@/lib/types';
import { SUBJECT_META, UI_TEXT } from '@/lib/i18n';
import { getTodaysQuote } from '@/lib/quotes';

interface DashboardTabProps {
  settings: AppSettings;
  schedule: ScheduleTask[];
  studyLogs: StudyLogEntry[];
  adminBundle: AdminContentBundle;
  isAdmin: boolean;
  onUpdateAnnouncement: (text: string) => void;
  onQuickJump: (tab: 'recordings' | 'schedule' | 'studylog' | 'toolkit') => void;
}

export default function DashboardTab({
  settings,
  schedule,
  studyLogs,
  adminBundle,
  isAdmin,
  onUpdateAnnouncement,
  onQuickJump,
}: DashboardTabProps) {
  const t = UI_TEXT[settings.language];
  const [now, setNow] = useState(() => new Date());
  const [editingBanner, setEditingBanner] = useState(false);
  const [bannerDraft, setBannerDraft] = useState(adminBundle.announcement);

  useEffect(() => {
    setBannerDraft(adminBundle.announcement);
  }, [adminBundle.announcement]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const countdown = useMemo(() => {
    const target = new Date(`${settings.examDate}T08:30:00`);
    const diffMs = Math.max(0, target.getTime() - now.getTime());
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    return { days, hours, minutes };
  }, [settings.examDate, now]);

  const quote = useMemo(() => getTodaysQuote(settings.language), [settings.language]);

  const todayStr = now.toISOString().slice(0, 10);
  const completedTodayMinutes = useMemo(
    () =>
      studyLogs
        .filter((l) => l.date === todayStr)
        .reduce((acc, item) => acc + item.minutes, 0),
    [studyLogs, todayStr]
  );

  const progressPct = Math.min(
    100,
    Math.round((completedTodayMinutes / Math.max(30, settings.dailyTargetMinutes)) * 100)
  );

  const nextTask = useMemo(() => {
    return schedule
      .filter((s) => !s.completed && s.date >= todayStr)
      .sort((a, b) => `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`))[0];
  }, [schedule, todayStr]);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="space-y-5">
      {/* Admin-Editable Announcement Banner */}
      <div className="glass-card rounded-2xl p-4 flex items-start justify-between gap-3 border-l-4 border-l-sky-500">
        {editingBanner ? (
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={bannerDraft}
              onChange={(e) => setBannerDraft(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-sky-400 text-sm"
            />
            <button
              type="button"
              onClick={() => {
                onUpdateAnnouncement(bannerDraft);
                setEditingBanner(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        ) : (
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
            📢 {adminBundle.announcement}
          </p>
        )}
        {isAdmin && !editingBanner && (
          <button
            type="button"
            onClick={() => setEditingBanner(true)}
            className="p-2 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 shrink-0"
            title="Edit Announcement (Admin)"
          >
            <Pencil className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Countdown + Progress Ring */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> {t.examCountdown}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 font-mono">
              {settings.examDate}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { val: countdown.days, label: t.days },
              { val: countdown.hours, label: t.hours },
              { val: countdown.minutes, label: t.minutes },
            ].map((box) => (
              <div
                key={box.label}
                className="rounded-2xl py-3.5 bg-gradient-to-b from-sky-500/10 to-indigo-500/10 border border-sky-500/20"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-sky-600 dark:text-sky-400 font-mono">
                  {String(box.val).padStart(2, '0')}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {box.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Study Progress Ring */}
        <div className="glass-card rounded-3xl p-5 flex items-center gap-5">
          <div className="relative w-28 h-28 shrink-0">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="currentColor"
                strokeWidth="9"
                fill="none"
                className="text-slate-200 dark:text-slate-800"
              />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="#0ea5e9"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold">{progressPct}%</span>
              <span className="text-[10px] text-slate-500">Today</span>
            </div>
          </div>
          <div className="space-y-1.5 flex-1">
            <h3 className="font-bold text-sm">{t.todayProgress}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Completed:{' '}
              <strong className="text-slate-900 dark:text-white">
                {(completedTodayMinutes / 60).toFixed(1)} hrs
              </strong>{' '}
              / {(settings.dailyTargetMinutes / 60).toFixed(1)} hrs target
            </p>
            <button
              type="button"
              onClick={() => onQuickJump('studylog')}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              <Clock className="w-3.5 h-3.5" /> Start Pomodoro Focus →
            </button>
          </div>
        </div>
      </div>

      {/* Daily Fresh Motivation Card */}
      <div className="glass-card rounded-3xl p-5 bg-gradient-to-br from-indigo-500/10 via-sky-500/10 to-emerald-500/10 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" /> {t.dailyMotivation}
          </span>
          <span className="text-[11px] text-slate-500">Quote #{quote.dayIndex} / 105</span>
        </div>
        <p className="text-base sm:text-lg font-semibold leading-relaxed">“{quote.text}”</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">— {quote.author}</p>
      </div>

      {/* Next Scheduled Block + Quick Jump to Recordings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-purple-500" /> {t.nextBlock}
            </h3>
            <button
              type="button"
              onClick={() => onQuickJump('schedule')}
              className="text-xs text-sky-500 font-semibold"
            >
              Manage
            </button>
          </div>
          {nextTask ? (
            <div className="p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`px-2 py-0.5 rounded-full border font-semibold ${SUBJECT_META[nextTask.subject].badgeBg}`}
                >
                  {SUBJECT_META[nextTask.subject][settings.language]}
                </span>
                <span className="font-mono text-slate-500">
                  {nextTask.date} • {nextTask.startTime}–{nextTask.endTime}
                </span>
              </div>
              <p className="font-semibold text-sm pt-1">{nextTask.unit}</p>
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              No upcoming sessions scheduled yet. Add tomorrow’s plan in the Schedule tab!
            </p>
          )}
        </div>

        <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-500" /> 2026 & 2027 Recordings & PDFs
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Dr. Amila Dasanayake, Anuradha Perera, Dr. Dinesh Muthugala, Sasanka Dhanujaya & Ruwan
              Darshana — YouTube lessons paired with direct PDF downloads.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onQuickJump('recordings')}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-semibold shadow-sm"
          >
            Open Recordings & Documents →
          </button>
        </div>
      </div>
    </div>
  );
}
