'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  History,
  Timer,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { Language, StudyLogEntry, SubjectId } from '@/lib/types';
import { SUBJECT_META, UI_TEXT } from '@/lib/i18n';

interface StudyLogTabProps {
  language: Language;
  logs: StudyLogEntry[];
  onAddLog: (entry: StudyLogEntry) => void;
  onPlayChime: () => void;
}

export default function StudyLogTab({
  language,
  logs,
  onAddLog,
  onPlayChime,
}: StudyLogTabProps) {
  const t = UI_TEXT[language];
  const todayStr = new Date().toISOString().slice(0, 10);

  const [preset, setPreset] = useState<'50-10' | '25-5'>('50-10');
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [running, setRunning] = useState(false);
  const [blackFullscreen, setBlackFullscreen] = useState(false);
  const [pomoSubject, setPomoSubject] = useState<SubjectId>('maths');
  const [pomoTopic, setPomoTopic] = useState('Deep Focus Session');

  const [manualSubject, setManualSubject] = useState<SubjectId>('bio');
  const [manualMinutes, setManualMinutes] = useState(60);
  const [manualTopic, setManualTopic] = useState('');
  const [selectedDate, setSelectedDate] = useState(todayStr);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onPlayChime();
          const mins = preset === '50-10' ? 50 : 25;
          onAddLog({
            id: `pomo_${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            subject: pomoSubject,
            minutes: mins,
            topic: pomoTopic || 'Pomodoro Focus Session',
            source: 'pomodoro',
            timestamp: new Date().toISOString(),
          });
          return preset === '50-10' ? 50 * 60 : 25 * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, preset, pomoSubject, pomoTopic, onAddLog, onPlayChime]);

  const toggleBlackFullscreen = async () => {
    if (!blackFullscreen) {
      setBlackFullscreen(true);
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
      } catch {
        // iOS / older browser uses fixed black overlay seamlessly
      }
    } else {
      setBlackFullscreen(false);
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          await document.exitFullscreen();
        }
      } catch {
        // ignore
      }
    }
  };

  const switchPreset = (next: '50-10' | '25-5') => {
    setRunning(false);
    setPreset(next);
    setSecondsLeft(next === '50-10' ? 50 * 60 : 25 * 60);
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualMinutes <= 0) return;
    onAddLog({
      id: `log_${Date.now()}`,
      date: todayStr,
      subject: manualSubject,
      minutes: manualMinutes,
      topic: manualTopic.trim() || 'Self Study',
      source: 'manual',
      timestamp: new Date().toISOString(),
    });
    setManualTopic('');
  };

  const dayLogs = useMemo(
    () => logs.filter((l) => l.date === selectedDate),
    [logs, selectedDate]
  );
  const dayTotalMins = dayLogs.reduce((acc, item) => acc + item.minutes, 0);

  const totalSecs = preset === '50-10' ? 50 * 60 : 25 * 60;
  const pct = Math.round(((totalSecs - secondsLeft) / totalSecs) * 100);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Pitch-Black AMOLED Fullscreen Pomodoro Overlay */}
      {blackFullscreen && (
        <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col items-center justify-between p-6 sm:p-10 select-none animate-modal-pop">
          <div className="w-full flex items-center justify-between max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
              {SUBJECT_META[pomoSubject][language]} • {pomoTopic}
            </span>
            <button
              type="button"
              onClick={toggleBlackFullscreen}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Minimize2 className="w-4 h-4" /> Exit Black Screen
            </button>
          </div>

          <div className="text-center space-y-6 w-full max-w-2xl">
            <div className="text-[22vw] sm:text-[130px] leading-none font-extrabold font-mono tracking-wider text-white">
              {mm}:{ss}
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              AMOLED Pure Black Focus Mode — {running ? 'Deep Focus Running' : 'Paused'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="px-8 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm flex items-center gap-2 shadow-lg"
            >
              {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {running ? 'Pause' : 'Start Focus'}
            </button>
            <button
              type="button"
              onClick={() => switchPreset(preset)}
              className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
      )}

      {/* Standard Pomodoro Card */}
      <div className="glass-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-base flex items-center gap-2">
            <Timer className="w-5 h-5 text-sky-500" /> {t.pomodoroTitle}
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => switchPreset('50-10')}
              className={`px-3 py-1 rounded-xl text-xs font-bold ${
                preset === '50-10'
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-200/70 dark:bg-slate-800'
              }`}
            >
              50m / 10m
            </button>
            <button
              type="button"
              onClick={() => switchPreset('25-5')}
              className={`px-3 py-1 rounded-xl text-xs font-bold ${
                preset === '25-5'
                  ? 'bg-sky-500 text-white'
                  : 'bg-slate-200/70 dark:bg-slate-800'
              }`}
            >
              25m / 5m
            </button>
            <button
              type="button"
              onClick={toggleBlackFullscreen}
              className="px-3 py-1 rounded-xl bg-slate-950 text-white text-xs font-bold inline-flex items-center gap-1.5 border border-slate-700"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Black Fullscreen
            </button>
          </div>
        </div>

        <div className="text-center py-4">
          <div className="text-5xl sm:text-6xl font-extrabold font-mono tracking-wider text-sky-600 dark:text-sky-400">
            {mm}:{ss}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Auto-saves completed sessions permanently to today’s Study Log
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
          <select
            value={pomoSubject}
            onChange={(e) => setPomoSubject(e.target.value as SubjectId)}
            className="px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          >
            {(Object.keys(SUBJECT_META) as SubjectId[]).map((id) => (
              <option key={id} value={id}>
                {SUBJECT_META[id][language]}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Focus Topic"
            value={pomoTopic}
            onChange={(e) => setPomoTopic(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          />
        </div>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-md"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pause' : 'Start Focus'}
          </button>
          <button
            type="button"
            onClick={() => switchPreset(preset)}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      {/* Quick Manual Log Entry */}
      <form onSubmit={handleManualAdd} className="glass-card rounded-3xl p-5 space-y-3">
        <h3 className="font-bold text-sm">Log Completed Study Hours Manually</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-sm">
          <select
            value={manualSubject}
            onChange={(e) => setManualSubject(e.target.value as SubjectId)}
            className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          >
            {(Object.keys(SUBJECT_META) as SubjectId[]).map((id) => (
              <option key={id} value={id}>
                {SUBJECT_META[id][language]}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={5}
            max={600}
            value={manualMinutes}
            onChange={(e) => setManualMinutes(Number(e.target.value))}
            placeholder="Minutes"
            className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          />
          <input
            type="text"
            placeholder="Unit / Paper Studied"
            value={manualTopic}
            onChange={(e) => setManualTopic(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700"
          />
          <button
            type="submit"
            className="py-2 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Save Log
          </button>
        </div>
      </form>

      {/* Immutable Historical Calendar Archive */}
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
              <History className="w-4 h-4 text-purple-500" /> Immutable Historical Archive
            </h3>
            <p className="text-xs text-slate-500">
              Select any past date to inspect permanent local study logs
            </p>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm font-mono"
          />
        </div>

        <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between text-sm">
          <span>
            Total Studied on <strong>{selectedDate}</strong>
          </span>
          <span className="font-extrabold text-sky-600 dark:text-sky-400">
            {(dayTotalMins / 60).toFixed(2)} hrs ({dayTotalMins} mins)
          </span>
        </div>

        <div className="space-y-2">
          {dayLogs.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-4">
              No logged study records for {selectedDate}.
            </p>
          ) : (
            dayLogs.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3 text-sm"
              >
                <div>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full border font-semibold ${SUBJECT_META[item.subject].badgeBg}`}
                  >
                    {SUBJECT_META[item.subject][language]}
                  </span>
                  <p className="font-semibold mt-1">{item.topic}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold font-mono">{item.minutes} min</div>
                  <div className="text-[10px] uppercase text-slate-400">{item.source}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
