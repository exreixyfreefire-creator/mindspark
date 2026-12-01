'use client';

import React, { useRef } from 'react';
import {
  Globe,
  Sun,
  Moon,
  Monitor,
  Type,
  Sliders,
  Sparkles,
  Download,
  Upload,
  LogOut,
  Volume2,
} from 'lucide-react';
import type {
  AnimationLevel,
  AppSettings,
  FontChoice,
  Language,
  ThemeMode,
} from '@/lib/types';
import { UI_TEXT } from '@/lib/i18n';
import { exportFullBackup, importFullBackup } from '@/lib/db';
import { playReminderSound, REMINDER_SOUNDS, type SoundId } from '@/lib/sounds';

interface SettingsTabProps {
  settings: AppSettings;
  onUpdate: (next: AppSettings) => void;
  onLogout: () => void;
  onBackupImported: () => void;
}

const FONT_OPTIONS: Array<{ id: FontChoice; label: string; sample: string; cssVar: string }> = [
  {
    id: 'jakarta',
    label: 'Plus Jakarta + Noto Sinhala',
    sample: 'Modern Study Default • උසස් පෙළ විද්‍යාව',
    cssVar: 'var(--font-jakarta), var(--font-sinhala-sans), sans-serif',
  },
  {
    id: 'inter',
    label: 'Inter Clean Tech',
    sample: 'Ultra-Crisp Reading • ත්‍රිකෝණමිතිය',
    cssVar: 'var(--font-inter), var(--font-sinhala-sans), sans-serif',
  },
  {
    id: 'poppins',
    label: 'Poppins + Abhaya Libre',
    sample: 'Warm Academic Book • ජීව විද්‍යාව',
    cssVar: 'var(--font-poppins), var(--font-abhaya), sans-serif',
  },
  {
    id: 'outfit',
    label: 'Outfit + Noto Serif Sinhala',
    sample: 'Premium Editorial • රසායන විද්‍යාව',
    cssVar: 'var(--font-outfit), var(--font-sinhala-serif), serif',
  },
  {
    id: 'monoStudy',
    label: 'JetBrains Mono Focus',
    sample: 'STEM / Equations • sin²θ + cos²θ = 1',
    cssVar: 'var(--font-jetbrains), var(--font-sinhala-sans), monospace',
  },
];

