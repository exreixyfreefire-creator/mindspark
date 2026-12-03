import type { Metadata, Viewport } from 'next';
import {
  Plus_Jakarta_Sans,
  Inter,
  Poppins,
  Outfit,
  JetBrains_Mono,
  Noto_Sans_Sinhala,
  Abhaya_Libre,
  Noto_Serif_Sinhala,
} from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });
const sinhalaSans = Noto_Sans_Sinhala({ subsets: ['sinhala'], weight: ['400', '500', '600', '700'], variable: '--font-sinhala-sans', display: 'swap' });
const abhaya = Abhaya_Libre({ subsets: ['sinhala'], weight: ['400', '600', '700'], variable: '--font-abhaya', display: 'swap' });
const sinhalaSerif = Noto_Serif_Sinhala({ subsets: ['sinhala'], weight: ['400', '600', '700'], variable: '--font-sinhala-serif', display: 'swap' });

export const metadata: Metadata = {
  title: 'Mind Spark — Sri Lanka A/L Science & Maths',
  description:
    'Mind Spark: Offline-First Sri Lankan G.C.E. A/L Science & Maths PWA with Class Recordings, Formula Vault, Schedule, Pomodoro, Study Games & Gemini AI.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Mind Spark',
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'full-screen': 'yes',
    'browsermode': 'application',
  },
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${poppins.variable} ${outfit.variable} ${jetbrains.variable} ${sinhalaSans.variable} ${abhaya.variable} ${sinhalaSerif.variable}`}
    >
      <body className="antialiased selection:bg-sky-500/30">{children}</body>
    </html>
  );
}
