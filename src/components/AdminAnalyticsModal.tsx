'use client';

import React, { useEffect, useState } from 'react';
import { BarChart3, Users, Activity, X, RefreshCw, Shield } from 'lucide-react';
import type { AnalyticsSummary } from '@/lib/types';

interface AdminAnalyticsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AdminAnalyticsModal({ open, onClose }: AdminAnalyticsModalProps) {
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(false);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analytics', { cache: 'no-store' });
      const json = (await res.json()) as AnalyticsSummary;
      setData(json);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadAnalytics();
  }, [open]);

  if (!open) return null;

  const maxDaily = Math.max(...(data?.dailyActiveSeries.map((d) => d.count) || [1]), 1);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="glass-card w-full max-w-4xl rounded-3xl p-6 space-y-6 my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-500">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold flex items-center gap-2">
                Admin Live Analytics Portal
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-300 font-semibold">
                  Owner Only
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time student sign-ups, active learners, batch & auth channel breakdown
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAnalytics}
              className="p-2 rounded-xl border border-slate-300/60 dark:border-slate-700 hover:bg-slate-200/50 dark:hover:bg-slate-800"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl border border-slate-300/60 dark:border-slate-700 hover:bg-slate-200/50 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/25">
            <div className="flex items-center gap-2 text-xs text-sky-600 dark:text-sky-400 font-semibold">
              <Users className="w-4 h-4" /> Total Students
            </div>
            <div className="text-2xl font-bold mt-1">{data?.totalUsers ?? 0}</div>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              <Activity className="w-4 h-4" /> Active Now
            </div>
            <div className="text-2xl font-bold mt-1">{data?.activeNow ?? 0}</div>
          </div>
          <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/25">
            <div className="text-xs text-purple-600 dark:text-purple-400 font-semibold">
              2026 vs 2027 Batch
            </div>
            <div className="text-xl font-bold mt-1">
              {data?.byBatch?.['2026'] ?? 0} / {data?.byBatch?.['2027'] ?? 0}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
            <div className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
              Bio vs Maths Stream
            </div>
            <div className="text-xl font-bold mt-1">
              {data?.byStream?.bio ?? 0} / {data?.byStream?.maths ?? 0}
            </div>
          </div>
        </div>

        {/* Auth Channels & Weekly Chart */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky-500" /> Sign-Up Providers Breakdown
            </h3>
            <div className="space-y-2 text-xs">
              {Object.entries(data?.byProvider || {}).length === 0 ? (
                <p className="text-slate-500">No student sign-ins recorded yet on this instance.</p>
              ) : (
                Object.entries(data?.byProvider || {}).map(([prov, count]) => (
                  <div key={prov} className="flex items-center justify-between">
                    <span className="capitalize font-medium">{prov.replace('_', ' ')}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300 font-bold">
                      {count}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-800 space-y-3">
            <h3 className="text-sm font-bold">7-Day Active Learners Trend</h3>
            <div className="flex items-end gap-2 h-28 pt-2">
              {(data?.dailyActiveSeries || []).map((item) => (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-sky-500 to-emerald-400 transition-all"
                    style={{ height: `${Math.max(12, Math.round((item.count / maxDaily) * 100))}%` }}
                  />
                  <span className="text-[10px] text-slate-500">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Directory Table */}
        <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="p-3">Student Name</th>
                <th className="p-3">Contact</th>
                <th className="p-3">Auth Method</th>
                <th className="p-3">Batch / Stream</th>
                <th className="p-3">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800">
              {(data?.recentUsers || []).length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-4 text-center text-slate-500">
                    Connect GOOGLE_SHEETS_WEBHOOK_URL in .env.local for permanent cloud student logs.
                  </td>
                </tr>
              ) : (
                data?.recentUsers.map((u) => (
                  <tr key={u.id}>
                    <td className="p-3 font-semibold">{u.name}</td>
                    <td className="p-3">{u.contact}</td>
                    <td className="p-3 capitalize">{u.provider.replace('_', ' ')}</td>
                    <td className="p-3">
                      {u.batch} • {u.stream === 'bio' ? 'Bio' : 'Maths'}
                    </td>
                    <td className="p-3 text-slate-500">
                      {new Date(u.lastActiveAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
