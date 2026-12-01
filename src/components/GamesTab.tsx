'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Gamepad2,
  Zap,
  FlaskConical,
  Brain,
  Trophy,
  RotateCcw,
  Plus,
  X,
  CheckCircle2,
} from 'lucide-react';
import type {
  AdminContentBundle,
  CustomGameQuestion,
  Language,
  SubjectId,
} from '@/lib/types';
import { SUBJECT_META } from '@/lib/i18n';

interface GamesTabProps {
  language: Language;
  bundle: AdminContentBundle;
  isAdmin: boolean;
  onUpdateBundle: (next: AdminContentBundle) => void;
  onPlaySound: () => void;
}

const BUILTIN_QUESTIONS: CustomGameQuestion[] = [
  // Formula & Trig Sprint
  {
    id: 'g-trig-1',
    game: 'formula_sprint',
    subject: 'maths',
    question: 'sin(2A) in terms of t = tan(A) is:',
    options: ['2t / (1 + t²)', '(1 - t²) / (1 + t²)', '2t / (1 - t²)', '1 / (1 + t²)'],
    correctIndex: 0,
    explanation: 'sin(2A) = 2tanA / (1 + tan²A) = 2t / (1 + t²).',
  },
  {
    id: 'g-trig-2',
    game: 'formula_sprint',
    subject: 'maths',
    question: 'General solution of cos(θ) = cos(α) is:',
    options: ['nπ + (-1)ⁿα', '2nπ ± α', 'nπ + α', '2nπ + α'],
    correctIndex: 1,
    explanation: 'For cosine, θ = 2nπ ± α where n ∈ ℤ.',
  },
  {
    id: 'g-phy-1',
    game: 'formula_sprint',
    subject: 'physics',
    question: 'Energy stored in a charged capacitor C at voltage V:',
    options: ['CV²', '½CV²', '½CV', 'Q²C'],
    correctIndex: 1,
    explanation: 'E = ½QV = ½CV² = Q² / 2C.',
  },
  {
    id: 'g-phy-2',
    game: 'formula_sprint',
    subject: 'physics',
    question: 'Diffraction grating maxima condition:',
    options: ['d cosθ = nλ', 'd sinθ = nλ', 'λ sinθ = nd', 'd tanθ = nλ'],
    correctIndex: 1,
    explanation: 'Constructive interference occurs when d sinθ = nλ.',
  },
  // Organic Reagent Match
  {
    id: 'g-org-1',
    game: 'organic_match',
    subject: 'chemistry',
    question: 'Convert R-CH₂OH (1° Alcohol) → R-CHO (Aldehyde) without over-oxidation:',
    options: ['KMnO₄ / H⁺', 'PCC / CH₂Cl₂', 'LiAlH₄', 'Conc. H₂SO₄, 170°C'],
    correctIndex: 1,
    explanation: 'PCC (Pyridinium chlorochromate) stops oxidation cleanly at the aldehyde stage.',
  },
  {
    id: 'g-org-2',
    game: 'organic_match',
    subject: 'chemistry',
    question: 'Convert Aniline (Ar-NH₂) → Benzene Diazonium Chloride (Ar-N₂⁺Cl⁻):',
    options: ['HNO₃ / H₂SO₄', 'NaNO₂ / HCl at 0–5°C', 'KCN / EtOH', 'Br₂ / FeBr₃'],
    correctIndex: 1,
    explanation: 'Diazotization requires NaNO₂ + HCl kept ice-cold at 0–5°C.',
  },
  {
    id: 'g-org-3',
    game: 'organic_match',
    subject: 'chemistry',
    question: 'Which reagent gives a bright yellow precipitate (CHI₃) with CH₃CO-R?',
    options: ['Tollen’s Reagent', 'Lucas Reagent', 'I₂ / NaOH (Iodoform)', '2,4-DNP'],
    correctIndex: 2,
    explanation: 'Methyl ketones and ethanol/CH₃CH(OH)R give yellow CHI₃↓ with I₂/NaOH.',
  },
  // Bio & Physics True/False Lightning
  {
    id: 'g-tf-1',
    game: 'true_false',
    subject: 'bio',
    question: 'In C4 plants, PEP carboxylase fixes CO₂ first inside mesophyll cells.',
    options: ['True (සත්‍යයි)', 'False (අසත්‍යයි)'],
    correctIndex: 0,
    explanation: 'True! PEP carboxylase fixes CO₂ into oxaloacetate in mesophyll cells.',
  },
  {
    id: 'g-tf-2',
    game: 'true_false',
    subject: 'bio',
    question: 'Pure water at standard atmospheric pressure has a Water Potential Ψw = -1 MPa.',
    options: ['True (සත්‍යයි)', 'False (අසත්‍යයි)'],
    correctIndex: 1,
    explanation: 'False! Pure water has the maximum water potential: Ψw = 0 MPa.',
  },
  {
    id: 'g-tf-3',
    game: 'true_false',
    subject: 'physics',
    question: 'In the Photoelectric Effect, increasing light intensity increases the maximum kinetic energy of photoelectrons.',
    options: ['True (සත්‍යයි)', 'False (අසත්‍යයි)'],
    correctIndex: 1,
    explanation: 'False! Maximum KE depends only on frequency (hf = Φ + KE_max); intensity changes photocurrent.',
  },
];

