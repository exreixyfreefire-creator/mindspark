'use client';

import React, { useState } from 'react';
import {
  Send,
  RefreshCw,
  Maximize2,
  Minimize2,
  ExternalLink,
  Pencil,
  Check,
  X,
  ShieldCheck,
  Globe,
  Play,
} from 'lucide-react';
import type { AdminContentBundle, Language, TeacherProfile } from '@/lib/types';
import { DEFAULT_TELEGRAM_PORTAL_URL, TEACHER_OFFICIAL_LINKS } from '@/lib/defaultTeachers';
import { SUBJECT_META } from '@/lib/i18n';

interface RecordingsTabProps {
  language: Language;
  bundle: AdminContentBundle;
  isAdmin: boolean;
  onUpdateBundle: (next: AdminContentBundle) => void;
}

function resolveTeacherLinks(tr: TeacherProfile): {
  websiteName: string;
  websiteUrl?: string;
  youtubeUrl?: string;
} {
  const byId = TEACHER_OFFICIAL_LINKS[tr.id];
  const lower = tr.name.toLowerCase();
  let fallback = byId;
  if (!fallback) {
    if (lower.includes('amila')) fallback = TEACHER_OFFICIAL_LINKS['t-amila-chem'];
    else if (lower.includes('anuradha')) fallback = TEACHER_OFFICIAL_LINKS['t-anuradha-phy'];
    else if (lower.includes('dinesh') || lower.includes('muthugala'))
      fallback = TEACHER_OFFICIAL_LINKS['t-dinesh-bio26'];
    else if (lower.includes('sasanka') || lower.includes('sashanka'))
      fallback = TEACHER_OFFICIAL_LINKS['t-sasanka-bio27'];
    else if (lower.includes('ruwan') || lower.includes('darshana'))
      fallback = TEACHER_OFFICIAL_LINKS['t-ruwan-maths27'];
  }
  return {
    websiteName: tr.websiteName || fallback?.websiteName || 'Official Website',
    websiteUrl: tr.websiteUrl || fallback?.websiteUrl,
    youtubeUrl: tr.youtubeUrl || fallback?.youtubeUrl,
  };
}

export default function RecordingsTab({
  bundle,
  isAdmin,
  onUpdateBundle,
}: RecordingsTabProps) {
  const portalUrl = bundle.telegramPortalUrl || DEFAULT_TELEGRAM_PORTAL_URL;
  const portalNote =
    bundle.telegramPortalNote ||
    'පහත Read-Only Telegram වෙබ් පද්ධතියට ඔබේ Passcode / OTP ඇතුළත් කර අවශ්‍ය ගුරුවරයාගේ චැනලය තෝරා වීඩියෝ සහ PDF සටහන් බලන්න.';

  const [iframeKey, setIframeKey] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [editingPortal, setEditingPortal] = useState(false);
  const [draftUrl, setDraftUrl] = useState(portalUrl);
  const [draftNote, setDraftNote] = useState(portalNote);
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherProfile | null>(null);

  const handleSavePortal = () => {
    onUpdateBundle({
      ...bundle,
      telegramPortalUrl: draftUrl.trim() || DEFAULT_TELEGRAM_PORTAL_URL,
      telegramPortalNote: draftNote.trim(),
    });
    setEditingPortal(false);
    setIframeKey((k) => k + 1);
  };

  const selectedLinks = selectedTeacher ? resolveTeacherLinks(selectedTeacher) : null;

  return (
    <div className={expanded ? 'fixed inset-0 z-50 bg-slate-950 p-2 sm:p-4 flex flex-col gap-2' : 'space-y-4'}>
      {/* Header Control Bar */}
      <div className="glass-card rounded-3xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                Class &amp; Recordings — Telegram
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 font-bold uppercase">
                  Read-Only Live
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Auto-Connected to Telegram By JaNuzz • Passcode / OTP Protected
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIframeKey((k) => k + 1)}
              className="px-3 py-1.5 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-300/60 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:border-sky-400"
              title="Reload Telegram"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reload
            </button>

            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="px-3 py-1.5 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 text-xs font-bold inline-flex items-center gap-1.5"
            >
              {expanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" /> Exit Fullscreen
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
                </>
              )}
            </button>

            <a
              href={portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open Full App
            </a>

            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setDraftUrl(portalUrl);
                  setDraftNote(portalNote);
                  setEditingPortal((v) => !v);
                }}
                className="p-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 shadow-sm"
                title="Edit Telegram Portal URL & Note (Admin)"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Admin Inline URL / Note Editor */}
        {isAdmin && editingPortal ? (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2.5 text-xs">
            <div className="font-bold text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Admin Portal Settings (Live Synced to All Students)
            </div>
            <input
              type="url"
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="Read-Only Telegram Site URL"
              className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700"
            />
            <input
              type="text"
              value={draftNote}
              onChange={(e) => setDraftNote(e.target.value)}
              placeholder="Student instruction / Passcode note"
              className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setEditingPortal(false)}
                className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 inline-flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" /> Cancel
              </button>
              <button
                type="button"
                onClick={handleSavePortal}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold inline-flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" /> Save &amp; Publish
              </button>
            </div>
          </div>
        ) : (
          !expanded && (
            <div className="space-y-2.5">
              <p className="text-xs text-slate-600 dark:text-slate-300">{portalNote}</p>
              {/* Interactive Clickable Teacher Quick Links Strip */}
              <div className="flex flex-wrap gap-1.5">
                {bundle.teachers.map((tr) => (
                  <button
                    key={tr.id}
                    type="button"
                    onClick={() => setSelectedTeacher(tr)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border cursor-pointer hover:shadow-md hover:-translate-y-0.5 ${SUBJECT_META[tr.subject].badgeBg}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${SUBJECT_META[tr.subject].dot}`} />
                    {tr.name}
                  </button>
                ))}
              </div>
            </div>
          )
        )}
      </div>

      {/* Auto-Connected Embedded Read-Only Telegram Web Client */}
      <div
        className={`glass-card rounded-3xl overflow-hidden border border-sky-500/25 shadow-xl bg-slate-950 ${
          expanded ? 'flex-1 min-h-0' : 'h-[72vh] min-h-[540px]'
        }`}
      >
        <iframe
          key={iframeKey}
          src={portalUrl}
          title="Class & Recordings — Read-Only Telegram By JaNuzz"
          className="w-full h-full border-0"
          allow="clipboard-read; clipboard-write; fullscreen; autoplay"
          allowFullScreen
        />
      </div>

      {/* Teacher Quick Redirect Modal (YouTube & Official Website) */}
      {selectedTeacher && selectedLinks && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedTeacher(null)}
        >
          <div
            className="glass-card animate-modal-pop w-full max-w-sm rounded-3xl p-6 space-y-4 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTeacher(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 pr-6">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${SUBJECT_META[selectedTeacher.subject].badgeBg}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${SUBJECT_META[selectedTeacher.subject].dot}`} />
                {SUBJECT_META[selectedTeacher.subject].en}
              </span>
              <h3 className="text-lg font-extrabold tracking-tight">{selectedTeacher.name}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose an official link to open in a new tab
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {selectedLinks.youtubeUrl && (
                <a
                  href={selectedLinks.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl bg-[#FF0000] hover:bg-[#dc0000] text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-red-500/25"
                >
                  <Play className="w-4 h-4 fill-current" />
                  See On YouTube
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}

              {selectedLinks.websiteUrl && (
                <a
                  href={selectedLinks.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-md shadow-sky-500/25"
                >
                  <Globe className="w-4 h-4" />
                  Official Website ({selectedLinks.websiteName})
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
