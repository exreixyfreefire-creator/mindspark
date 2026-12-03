import type { SoundId } from './sounds';

export type Language = 'si' | 'en' | 'ta';
export type ThemeMode = 'light' | 'dark' | 'system';
export type AnimationLevel = 'full' | 'reduced' | 'off';
export type FontChoice = 'jakarta' | 'inter' | 'poppins' | 'outfit' | 'monoStudy';
export type SubjectId = 'maths' | 'bio' | 'physics' | 'chemistry' | 'general';
export type BatchYear = '2026' | '2027' | '2028' | '2029';
export type StudentBatchYear = '2027' | '2028' | '2029';
export type AuthProvider = 'google' | 'admin';

export const BATCH_EXAM_DATES: Record<BatchYear, string> = {
  '2026': '2026-08-03',
  '2027': '2027-08-02',
  '2028': '2028-08-07',
  '2029': '2029-08-06',
};

export interface UserSession {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  photoURL?: string;
  provider: AuthProvider;
  role: 'student' | 'admin';
  stream: 'bio' | 'maths';
  batch: BatchYear;
  createdAt: string;
  lastActiveAt: string;
}

export interface FormulaEntry {
  id: string;
  subject: SubjectId;
  category: string;
  title: string;
  formula: string;
  notesSi: string;
  notesEn: string;
}

export interface GovResourceLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category: 'NIE Resource Book' | 'Past Papers' | 'Marking Scheme' | 'e-Thaksalawa' | 'Custom';
  subject: 'all' | SubjectId;
}

export interface CustomGameQuestion {
  id: string;
  game: 'formula_sprint' | 'organic_match' | 'true_false';
  subject: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  translations?: {
    si?: { question: string; options: string[]; explanation: string };
    en?: { question: string; options: string[]; explanation: string };
    ta?: { question: string; options: string[]; explanation: string };
  };
}

export interface TabPresetItem {
  id: string;
  tab: 'dashboard' | 'schedule' | 'studylog';
  title: string;
  subtitle: string;
  subject?: SubjectId;
  durationMinutes?: number;
}

export interface TeacherProfile {
  id: string;
  name: string;
  subject: SubjectId;
  batches: BatchYear[];
  track: string;
  order: number;
  accentColor: string;
  bio: string;
  websiteName?: string;
  websiteUrl?: string;
  youtubeUrl?: string;
}

export interface ScheduleTask {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  subject: SubjectId;
  unit: string;
  reminderEnabled: boolean;
  completed: boolean;
  notified5Min?: boolean;
  notifiedExact?: boolean;
}

export interface StudyLogEntry {
  id: string;
  date: string;
  subject: SubjectId;
  minutes: number;
  topic: string;
  source: 'manual' | 'pomodoro' | 'schedule';
  timestamp: string;
}

export interface PastPaperScore {
  id: string;
  year: number;
  subject: SubjectId;
  paper1: number;
  paper2: number;
  total: number;
  dateLogged: string;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  font: FontChoice;
  glassIntensity: number;
  animationLevel: AnimationLevel;
  examDate: string;
  dailyTargetMinutes: number;
  geminiApiKey: string;
  geminiModel: 'gemini-3.8-flash' | 'gemini-3.5-flash-lite' | 'gemini-2.5-pro';
  soundChimeEnabled: boolean;
  reminderSound: SoundId;
  reminderVolume: number; // 0.2 to 1.0
  stream: 'bio' | 'maths';
  batch: BatchYear;
}

export interface AdminContentBundle {
  version: number;
  updatedAt: string;
  announcement: string;
  telegramPortalUrl?: string;
  telegramPortalNote?: string;
  teachers: TeacherProfile[];
  customFormulas?: FormulaEntry[];
  govResources?: GovResourceLink[];
  customGameQuestions?: CustomGameQuestion[];
  tabPresets?: TabPresetItem[];
}

export interface AnalyticsSummary {
  totalUsers: number;
  activeNow: number;
  byProvider: Record<string, number>;
  byBatch: Record<string, number>;
  byStream: Record<'bio' | 'maths', number>;
  recentUsers: Array<{
    id: string;
    name: string;
    contact: string;
    phone?: string;
    provider: string;
    batch: BatchYear;
    stream: string;
    lastActiveAt: string;
  }>;
  dailyActiveSeries: Array<{ day: string; count: number }>;
}
