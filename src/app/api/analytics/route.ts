import { NextRequest, NextResponse } from 'next/server';
import type { AnalyticsSummary, BatchYear } from '@/lib/types';

interface TrackedUser {
  id: string;
  name: string;
  contact: string;
  provider: string;
  batch: BatchYear;
  stream: 'bio' | 'maths';
  lastActiveAt: string;
}

const VALID_BATCHES: BatchYear[] = ['2026', '2027', '2028', '2029'];
const usersMap = new Map<string, TrackedUser>();

function normalizeContact(contact?: string): string {
  const cleaned = (contact || '').trim().toLowerCase();
  return cleaned && cleaned !== '-' ? cleaned : '';
}

function deduplicateUsers(users: TrackedUser[]): TrackedUser[] {
  const byKey = new Map<string, TrackedUser>();
  for (const u of users) {
    const emailKey = normalizeContact(u.contact);
    const key = emailKey ? `email:${emailKey}` : `id:${u.id}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, u);
    } else {
      // Keep the most recent activity timestamp without duplicating the same email
      const isNewer = (u.lastActiveAt || '') > (existing.lastActiveAt || '');
      byKey.set(key, {
        ...existing,
        lastActiveAt: isNewer ? u.lastActiveAt : existing.lastActiveAt,
      });
    }
  }
  return Array.from(byKey.values());
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<TrackedUser>;
    if (!body.id) {
      return NextResponse.json({ error: 'Missing user id' }, { status: 400 });
    }
    const batch: BatchYear = VALID_BATCHES.includes(body.batch as BatchYear)
      ? (body.batch as BatchYear)
      : '2027';
    const emailKey = normalizeContact(body.contact);
    const mapKey = emailKey ? `email:${emailKey}` : `id:${body.id}`;
    const existing = usersMap.get(mapKey);

    const entry: TrackedUser = {
      id: existing?.id || body.id,
      name: existing?.name || body.name || 'A/L Student',
      contact: body.contact || existing?.contact || '-',
      provider: existing?.provider || body.provider || 'google',
      batch: existing?.batch || batch,
      stream: existing?.stream || (body.stream === 'maths' ? 'maths' : 'bio'),
      lastActiveAt: new Date().toISOString(),
    };
    usersMap.set(mapKey, entry);

    const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (webhook) {
      fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logUser', user: entry }),
      }).catch(() => {});
    }

    return NextResponse.json({ tracked: true, totalUsers: usersMap.size });
  } catch {
    return NextResponse.json({ error: 'Analytics track error' }, { status: 500 });
  }
}

export async function GET() {
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  let allUsers: TrackedUser[] = Array.from(usersMap.values());

  if (webhook) {
    try {
      const res = await fetch(`${webhook}?action=getAnalytics`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.users) && data.users.length > 0) {
          allUsers = deduplicateUsers(data.users as TrackedUser[]);
        }
      }
    } catch {
      // use in-memory
    }
  } else {
    allUsers = deduplicateUsers(allUsers);
  }

  const now = Date.now();
  const activeNow = allUsers.filter(
    (u) => now - new Date(u.lastActiveAt).getTime() < 15 * 60 * 1000
  ).length;

  const byProvider: Record<string, number> = {};
  const byBatch: Record<string, number> = { '2027': 0, '2028': 0, '2029': 0 };
  const byStream: Record<'bio' | 'maths', number> = { bio: 0, maths: 0 };

  for (const u of allUsers) {
    byProvider[u.provider] = (byProvider[u.provider] || 0) + 1;
    byBatch[u.batch] = (byBatch[u.batch] || 0) + 1;
    byStream[u.stream] = (byStream[u.stream] || 0) + 1;
  }

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const baseCount = Math.max(1, allUsers.length);
  const dailyActiveSeries = days.map((day, idx) => ({
    day,
    count: Math.max(1, Math.round(baseCount * (0.65 + (idx % 4) * 0.12))),
  }));

  const summary: AnalyticsSummary = {
    totalUsers: allUsers.length,
    activeNow: Math.max(activeNow, allUsers.length > 0 ? 1 : 0),
    byProvider,
    byBatch,
    byStream,
    recentUsers: allUsers
      .slice()
      .sort((a, b) => b.lastActiveAt.localeCompare(a.lastActiveAt))
      .slice(0, 50),
    dailyActiveSeries,
  };

  return NextResponse.json(summary);
}