export default function SettingsTab({
  settings,
  onUpdate,
  onLogout,
  onBackupImported,
}: SettingsTabProps) {
  const t = UI_TEXT[settings.language];
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleExport = async () => {
    const json = await exportFullBackup();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AL_Study_Hub_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = await importFullBackup(text);
    if (ok) {
      onBackupImported();
      alert('Backup restored successfully!');
    } else {
      alert('Invalid JSON backup file.');
    }
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Language & Theme */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card rounded-3xl p-5 space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-500" /> {t.languageLabel}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'si', label: 'සිංහල' },
                { id: 'en', label: 'English' },
                { id: 'ta', label: 'தமிழ்' },
              ] as Array<{ id: Language; label: string }>
            ).map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => onUpdate({ ...settings, language: lang.id })}
                className={`py-2.5 rounded-xl text-xs font-bold border ${
                  settings.language === lang.id
                    ? 'bg-sky-500 text-white border-sky-500'
                    : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-500" /> {t.themeMode}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
                { id: 'system', label: 'System', icon: Monitor },
              ] as Array<{
                id: ThemeMode;
                label: string;
                icon: React.ComponentType<{ className?: string }>;
              }>
            ).map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onUpdate({ ...settings, theme: mode.id })}
                  className={`py-2.5 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 ${
                    settings.theme === mode.id
                      ? 'bg-sky-500 text-white border-sky-500'
                      : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {mode.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 10 Loud Reminder Alarm Sounds & Volume Control */}
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-rose-500" /> Reminder Alarm Sound (10 Loud Tones)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          <select
            value={settings.reminderSound || 'classic_bell'}
            onChange={(e) => {
              const snd = e.target.value as SoundId;
              onUpdate({ ...settings, reminderSound: snd });
              playReminderSound(snd, settings.reminderVolume ?? 0.9);
            }}
            className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm font-semibold"
          >
            {REMINDER_SOUNDS.map((s) => (
              <option key={s.id} value={s.id}>
                {settings.language === 'si' ? s.labelSi : s.labelEn}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() =>
              playReminderSound(settings.reminderSound || 'classic_bell', settings.reminderVolume ?? 0.9)
            }
            className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Volume2 className="w-4 h-4" /> Test Loud Sound
          </button>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold">
            <span>Alarm Volume</span>
            <span>{Math.round((settings.reminderVolume ?? 0.9) * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.0}
            step={0.1}
            value={settings.reminderVolume ?? 0.9}
            onChange={(e) => onUpdate({ ...settings, reminderVolume: Number(e.target.value) })}
            className="w-full accent-rose-500"
          />
        </div>
      </div>

      {/* Study Font Family Switcher */}
      <div className="glass-card rounded-3xl p-5 space-y-3">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Type className="w-4 h-4 text-purple-500" /> {t.fontSelector}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {FONT_OPTIONS.map((font) => {
            const active = settings.font === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => onUpdate({ ...settings, font: font.id })}
                style={{ fontFamily: font.cssVar }}
                className={`p-3.5 rounded-2xl text-left border ${
                  active
                    ? 'bg-sky-500/15 border-sky-500 ring-1 ring-sky-500'
                    : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                }`}
              >
                <div className="font-bold text-sm">{font.label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {font.sample}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual & Legacy Device Performance Controls */}
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Sliders className="w-4 h-4 text-emerald-500" /> Visual &amp; Animation Performance Controls
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>{t.glassControl}</span>
              <span>
                {settings.glassIntensity === 0
                  ? 'Off (Fast Solid Cards)'
                  : `Level ${settings.glassIntensity}`}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              value={settings.glassIntensity}
              onChange={(e) =>
                onUpdate({ ...settings, glassIntensity: Number(e.target.value) })
              }
              className="w-full accent-sky-500"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold block">{t.animationControl}</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'full', label: 'Full Smooth' },
                  { id: 'reduced', label: 'Reduced' },
                  { id: 'off', label: 'Off' },
                ] as Array<{ id: AnimationLevel; label: string }>
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => onUpdate({ ...settings, animationLevel: lvl.id })}
                  className={`py-2 rounded-xl text-xs font-bold border ${
                    settings.animationLevel === lvl.id
                      ? 'bg-emerald-500 text-white border-emerald-500'
                      : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exam Config & Gemini AI Settings */}
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <h3 className="font-bold text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-500" /> Exam Target &amp; Gemini AI Configuration
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">
              Target A/L Exam Date
            </label>
            <input
              type="date"
              value={settings.examDate}
              onChange={(e) => onUpdate({ ...settings, examDate: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">
              Daily Study Target (Hours)
            </label>
            <input
              type="number"
              min={1}
              max={16}
              value={Math.round(settings.dailyTargetMinutes / 60)}
              onChange={(e) =>
                onUpdate({ ...settings, dailyTargetMinutes: Number(e.target.value) * 60 })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">
              Personal Gemini API Key (Optional)
            </label>
            <input
              type="password"
              placeholder="Leave empty to use shared server key"
              value={settings.geminiApiKey}
              onChange={(e) => onUpdate({ ...settings, geminiApiKey: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 block mb-1">
              Gemini AI Model
            </label>
            <select
              value={settings.geminiModel}
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  geminiModel: e.target.value as
                    | 'gemini-3.8-flash'
                    | 'gemini-3.5-flash-lite'
                    | 'gemini-2.5-pro',
                })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
            >
              <option value="gemini-3.8-flash">gemini-3.8-flash (Latest Recommended)</option>
              <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Ultra Fast)</option>
              <option value="gemini-2.5-pro">gemini-2.5-pro (Deep Reasoning)</option>
            </select>
          </div>
        </div>
      </div>

      {/* JSON Backup Export/Import + Sign Out */}
      <div className="glass-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="px-4 py-2.5 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> {t.backupExport}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4" /> {t.backupImport}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="px-4 py-2.5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-xs font-bold inline-flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" /> {t.logout}
        </button>
      </div>
    </div>
  );
}
