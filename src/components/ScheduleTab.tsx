'use client';

import React, { useState } from 'react';
import { Bell, BellOff, Plus, CheckCircle2, Trash2, Calendar, Volume2 } from 'lucide-react';
import type { Language, ScheduleTask, SubjectId } from '@/lib/types';
import { SUBJECT_META, UI_TEXT } from '@/lib/i18n';
import { REMINDER_SOUNDS, type SoundId } from '@/lib/sounds';

interface ScheduleTabProps {
  language: Language;
  tasks: ScheduleTask[];
  reminderSound: SoundId;
  onChangeSound: (sound: SoundId) => void;
  onAddTask: (task: ScheduleTask) => void;
  onToggleComplete: (id: string) => void;
  onToggleReminder: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onTestChime: () => void;
}

export default function ScheduleTab({
  language,
  tasks,
  reminderSound,
  onChangeSound,
  onAddTask,
  onToggleComplete,
  onToggleReminder,
  onDeleteTask,
  onTestChime,
}: ScheduleTabProps) {
  const t = UI_TEXT[language];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  const [date, setDate] = useState(tomorrow);
  const [startTime, setStartTime] = useState('06:00');
  const [endTime, setEndTime] = useState('08:00');
  const [subject, setSubject] = useState<SubjectId>('physics');
  const [unit, setUnit] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [notifPermission, setNotifPermission] = useState<string>(() =>
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );

  const requestNotif = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unit.trim()) return;
    onAddTask({
      id: `sch_${Date.now()}`,
      date,
      startTime,
      endTime,
      subject,
      unit: unit.trim(),
      reminderEnabled,
      completed: false,
    });
    setUnit('');
  };

  const sortedTasks = [...tasks].sort((a, b) =>
    `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`)
  );

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Loud Alarm Sound Selector & Notification Bar */}
      <div className="glass-card rounded-3xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm">
          <strong className="block">Loud Exact-Time &amp; 5-Minute Warning Alarms</strong>
          <span className="text-slate-500 dark:text-slate-400">
            Browser Alerts: <span className="font-semibold capitalize">{notifPermission}</span>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={reminderSound}
            onChange={(e) => onChangeSound(e.target.value as SoundId)}
            className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-xs font-semibold"
          >
            {REMINDER_SOUNDS.map((s) => (
              <option key={s.id} value={s.id}>
                {language === 'si' ? s.labelSi : s.labelEn}
              </option>
            ))}
          </select>
          {notifPermission !== 'granted' && (
            <button
              type="button"
              onClick={requestNotif}
              className="px-3.5 py-2 rounded-xl bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Bell className="w-3.5 h-3.5" /> Enable Alerts
            </button>
          )}
          <button
            type="button"
            onClick={onTestChime}
            className="px-3.5 py-2 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5" /> Test Loud Alarm
          </button>
        </div>
      </div>

      {/* Add New Schedule Block */}
      <form onSubmit={handleCreate} className="glass-card rounded-3xl p-5 space-y-4">
        <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
          <Calendar className="w-4 h-4 text-sky-500" /> {t.addSession}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
            />
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
            />
          </div>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as SubjectId)}
            className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          >
            {(Object.keys(SUBJECT_META) as SubjectId[]).map((id) => (
              <option key={id} value={id}>
                {SUBJECT_META[id][language]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="text"
            required
            placeholder="Unit / Topic (e.g. Organic Conversions / Trigonometry Past Paper)"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="flex-1 min-w-[220px] px-4 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700 text-sm"
          />
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={reminderEnabled}
              onChange={(e) => setReminderEnabled(e.target.checked)}
            />
            Loud Alarm
          </label>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-sm font-bold flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </form>

      {/* Scheduled List */}
      <div className="space-y-3">
        {sortedTasks.length === 0 ? (
          <div className="glass-card rounded-3xl p-8 text-center text-sm text-slate-500">
            No study blocks planned yet. Create one above or generate a 7-day plan with Gemini AI!
          </div>
        ) : (
          sortedTasks.map((task) => (
            <div
              key={task.id}
              className={`glass-card card-hover rounded-2xl p-4 flex items-center justify-between gap-3 ${
                task.completed ? 'opacity-65' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggleComplete(task.id)}
                  className={`mt-0.5 p-1 rounded-full ${
                    task.completed
                      ? 'text-emerald-500'
                      : 'text-slate-400 hover:text-emerald-500'
                  }`}
                >
                  <CheckCircle2 className="w-5 h-5" />
                </button>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-full border font-semibold ${SUBJECT_META[task.subject].badgeBg}`}
                    >
                      {SUBJECT_META[task.subject][language]}
                    </span>
                    <span className="font-mono text-slate-500">
                      {task.date} • {task.startTime}–{task.endTime}
                    </span>
                  </div>
                  <p
                    className={`font-semibold text-sm mt-1 ${
                      task.completed ? 'line-through text-slate-400' : ''
                    }`}
                  >
                    {task.unit}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleReminder(task.id)}
                  className={`p-2 rounded-xl border text-xs ${
                    task.reminderEnabled
                      ? 'border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400'
                      : 'border-slate-300/60 dark:border-slate-700 text-slate-400'
                  }`}
                  title="Toggle Alarm"
                >
                  {task.reminderEnabled ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  className="p-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
