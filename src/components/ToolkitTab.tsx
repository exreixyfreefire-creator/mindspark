'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckSquare,
  LineChart,
  BookMarked,
  Sparkles,
  WifiOff,
  Send,
  Plus,
  Search,
  Landmark,
  ExternalLink,
  Zap,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AdminContentBundle,
  AppSettings,
  FormulaEntry,
  GovResourceLink,
  PastPaperScore,
  ScheduleTask,
  SubjectId,
} from '@/lib/types';
import { SUBJECT_META, UI_TEXT } from '@/lib/i18n';
import {
  DEFAULT_GOV_RESOURCES,
  SL_AL_FORMULA_VAULT,
  SL_AL_SYLLABUS,
} from '@/lib/syllabusData';

interface ToolkitTabProps {
  settings: AppSettings;
  isOnline: boolean;
  bundle: AdminContentBundle;
  isAdmin: boolean;
  onUpdateBundle: (next: AdminContentBundle) => void;
  syllabusProgress: Record<string, boolean>;
  onToggleUnit: (unitId: string) => void;
  pastPaperScores: PastPaperScore[];
  onAddScore: (score: PastPaperScore) => void;
  onImportAiSchedule: (tasks: ScheduleTask[]) => void;
}

export default function ToolkitTab({
  settings,
  isOnline,
  bundle,
  isAdmin,
  onUpdateBundle,
  syllabusProgress,
  onToggleUnit,
  pastPaperScores,
  onAddScore,
  onImportAiSchedule,
}: ToolkitTabProps) {
  const t = UI_TEXT[settings.language];
  const [subTab, setSubTab] = useState<
    'gov' | 'formulas' | 'quickquiz' | 'syllabus' | 'papers' | 'ai'
  >('gov');

  // Formula Vault state
  const [vaultSubject, setVaultSubject] = useState<'all' | SubjectId>('all');
  const [vaultSearch, setVaultSearch] = useState('');
  const [editingFormula, setEditingFormula] = useState<FormulaEntry | null>(null);

  // Gov Resources Admin modal
  const [editingGov, setEditingGov] = useState<GovResourceLink | null>(null);

  // Syllabus filter
  const [sylSubject, setSylSubject] = useState<SubjectId>('maths');

  // Past paper form
  const [ppYear, setPpYear] = useState(2025);
  const [ppSubject, setPpSubject] = useState<SubjectId>('physics');
  const [pp1, setPp1] = useState(38);
  const [pp2, setPp2] = useState(34);

  // Instant AI Quick Quiz state
  const [quizTopic, setQuizTopic] = useState('Trigonometry General Solutions');
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizResult, setQuizResult] = useState('');

  // Gemini AI Tutor state
  const [aiMode, setAiMode] = useState<'doubt-solver' | 'quiz' | 'short-notes' | 'study-plan'>(
    'doubt-solver'
  );
  const [aiPrompt, setAiPrompt] = useState('');
  const [weakSubjects, setWeakSubjects] = useState('Organic Chemistry, Trigonometry');
  const [dailyHours, setDailyHours] = useState(6);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [generatedPlan, setGeneratedPlan] = useState<
    Array<{ dayOffset: number; startTime: string; endTime: string; subject: SubjectId; unit: string }>
  >([]);

  const allGovLinks = useMemo(
    () =>
      bundle.govResources && bundle.govResources.length > 0
        ? bundle.govResources
        : DEFAULT_GOV_RESOURCES,
    [bundle.govResources]
  );

  const allFormulas = useMemo(
    () => [...(bundle.customFormulas || []), ...SL_AL_FORMULA_VAULT],
    [bundle.customFormulas]
  );

  const filteredFormulas = useMemo(() => {
    const q = vaultSearch.toLowerCase().trim();
    return allFormulas.filter((f) => {
      if (vaultSubject !== 'all' && f.subject !== vaultSubject) return false;
      if (!q) return true;
      return (
        f.title.toLowerCase().includes(q) ||
        f.formula.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.notesSi.toLowerCase().includes(q)
      );
    });
  }, [allFormulas, vaultSubject, vaultSearch]);

  const subjectUnits = useMemo(
    () => SL_AL_SYLLABUS.filter((u) => u.subject === sylSubject),
    [sylSubject]
  );

  const handleSaveGov = (item: GovResourceLink) => {
    const base =
      bundle.govResources && bundle.govResources.length > 0
        ? bundle.govResources
        : DEFAULT_GOV_RESOURCES;
    const exists = base.some((x) => x.id === item.id);
    const next = exists ? base.map((x) => (x.id === item.id ? item : x)) : [item, ...base];
    onUpdateBundle({ ...bundle, govResources: next });
    setEditingGov(null);
  };

  const handleDeleteGov = (id: string) => {
    const base =
      bundle.govResources && bundle.govResources.length > 0
        ? bundle.govResources
        : DEFAULT_GOV_RESOURCES;
    onUpdateBundle({ ...bundle, govResources: base.filter((x) => x.id !== id) });
  };

  const handleSaveFormula = (item: FormulaEntry) => {
    const base = bundle.customFormulas || [];
    const exists = base.some((x) => x.id === item.id);
    const next = exists ? base.map((x) => (x.id === item.id ? item : x)) : [item, ...base];
    onUpdateBundle({ ...bundle, customFormulas: next });
    setEditingFormula(null);
  };

  const handleDeleteCustomFormula = (id: string) => {
    onUpdateBundle({
      ...bundle,
      customFormulas: (bundle.customFormulas || []).filter((x) => x.id !== id),
    });
  };

  const handleAddScore = (e: React.FormEvent) => {
    e.preventDefault();
    onAddScore({
      id: `pp_${Date.now()}`,
      year: ppYear,
      subject: ppSubject,
      paper1: pp1,
      paper2: pp2,
      total: pp1 + pp2,
      dateLogged: new Date().toISOString().slice(0, 10),
    });
  };

  const runInstantQuiz = async (topicOverride?: string) => {
    if (!isOnline) return;
    const chosen = topicOverride || quizTopic;
    setQuizTopic(chosen);
    setQuizLoading(true);
    setQuizResult('');
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quiz',
          prompt: chosen,
          language: settings.language,
          model: settings.geminiModel,
          apiKey: settings.geminiApiKey || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI error');
      setQuizResult(data.text || '');
    } catch (err: unknown) {
      setQuizResult(`⚠️ ${err instanceof Error ? err.message : 'Quiz error'}`);
    } finally {
      setQuizLoading(false);
    }
  };

  const handleRunAi = async () => {
    if (!isOnline) return;
    setAiLoading(true);
    setAiOutput('');
    setGeneratedPlan([]);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: aiMode,
          prompt: aiPrompt,
          language: settings.language,
          model: settings.geminiModel,
          apiKey: settings.geminiApiKey || undefined,
          planInput:
            aiMode === 'study-plan'
              ? {
                  stream: settings.stream,
                  examYear: settings.batch,
                  weakSubjects,
                  dailyHours,
                }
              : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI error');
      if (aiMode === 'study-plan' && data.result?.sessions) {
        setAiOutput(data.result.summary || '7-Day A/L Study Plan Ready!');
        setGeneratedPlan(data.result.sessions);
      } else {
        setAiOutput(data.text || data.raw || '');
      }
    } catch (err: unknown) {
      setAiOutput(`⚠️ ${err instanceof Error ? err.message : 'AI error'}`);
    } finally {
      setAiLoading(false);
    }
  };

  const importPlanToSchedule = () => {
    const baseDate = new Date();
    const tasks: ScheduleTask[] = generatedPlan.map((s, idx) => {
      const d = new Date(baseDate.getTime() + (s.dayOffset || 0) * 86400000);
      return {
        id: `ai_${Date.now()}_${idx}`,
        date: d.toISOString().slice(0, 10),
        startTime: s.startTime || '06:00',
        endTime: s.endTime || '08:00',
        subject: s.subject || 'maths',
        unit: s.unit || 'AI Study Block',
        reminderEnabled: true,
        completed: false,
      };
    });
    onImportAiSchedule(tasks);
    setAiOutput((prev) => `${prev}\n\n✅ Added ${tasks.length} study blocks to your Schedule tab!`);
  };

  const chartScores = [...pastPaperScores].sort((a, b) => a.year - b.year).slice(-10);

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Top Column Switcher (6 columns on desktop, 2-3 on mobile) */}
      <div className="glass-card rounded-3xl p-2 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
        {(
          [
            { id: 'gov', label: t.govPapers, icon: Landmark },
            { id: 'quickquiz', label: t.instantQuiz, icon: Zap },
            { id: 'formulas', label: t.formulaVault, icon: BookMarked },
            { id: 'syllabus', label: t.syllabusTracker, icon: CheckSquare },
            { id: 'papers', label: t.pastPapers, icon: LineChart },
            { id: 'ai', label: t.aiTutor, icon: Sparkles },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = subTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`py-2.5 px-2.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 ${
                active
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OFFICIAL GOVERNMENT PAST PAPERS & NIE RESOURCE BOOKS */}
      {subTab === 'gov' && (
        <div className="space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-extrabold text-base">
                Official Sri Lankan Government Past Papers &amp; NIE Resource Books
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Direct official links to NIE, Department of Examinations (DoE), and e-Thaksalawa
              </p>
            </div>
            {isAdmin && (
              <button
                type="button"
                onClick={() =>
                  setEditingGov({
                    id: `gov_${Date.now()}`,
                    title: '',
                    subtitle: '',
                    url: 'https://',
                    category: 'Past Papers',
                    subject: 'all',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add Paper / Book Preset
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allGovLinks.map((res) => (
              <div key={res.id} className="glass-card card-hover rounded-3xl p-5 space-y-3 relative">
                {isAdmin && (
                  <div className="absolute top-3 right-3 flex gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingGov(res)}
                      className="p-1.5 rounded-lg bg-amber-500 text-white"
                      title="Edit Resource"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGov(res.id)}
                      className="p-1.5 rounded-lg bg-rose-500 text-white"
                      title="Delete Resource"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                  {res.category}
                </span>
                <h4 className="font-bold text-sm sm:text-base pr-14">{res.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">{res.subtitle}</p>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 text-xs font-bold"
                >
                  Open Official Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. INSTANT GEMINI AI PRACTICE QUESTIONS (ක්ෂණික ප්‍රශ්න) */}
      {subTab === 'quickquiz' && (
        <div className="glass-card rounded-3xl p-5 space-y-4 animate-tab-enter">
          <div>
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" /> Gemini AI Instant A/L Practice Questions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tap any syllabus unit or type your own topic to generate 5 A/L-standard MCQs instantly
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              'Trigonometry General Solutions',
              'Organic Chemistry Conversions',
              'Current Electricity & Kirchhoff',
              'Photosynthesis C3 vs C4',
              'Simple Harmonic Motion',
              'Genetics & Hardy-Weinberg',
            ].map((presetTopic) => (
              <button
                key={presetTopic}
                type="button"
                onClick={() => runInstantQuiz(presetTopic)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-sky-500/15 hover:bg-sky-500/25 text-sky-700 dark:text-sky-300 border border-sky-500/30"
              >
                ⚡ {presetTopic}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={quizTopic}
              onChange={(e) => setQuizTopic(e.target.value)}
              placeholder="ඕනෑම A/L පාඩමක් ටයිප් කරන්න..."
              className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl bg-white/75 dark:bg-slate-900/75 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <button
              type="button"
              disabled={!isOnline || quizLoading}
              onClick={() => runInstantQuiz()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm shadow-sm"
            >
              {quizLoading ? 'Generating...' : 'Generate 5 MCQs'}
            </button>
          </div>

          {quizResult && (
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 whitespace-pre-wrap text-sm leading-relaxed">
              {quizResult}
            </div>
          )}
        </div>
      )}

      {/* 3. COMPLETE FORMULAS, TRIGONOMETRY & REACTIONS VAULT */}
      {subTab === 'formulas' && (
        <div className="space-y-4 animate-tab-enter">
          <div className="glass-card rounded-3xl p-4 flex flex-wrap gap-3 items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'maths', 'physics', 'chemistry', 'bio'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setVaultSubject(sub)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    vaultSubject === sub
                      ? 'bg-sky-500 text-white border-sky-500'
                      : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                  }`}
                >
                  {sub === 'all' ? 'All Subjects' : SUBJECT_META[sub][settings.language]}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 flex-1 min-w-[200px] justify-end">
              <div className="relative flex-1 max-w-xs">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search sin2A, PCC, Doppler, Ψw..."
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700 text-xs"
                />
              </div>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() =>
                    setEditingFormula({
                      id: `cf_${Date.now()}`,
                      subject: 'maths',
                      category: 'Custom Formula',
                      title: '',
                      formula: '',
                      notesSi: '',
                      notesEn: '',
                    })
                  }
                  className="px-3 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Preset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFormulas.map((entry) => {
              const isCustom = (bundle.customFormulas || []).some((x) => x.id === entry.id);
              return (
                <div key={entry.id} className="glass-card card-hover rounded-3xl p-5 space-y-2.5 relative">
                  {isAdmin && (
                    <div className="absolute top-3 right-3 flex gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingFormula(entry)}
                        className="p-1.5 rounded-lg bg-amber-500 text-white"
                        title="Edit Formula"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomFormula(entry.id)}
                          className="p-1.5 rounded-lg bg-rose-500 text-white"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full border text-xs font-semibold ${SUBJECT_META[entry.subject].badgeBg}`}
                  >
                    {entry.category}
                  </span>
                  <h4 className="font-bold text-sm sm:text-base pr-12">{entry.title}</h4>
                  <div className="p-3 rounded-2xl bg-slate-900 text-sky-300 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
                    {entry.formula}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {settings.language === 'si' ? entry.notesSi : entry.notesEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. SYLLABUS TRACKER */}
      {subTab === 'syllabus' && (
        <div className="glass-card rounded-3xl p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap gap-2">
            {(['maths', 'bio', 'physics', 'chemistry'] as SubjectId[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSylSubject(sub)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                  sylSubject === sub
                    ? 'bg-sky-500 text-white border-sky-500'
                    : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                }`}
              >
                {SUBJECT_META[sub][settings.language]}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {subjectUnits.map((unit) => {
              const done = Boolean(syllabusProgress[unit.id]);
              return (
                <label
                  key={unit.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => onToggleUnit(unit.id)}
                      className="w-4 h-4 accent-emerald-500"
                    />
                    <div>
                      <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold">
                        {unit.unitNumber}
                      </span>
                      <p className={`text-sm font-semibold ${done ? 'line-through opacity-60' : ''}`}>
                        {settings.language === 'si' ? unit.titleSi : unit.titleEn}
                      </p>
                    </div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. PAST PAPER SCORE CHART */}
      {subTab === 'papers' && (
        <div className="space-y-4 animate-tab-enter">
          <form onSubmit={handleAddScore} className="glass-card rounded-3xl p-5 space-y-3">
            <h3 className="font-bold text-sm">Log Past Paper Marks (2015–2026)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-sm">
              <select
                value={ppYear}
                onChange={(e) => setPpYear(Number(e.target.value))}
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              >
                {Array.from({ length: 12 }, (_, i) => 2026 - i).map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} A/L
                  </option>
                ))}
              </select>
              <select
                value={ppSubject}
                onChange={(e) => setPpSubject(e.target.value as SubjectId)}
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              >
                {(['maths', 'bio', 'physics', 'chemistry'] as SubjectId[]).map((s) => (
                  <option key={s} value={s}>
                    {SUBJECT_META[s][settings.language]}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={0}
                max={50}
                value={pp1}
                onChange={(e) => setPp1(Number(e.target.value))}
                placeholder="Paper I (/50)"
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              />
              <input
                type="number"
                min={0}
                max={50}
                value={pp2}
                onChange={(e) => setPp2(Number(e.target.value))}
                placeholder="Paper II (/50)"
                className="px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
              />
              <button
                type="submit"
                className="py-2 rounded-xl bg-sky-600 text-white font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" /> Log
              </button>
            </div>
          </form>

          <div className="glass-card rounded-3xl p-5 space-y-3">
            <h4 className="font-bold text-sm">Past Paper Score Trend (%)</h4>
            {chartScores.length === 0 ? (
              <p className="text-xs text-slate-500">Log your first past paper above to view your progress curve.</p>
            ) : (
              <svg viewBox="0 0 400 130" className="w-full h-36 overflow-visible">
                <polyline
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="3"
                  points={chartScores
                    .map((s, i) => {
                      const x = chartScores.length === 1 ? 200 : (i / (chartScores.length - 1)) * 360 + 20;
                      const y = 110 - (Math.min(100, s.total) / 100) * 90;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
                {chartScores.map((s, i) => {
                  const x = chartScores.length === 1 ? 200 : (i / (chartScores.length - 1)) * 360 + 20;
                  const y = 110 - (Math.min(100, s.total) / 100) * 90;
                  return (
                    <g key={s.id}>
                      <circle cx={x} cy={y} r="4.5" fill="#10b981" />
                      <text x={x} y={y - 8} textAnchor="middle" fontSize="9" fill="currentColor">
                        {s.total}%
                      </text>
                      <text x={x} y={126} textAnchor="middle" fontSize="9" fill="#64748b">
                        {s.year}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>
        </div>
      )}

      {/* 6. GEMINI AI STUDY ASSISTANT */}
      {subTab === 'ai' && (
        <div className="glass-card rounded-3xl p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-base flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-500" /> {t.aiTutor}
              </h3>
              <p className="text-xs text-slate-500">
                Active Model: <span className="font-mono font-bold">{settings.geminiModel}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'doubt-solver', label: 'Doubt & Maths Solver' },
                  { id: 'study-plan', label: 'Study Plan Generator' },
                  { id: 'quiz', label: '5 A/L MCQs' },
                  { id: 'short-notes', label: 'Short Notes' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setAiMode(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    aiMode === m.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-200/70 dark:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {!isOnline ? (
            <div className="p-4 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-sm flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-amber-500 shrink-0" />
              <span>You are currently offline. Connect to the internet to unlock Gemini AI.</span>
            </div>
          ) : (
            <div className="space-y-3">
              {aiMode === 'study-plan' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <input
                    type="text"
                    value={weakSubjects}
                    onChange={(e) => setWeakSubjects(e.target.value)}
                    placeholder="Weak Units (e.g. Organic, Mechanics, Genetics)"
                    className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
                  />
                  <input
                    type="number"
                    min={1}
                    max={14}
                    value={dailyHours}
                    onChange={(e) => setDailyHours(Number(e.target.value))}
                    placeholder="Daily Free Hours"
                    className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700"
                  />
                </div>
              ) : (
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Enter any Combined Maths equation, Physics problem, Organic conversion, or Biology essay topic..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              )}

              <button
                type="button"
                disabled={aiLoading}
                onClick={handleRunAi}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-sm inline-flex items-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4" />
                {aiLoading ? 'Gemini is thinking...' : 'Generate Answer'}
              </button>

              {aiOutput && (
                <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 whitespace-pre-wrap text-sm leading-relaxed">
                  {aiOutput}
                </div>
              )}

              {generatedPlan.length > 0 && (
                <button
                  type="button"
                  onClick={importPlanToSchedule}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
                >
                  + Add All {generatedPlan.length} Generated Blocks to Schedule Tab
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* ADMIN MODAL: Edit / Add Gov Paper or Book Link */}
      {editingGov && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card animate-modal-pop w-full max-w-md rounded-3xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Edit Government / Past Paper Link</h3>
              <button type="button" onClick={() => setEditingGov(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              placeholder="Title"
              value={editingGov.title}
              onChange={(e) => setEditingGov({ ...editingGov, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <input
              type="text"
              placeholder="Description"
              value={editingGov.subtitle}
              onChange={(e) => setEditingGov({ ...editingGov, subtitle: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <input
              type="url"
              placeholder="https://..."
              value={editingGov.url}
              onChange={(e) => setEditingGov({ ...editingGov, url: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <button
              type="button"
              onClick={() => handleSaveGov(editingGov)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
            >
              Save &amp; Sync Live
            </button>
          </div>
        </div>
      )}

      {/* ADMIN MODAL: Edit / Add Formula or Reaction Preset */}
      {editingFormula && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card animate-modal-pop w-full max-w-md rounded-3xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Edit Formula / Reaction Preset</h3>
              <button type="button" onClick={() => setEditingFormula(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <select
              value={editingFormula.subject}
              onChange={(e) =>
                setEditingFormula({ ...editingFormula, subject: e.target.value as SubjectId })
              }
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            >
              <option value="maths">Combined Maths</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="bio">Biology</option>
            </select>
            <input
              type="text"
              placeholder="Category (e.g. Trigonometry / Organic)"
              value={editingFormula.category}
              onChange={(e) => setEditingFormula({ ...editingFormula, category: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <input
              type="text"
              placeholder="Formula Title"
              value={editingFormula.title}
              onChange={(e) => setEditingFormula({ ...editingFormula, title: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Equation or Reaction Pathway"
              value={editingFormula.formula}
              onChange={(e) => setEditingFormula({ ...editingFormula, formula: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm font-mono"
            />
            <input
              type="text"
              placeholder="Sinhala Note"
              value={editingFormula.notesSi}
              onChange={(e) => setEditingFormula({ ...editingFormula, notesSi: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            <button
              type="button"
              onClick={() => handleSaveFormula(editingFormula)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
            >
              Save Formula Live
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