export default function GamesTab({
  language,
  bundle,
  isAdmin,
  onUpdateBundle,
  onPlaySound,
}: GamesTabProps) {
  const [activeGame, setActiveGame] = useState<'formula_sprint' | 'organic_match' | 'true_false'>(
    'formula_sprint'
  );
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [playing, setPlaying] = useState(false);

  // Admin Add Question modal
  const [showAdd, setShowAdd] = useState(false);
  const [newQ, setNewQ] = useState('');
  const [newSubj, setNewSubj] = useState<SubjectId>('maths');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [newExp, setNewExp] = useState('');

  const allQuestions = useMemo(() => {
    const custom = bundle.customGameQuestions || [];
    return [...custom, ...BUILTIN_QUESTIONS].filter((q) => q.game === activeGame);
  }, [bundle.customGameQuestions, activeGame]);

  const currentQ = allQuestions[qIndex % Math.max(1, allQuestions.length)];

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          onPlaySound();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, onPlaySound]);

  const startGame = (gameId: 'formula_sprint' | 'organic_match' | 'true_false') => {
    setActiveGame(gameId);
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedOpt(null);
    setTimeLeft(60);
    setPlaying(true);
  };

  const handleAnswer = (idx: number) => {
    if (selectedOpt !== null || !currentQ) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      const gained = 10 + streak * 5;
      const nextScore = score + gained;
      setScore(nextScore);
      setStreak((s) => s + 1);
      if (nextScore > bestScore) setBestScore(nextScore);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    setSelectedOpt(null);
    setQIndex((i) => i + 1);
  };

  const handleSaveCustomQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.trim() || !opt0.trim() || !opt1.trim()) return;
    const opts =
      activeGame === 'true_false'
        ? ['True (සත්‍යයි)', 'False (අසත්‍යයි)']
        : [opt0, opt1, opt2 || 'Option 3', opt3 || 'Option 4'];
    const item: CustomGameQuestion = {
      id: `cq_${Date.now()}`,
      game: activeGame,
      subject: newSubj,
      question: newQ.trim(),
      options: opts,
      correctIndex: correctIdx,
      explanation: newExp.trim() || 'Verified A/L Concept.',
    };
    onUpdateBundle({
      ...bundle,
      customGameQuestions: [item, ...(bundle.customGameQuestions || [])],
    });
    setNewQ('');
    setOpt0('');
    setOpt1('');
    setOpt2('');
    setOpt3('');
    setNewExp('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Header + Game Selector */}
      <div className="glass-card rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">
                {language === 'si' ? 'A/L අධ්‍යාපනික ක්‍රීඩා (Study Games)' : 'A/L Study Mini-Games'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Boost your recall speed for Trigonometry, Organic Reagents, Biology &amp; Physics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4" /> Best: {bestScore} pts
            </span>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowAdd(true)}
                className="px-3 py-1.5 rounded-xl bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" /> Add Question
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            { id: 'formula_sprint', title: '⚡ Formula & Trig Blitz', sub: '60s Equation Speed Run', icon: Zap },
            { id: 'organic_match', title: '🧪 Organic Reagent Match', sub: 'Chemistry Conversions', icon: FlaskConical },
            { id: 'true_false', title: '🧬 Bio & Physics Lightning', sub: 'Rapid True / False', icon: Brain },
          ].map((g) => {
            const active = activeGame === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => startGame(g.id as 'formula_sprint' | 'organic_match' | 'true_false')}
                className={`p-3.5 rounded-2xl text-left border card-hover ${
                  active
                    ? 'bg-gradient-to-br from-sky-500/20 to-purple-500/20 border-sky-500'
                    : 'bg-white/60 dark:bg-slate-900/60 border-slate-300/60 dark:border-slate-700'
                }`}
              >
                <div className="font-bold text-sm">{g.title}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{g.sub}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Game Arena */}
      <div className="glass-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300">
              Score: {score}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
              🔥 Streak: {streak}x
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full font-mono ${
                timeLeft <= 10
                  ? 'bg-rose-500/20 text-rose-500'
                  : 'bg-slate-200/70 dark:bg-slate-800'
              }`}
            >
              ⏱ {timeLeft}s
            </span>
            <button
              type="button"
              onClick={() => startGame(activeGame)}
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {!playing && timeLeft === 0 ? (
          <div className="text-center py-8 space-y-3">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
            <h3 className="text-xl font-extrabold">Time’s Up! Final Score: {score} pts</h3>
            <button
              type="button"
              onClick={() => startGame(activeGame)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-bold text-sm"
            >
              Play Again
            </button>
          </div>
        ) : currentQ ? (
          <div className="space-y-4">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${SUBJECT_META[currentQ.subject].badgeBg}`}
            >
              {SUBJECT_META[currentQ.subject][language]}
            </span>
            <h3 className="text-base sm:text-lg font-bold leading-snug">{currentQ.question}</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentQ.options.map((opt, idx) => {
                const isChosen = selectedOpt === idx;
                const isCorrect = idx === currentQ.correctIndex;
                let style =
                  'bg-white/70 dark:bg-slate-900/70 border-slate-300/70 dark:border-slate-700 hover:border-sky-400';
                if (selectedOpt !== null) {
                  if (isCorrect) style = 'bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300';
                  else if (isChosen) style = 'bg-rose-500/20 border-rose-500 text-rose-600 dark:text-rose-300';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (!playing) setPlaying(true);
                      handleAnswer(idx);
                    }}
                    className={`p-3.5 rounded-2xl border text-left text-sm font-semibold ${style}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-medium flex-1">
                  💡 {currentQ.explanation}
                </p>
                <button
                  type="button"
                  onClick={nextQuestion}
                  className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold"
                >
                  Next Question →
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Admin Add Game Question Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveCustomQuestion}
            className="glass-card animate-modal-pop w-full max-w-md rounded-3xl p-6 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold">Add Custom A/L Game Question (Live Sync)</h3>
              <button type="button" onClick={() => setShowAdd(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <select
              value={newSubj}
              onChange={(e) => setNewSubj(e.target.value as SubjectId)}
              className="w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            >
              <option value="maths">Combined Maths</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="bio">Biology</option>
            </select>
            <input
              type="text"
              required
              placeholder="Question"
              value={newQ}
              onChange={(e) => setNewQ(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-sm"
            />
            {activeGame !== 'true_false' && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                <input required placeholder="Option 1" value={opt0} onChange={(e) => setOpt0(e.target.value)} className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700" />
                <input required placeholder="Option 2" value={opt1} onChange={(e) => setOpt1(e.target.value)} className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700" />
                <input placeholder="Option 3" value={opt2} onChange={(e) => setOpt2(e.target.value)} className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700" />
                <input placeholder="Option 4" value={opt3} onChange={(e) => setOpt3(e.target.value)} className="px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700" />
              </div>
            )}
            <select
              value={correctIdx}
              onChange={(e) => setCorrectIdx(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-xs"
            >
              <option value={0}>Correct Answer: Option 1 / True</option>
              <option value={1}>Correct Answer: Option 2 / False</option>
              {activeGame !== 'true_false' && <option value={2}>Correct Answer: Option 3</option>}
              {activeGame !== 'true_false' && <option value={3}>Correct Answer: Option 4</option>}
            </select>
            <input
              type="text"
              placeholder="Short Explanation"
              value={newExp}
              onChange={(e) => setNewExp(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-700 text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> Save &amp; Publish to Students
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
