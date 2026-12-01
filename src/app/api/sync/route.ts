import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_ADMIN_BUNDLE } from '@/lib/defaultTeachers';
import type { AdminContentBundle } from '@/lib/types';

// In-memory cache on server instance + optional Google Sheets Apps Script persistence
let cachedBundle: AdminContentBundle = DEFAULT_ADMIN_BUNDLE;

export async function GET() {
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(`${webhook}?action=getContent`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.bundle && Array.isArray(data.bundle.teachers)) {
          cachedBundle = data.bundle as AdminContentBundle;
          return NextResponse.json({ source: 'google-sheets', bundle: cachedBundle });
        }
      }
    } catch {
      // fallback to cachedBundle
    }
  }
  return NextResponse.json({ source: 'server-cache', bundle: cachedBundle });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { bundle: AdminContentBundle };
    if (!body?.bundle || !Array.isArray(body.bundle.teachers)) {
      return NextResponse.json({ error: 'Invalid content bundle' }, { status: 400 });
    }

    cachedBundle = {
      ...body.bundle,
      version: (cachedBundle.version || 1) + 1,
      updatedAt: new Date().toISOString(),
    };

    const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    let syncedToSheets = false;

    if (webhook) {
      try {
        const res = await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'saveContent',
            bundle: cachedBundle,
          }),
        });
        syncedToSheets = res.ok;
      } catch {
        syncedToSheets = false;
      }
    }

    return NextResponse.json({
      success: true,
      syncedToSheets,
      bundle: cachedBundle,
    });
  } catch {
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 });
  }
}
