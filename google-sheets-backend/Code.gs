/**
 * Google Sheets Backend for Mind Spark (EXJR-style Chunked JSON + Permanent Student Analytics)
 * Deploy as Web App: Execute as "Me", Who has access: "Anyone".
 * Paste the Web App URL into GOOGLE_SHEETS_WEBHOOK_URL in Vercel / .env.local.
 */

const CONTENT_SHEET = 'AppContent';
const USERS_SHEET = 'StudentAnalytics';
const CHUNK_SIZE = 45000;

function getOrCreateSheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (name === USERS_SHEET) {
      sheet.appendRow(['id', 'name', 'contact', 'provider', 'batch', 'stream', 'lastActiveAt', 'phone']);
    }
  }
  return sheet;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || 'getContent';

  if (action === 'getContent') {
    const sheet = getOrCreateSheet(CONTENT_SHEET);
    const values = sheet.getRange(1, 1, Math.max(1, sheet.getLastRow()), 1).getValues();
    const raw = values.map(function (r) { return r[0]; }).join('');
    if (!raw) {
      return ContentService.createTextOutput(JSON.stringify({ bundle: null }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(JSON.stringify({ bundle: JSON.parse(raw) }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  if (action === 'getAnalytics') {
    const sheet = getOrCreateSheet(USERS_SHEET);
    const rows = sheet.getDataRange().getValues();
    const users = [];
    for (let i = 1; i < rows.length; i++) {
      if (!rows[i][0]) continue;
      users.push({
        id: rows[i][0],
        name: rows[i][1],
        contact: rows[i][2],
        provider: rows[i][3],
        batch: String(rows[i][4] || '2027'),
        stream: rows[i][5] || 'bio',
        lastActiveAt: rows[i][6] || new Date().toISOString(),
        phone: rows[i][7] ? String(rows[i][7]) : '',
      });
    }
    return ContentService.createTextOutput(JSON.stringify({ users: users }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents || '{}');

  if (body.action === 'saveContent' && body.bundle) {
    const sheet = getOrCreateSheet(CONTENT_SHEET);
    sheet.clear();
    const str = JSON.stringify(body.bundle);
    const rows = [];
    for (let i = 0; i < str.length; i += CHUNK_SIZE) {
      rows.push([str.slice(i, i + CHUNK_SIZE)]);
    }
    sheet.getRange(1, 1, rows.length, 1).setValues(rows);
    return ContentService.createTextOutput(JSON.stringify({ saved: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  if (body.action === 'logUser' && body.user) {
    const u = body.user;
    const sheet = getOrCreateSheet(USERS_SHEET);
    const rows = sheet.getDataRange().getValues();
    const incomingEmail = String(u.contact || '').trim().toLowerCase();

    for (let i = 1; i < rows.length; i++) {
      const rowEmail = String(rows[i][2] || '').trim().toLowerCase();
      const sameEmail = incomingEmail && incomingEmail !== '-' && rowEmail === incomingEmail;
      if (rows[i][0] === u.id || sameEmail) {
        sheet.getRange(i + 1, 7).setValue(u.lastActiveAt || new Date().toISOString());
        if (u.phone && !rows[i][7]) {
          sheet.getRange(i + 1, 8).setValue(String(u.phone));
        }
        return ContentService.createTextOutput(JSON.stringify({ updated: true }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    sheet.appendRow([
      u.id,
      u.name || 'Student',
      u.contact || '-',
      u.provider || 'google',
      u.batch || '2027',
      u.stream || 'bio',
      u.lastActiveAt || new Date().toISOString(),
      u.phone ? String(u.phone) : '',
    ]);
    return ContentService.createTextOutput(JSON.stringify({ created: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
