# A/L Study Hub Pro — Sri Lanka Science & Maths PWA

A complete, production-ready, mobile-first **Next.js + Tailwind CSS + Firebase + Google Sheets + Python Telegram Bot & OCR** platform built specifically for Sri Lankan G.C.E. A/L Science & Combined Mathematics students (2026 & 2027 batches).

## Default Admin Portal Credentials
- Look at the **very bottom** of the Sign Up / Login screen for the subtle **`Admin Portal`** button.
- **Default Username:** `admin_sl_al`
- **Default Password:** `ALHub@2026!`
- *(Change these anytime in `.env.local` or Vercel Environment Variables via `ADMIN_USERNAME` and `ADMIN_PASSWORD`.)*

When logged in as Admin:
- **Pencil Edit Icons (`✏️`)** appear across the announcement banner, teacher presets, 2026/2027 recordings, and notes.
- You can **reorder/shuffle** teachers (`↑`/`↓`), **add new teacher presets**, edit/delete lessons, and every change syncs live to all students via Firebase Firestore and/or Google Sheets (`google-sheets-backend/Code.gs`).
- Click **Admin Analytics** in the top bar or sidebar to open the Owner-Only Student Analytics Dashboard.

## Pre-Configured Teachers
- **2026 A/L:** Dr. Amila Dasanayake (Chemistry), Anuradha Perera (Physics), Dr. Dinesh Muthugala (Biology — Revision & Theory)
- **2027 A/L:** Sasanka Dhanujaya (Biology), Dr. Amila Dasanayake (Chemistry), Anuradha Perera (Physics), Ruwan Darshana (Combined Maths Recordings)

## Quick Start (Web App)
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Quick Start (Python Telegram Automation Bot + OCR)
```bash
cd telegram-bot
pip install -r requirements.txt
pytest tests/test_integration.py
python bot.py
```

## PWABuilder Fullscreen & Safe Packaging
See `pwabuilder/PWABUILDER_DEPLOY_GUIDE.md` for step-by-step Sinhala & English instructions on removing the Chrome URL bar (`public/.well-known/assetlinks.json`) and eliminating Windows SmartScreen / Android Play Protect warnings.
