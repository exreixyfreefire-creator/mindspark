import type { AdminContentBundle } from './types';
import { DEFAULT_GOV_RESOURCES } from './syllabusData';

export const DEFAULT_TELEGRAM_PORTAL_URL =
  'https://telegrambyjanuzz-production.up.railway.app/';

export const TEACHER_OFFICIAL_LINKS: Record<
  string,
  { websiteName: string; websiteUrl: string; youtubeUrl: string }
> = {
  't-amila-chem': {
    websiteName: 'ECHEM.LK',
    websiteUrl: 'https://student.echem.lk/student',
    youtubeUrl: 'https://youtube.com/@amiladasanayake?si=O-YIZR5-4TVBhw2f',
  },
  't-anuradha-phy': {
    websiteName: 'AP.LK',
    websiteUrl: 'https://ap.lk/',
    youtubeUrl: 'https://youtube.com/@anuradhaperera?si=qqjBFmghyIc98DqU',
  },
  't-dinesh-bio26': {
    websiteName: 'DM EDUCATION',
    websiteUrl: 'https://www.dmeducation.lk/',
    youtubeUrl: 'https://youtube.com/@dineshmuthugalaofficial?si=CpyCvqAfcvDJlFY1',
  },
  't-sasanka-bio27': {
    websiteName: 'DOPAMINE LITE',
    websiteUrl: 'https://web.sddopamine-lite.com/auth/login',
    youtubeUrl: 'https://youtube.com/@sashankadhanujaya2630?si=IRVdc10L4r1B6_Nw',
  },
  't-ruwan-maths27': {
    websiteName: 'COMBINED MATHS.LK',
    websiteUrl: 'https://combinedmaths.lk/',
    youtubeUrl: 'https://youtube.com/@combinedmathsruwandarshana?si=rwrLPcAlwRMObRk',
  },
};

export const DEFAULT_ADMIN_BUNDLE: AdminContentBundle = {
  version: 5,
  updatedAt: '2026-12-03T00:00:00.000Z',
  announcement:
    'Class & Recordings Telegram ටැබ් එකෙන් ඔබේ Passcode / OTP ලබා දී සියලුම 2026 & 2027 පාඩම් Recordings සහ PDF සටහන් සෘජුවම බලන්න!',
  telegramPortalUrl: DEFAULT_TELEGRAM_PORTAL_URL,
  telegramPortalNote:
    'පහත Read-Only Telegram වෙබ් පද්ධතියට ඔබේ Passcode / OTP ඇතුළත් කර අවශ්‍ය ගුරුවරයාගේ චැනලය තෝරා වීඩියෝ සහ PDF සටහන් බලන්න.',
  teachers: [
    {
      id: 't-amila-chem',
      name: 'Dr. Amila Dasanayake',
      subject: 'chemistry',
      batches: ['2026', '2027'],
      track: 'Chemistry — AM / AD Channels',
      order: 1,
      accentColor: '#f59e0b',
      bio: '2026 & 2027 A/L Chemistry Theory, Revision & Paper Classes',
      websiteName: 'ECHEM.LK',
      websiteUrl: 'https://student.echem.lk/student',
      youtubeUrl: 'https://youtube.com/@amiladasanayake?si=O-YIZR5-4TVBhw2f',
    },
    {
      id: 't-anuradha-phy',
      name: 'Anuradha Perera',
      subject: 'physics',
      batches: ['2026', '2027'],
      track: 'Physics — AP Channels',
      order: 2,
      accentColor: '#a855f7',
      bio: '2026 & 2027 A/L Physics Theory, Revision & Rapid',
      websiteName: 'AP.LK',
      websiteUrl: 'https://ap.lk/',
      youtubeUrl: 'https://youtube.com/@anuradhaperera?si=qqjBFmghyIc98DqU',
    },
    {
      id: 't-dinesh-bio26',
      name: 'Dr. Dinesh Muthugala',
      subject: 'bio',
      batches: ['2026'],
      track: '2026 Biology — DM Channels',
      order: 3,
      accentColor: '#10b981',
      bio: '2026 A/L Biology Revision & Theory',
      websiteName: 'DM EDUCATION',
      websiteUrl: 'https://www.dmeducation.lk/',
      youtubeUrl: 'https://youtube.com/@dineshmuthugalaofficial?si=CpyCvqAfcvDJlFY1',
    },
    {
      id: 't-sasanka-bio27',
      name: 'Sashanka Dhanujaya',
      subject: 'bio',
      batches: ['2027'],
      track: '2027 Biology — SD Channels',
      order: 4,
      accentColor: '#10b981',
      bio: '2027 A/L Biology Theory & Revision',
      websiteName: 'DOPAMINE LITE',
      websiteUrl: 'https://web.sddopamine-lite.com/auth/login',
      youtubeUrl: 'https://youtube.com/@sashankadhanujaya2630?si=IRVdc10L4r1B6_Nw',
    },
    {
      id: 't-ruwan-maths27',
      name: 'Ruwan Darshana',
      subject: 'maths',
      batches: ['2027'],
      track: '2027 Combined Maths',
      order: 5,
      accentColor: '#0ea5e9',
      bio: '2027 A/L Combined Mathematics Recordings',
      websiteName: 'COMBINED MATHS.LK',
      websiteUrl: 'https://combinedmaths.lk/',
      youtubeUrl: 'https://youtube.com/@combinedmathsruwandarshana?si=rwrLPcAlwRMObRk',
    },
  ],
  govResources: DEFAULT_GOV_RESOURCES,
  customFormulas: [],
  customGameQuestions: [],
  tabPresets: [],
};
