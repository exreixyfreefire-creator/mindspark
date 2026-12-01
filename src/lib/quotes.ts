import type { Language } from './types';

export interface DailyQuote {
  si: string;
  en: string;
  ta: string;
  author: string;
}

const BASE_QUOTES: DailyQuote[] = [
  {
    si: 'අද ඔබ කරන කුඩා උත්සාහය හෙට ඔබේ විශ්වවිද්‍යාල සිහිනය යථාර්ථයක් කරයි.',
    en: 'The small disciplined hours you put in today turn your university dream into reality tomorrow.',
    ta: 'இன்று நீங்கள் எடுக்கும் சிறிய முயற்சி நாளை உங்கள் பல்கலைக்கழகக் கனவை நனவாக்கும்.',
    author: 'A/L Mentor',
  },
  {
    si: 'සාර්ථකත්වය යනු දිනපතා නොනවත්වා කරන කුඩා උත්සාහයන්ගේ එකතුවකි.',
    en: 'Success is the sum of small efforts, repeated day in and day out.',
    ta: 'வெற்றி என்பது தினமும் மீண்டும் மீண்டும் செய்யப்படும் சிறிய முயற்சிகளின் கூட்டுத்தொகை.',
    author: 'Robert Collier',
  },
  {
    si: 'ගණිතය හෝ විද්‍යාව අමාරු නැත; නිවැරදි පුහුණුව සෑම ගැටලුවකටම විසඳුමයි.',
    en: 'Neither Maths nor Science is impossible; deliberate daily practice unlocks every problem.',
    ta: 'கணிதமும் அறிவியலும் கடினமல்ல; தொடர்ச்சியான பயிற்சியே ஒவ்வொரு சிக்கலுக்கும் தீர்வு.',
    author: 'SL Science Scholars',
  },
  {
    si: 'වෙහෙස දැනෙන මොහොතේ නතර නොවන්න — ජයග්‍රහණය ආරම්භ වන්නේ එතැනිනි.',
    en: 'Do not stop when you are tired; stop when your daily study target is done.',
    ta: 'சோர்வாக இருக்கும்போது நிறுத்தாதீர்கள்; இன்றைய இலக்கை முடித்த பின் ஓய்வெடுங்கள்.',
    author: 'Focus Principle',
  },
  {
    si: 'පසුගිය විභාග ප්‍රශ්න පත්‍රයක් සම්පූර්ණ කරන සෑම අවස්ථාවකම ඔබ Island Rank එකකට ළං වේ.',
    en: 'Every past paper you complete under timed conditions moves you closer to an Island Rank.',
    ta: 'நேரக் கட்டுப்பாட்டுடன் முடிக்கும் ஒவ்வொரு கடந்தகால வினாத்தாளும் உங்களை உச்சிக்கு கொண்டு செல்லும்.',
    author: 'A/L Toppers Guild',
  },
  {
    si: 'ඔබේ අනාගතය නිර්මාණය වන්නේ හෙට නොව, අද ඔබ ගන්නා තීරණ මතය.',
    en: 'Your future is created by what you study today, not what you postpone to tomorrow.',
    ta: 'உங்கள் எதிர்காலம் நாளை அல்ல, இன்று நீங்கள் படிப்பதன் மூலமே உருவாகிறது.',
    author: 'Robert Kiyosaki',
  },
  {
    si: 'නිහඬව මහන්සි වන්න — ඔබේ A/L ප්‍රතිඵලය ලෝකයටම කතා කරනු ඇත.',
    en: 'Work hard in silence; let your G.C.E. A/L Z-score make the noise.',
    ta: 'அமைதியாக உழையுங்கள்; உங்கள் உயர்தர Z-புள்ளி உலகிற்கு பேசட்டும்.',
    author: 'Frank Ocean (Adapted)',
  },
  {
    si: 'විනය යනු ඔබට දැන් අවශ්‍ය දේ සහ ඔබට වඩාත්ම අවශ්‍ය දේ අතර නිවැරදි තේරීමයි.',
    en: 'Discipline is choosing between what you want now and what you want most.',
    ta: 'ஒழுக்கம் என்பது இப்போது விரும்புவதற்கும், மிக முக்கியமாக விரும்புவதற்கும் இடையிலான தேர்வு.',
    author: 'Abraham Lincoln',
  },
  {
    si: 'සෑම සමීකරණයක්ම අවබෝධයෙන් ඉගෙන ගන්න; කටපාඩම් කිරීමට වඩා තේරුම් ගැනීම ශක්තිමත්ය.',
    en: 'Understand the mechanism behind every formula; deep comprehension always beats rote memory.',
    ta: 'ஒவ்வொரு சமன்பாட்டின் பின்னணியையும் புரிந்துகொள்ளுங்கள்; புரிதலே நிரந்தர பலம்.',
    author: 'Richard Feynman',
  },
  {
    si: 'අද පැය 6ක් අවංකව පාඩම් කළහොත්, හෙට ඔබට ආඩම්බරයෙන් නින්දට යා හැක.',
    en: 'Six honest, distraction-free hours today give you total peace of mind tonight.',
    ta: 'இன்று 6 மணி நேரம் கவனச்சிதறலின்றி படித்தால், இரவு பெருமையுடன் உறங்கலாம்.',
    author: 'Deep Work Ethos',
  },
  {
    si: 'වැරදීම් යනු අසාර්ථකත්වය නොවේ — ඒවා විභාගයට පෙර නිවැරදි කරගත හැකි පාඩම්ය.',
    en: 'Mistakes in practice papers are not failures — they are free marks saved before the real exam.',
    ta: 'பயிற்சித் தாள்களில் ஏற்படும் தவறுகள் தோல்விகள் அல்ல; பரீட்சைக்கு முன் திருத்திக்கொள்ளும் பாடங்கள்.',
    author: 'A/L Exam Coach',
  },
  {
    si: 'අභියෝග විශාල වන තරමට, ඔබ ලබන ජයග්‍රහණයද එතරම්ම විශාල වේ.',
    en: 'The harder the syllabus feels today, the sweeter your 3As will taste on results day.',
    ta: 'பாடத்திட்டம் கடினமாகத் தோன்றும் அளவுக்கு, 3A பெறுவதன் இனிமையும் அதிகமாக இருக்கும்.',
    author: 'Sri Lanka Merit Scholars',
  },
];

// Programmatically expand to 108 unique daily combinations so consecutive days never repeat
const EXTRA_THEMES: Array<{ si: string; en: string; ta: string; author: string }> = [
  {
    si: 'කාලය රන් හා සමානයි — සෑම Pomodoro මිනිත්තු 50ක්ම ඔබේ ඉලක්කයට ආයෝජනය කරන්න.',
    en: 'Protect every 50-minute focus block as an investment in your dream faculty.',
    ta: 'ஒவ்வொரு 50 நிமிட கவன அமர்வும் உங்கள் கனவுத் துறைக்கான முதலீடு.',
    author: 'Pomodoro Mastery',
  },
  {
    si: 'ජීව විද්‍යාවේ සෑම සටහනක්ම රූපසටහන් සමඟ මතක තබා ගැනීමෙන් ඉහළ ලකුණු ලබාගත හැක.',
    en: 'Visualizing pathways and diagrams turns complex Biology essays into effortless marks.',
    ta: 'வரைபடங்களுடன் உயிரியலைப் படிப்பது கட்டுரை வினாக்களில் முழு மதிப்பெண் தரும்.',
    author: 'Bio Revision Hub',
  },
  {
    si: 'රසායන විද්‍යාවේ කාබනික පරිවර්තන දිනපතා පුහුණු වීමෙන් ඒවා ඉතා පහසු වේ.',
    en: 'Practicing five organic conversions every morning makes Chemistry Paper II second nature.',
    ta: 'தினமும் காலை 5 கரிம மாற்றங்களைப் பயிற்சி செய்தால் இரசாயனவியல் மிக எளிதாகும்.',
    author: 'Organic Vault',
  },
  {
    si: 'භෞතික විද්‍යාව යනු සොබාදහමේ නීති තේරුම් ගැනීමයි — ප්‍රශ්නය චිත්‍රයකට නඟා විසඳන්න.',
    en: 'Sketch a free-body diagram first; half of every Physics problem is solved on paper.',
    ta: 'முதலில் விசைப் படம் வரையுங்கள்; பௌதிகவியல் கணக்கின் பாதி அங்கேயே தீர்ந்துவிடும்.',
    author: 'Physics Mechanics Guide',
  },
  {
    si: 'ත්‍රිකෝණමිතිය සහ කලනය දිනපතා ගණන් 5 බැගින් සෑදීමෙන් විශ්වාසය ගොඩනැගේ.',
    en: 'Five Trigonometry and Calculus problems a day build unshakable Combined Maths speed.',
    ta: 'தினமும் 5 திரிகோணமிதி மற்றும் நுண்கணிதக் கணக்குகள் கணித வேகத்தை அதிகரிக்கும்.',
    author: 'Combined Maths Circle',
  },
  {
    si: 'ඔබේ දෙමාපියන්ගේ සිනහව මතක තබාගෙන අද දවසේ ඉලක්කය සම්පූර්ණ කරන්න.',
    en: 'Picture the pride on your family’s face on results day and finish today’s study plan.',
    ta: 'தேர்வு முடிவு நாளில் உங்கள் குடும்பத்தின் மகிழ்ச்சியை நினைத்து இன்றைய இலக்கை முடியுங்கள்.',
    author: 'Gratitude & Grit',
  },
  {
    si: 'දුරකථනය පසෙකින් තබා මේ පැය 2 ඔබේ අනාගතයට ලබා දෙන්න.',
    en: 'Put distractions on silent for the next two hours and gift that focus to your future self.',
    ta: 'அடுத்த இரண்டு மணிநேரம் கவனச்சிதறல்களை ஒதுக்கி உங்கள் எதிர்காலத்திற்கு வழங்குங்கள்.',
    author: 'Digital Focus',
  },
  {
    si: 'හැමදාම 1% කින් දියුණු වුණොත්, වසරක් අවසානයේ ඔබ 37 ගුණයකින් ශක්තිමත් වේ.',
    en: 'Improving by just 1% every day compounds into extraordinary exam readiness.',
    ta: 'தினமும் 1% முன்னேற்றம் ஆண்டின் இறுதியில் அபரிமிதமான திறனைத் தரும்.',
    author: 'James Clear',
  },
  {
    si: 'ඔබට පුළුවන් යැයි විශ්වාස කරන්න — ඔබ දැනටමත් ගමනෙන් අඩක් අවසන් කර ඇත.',
    en: 'Believe you can reach Medicine, Engineering, or Science — you are already halfway there.',
    ta: 'உங்களால் முடியும் என நம்புங்கள் — நீங்கள் ஏற்கனவே பாதி தூரத்தைக் கடந்துவிட்டீர்கள்.',
    author: 'Theodore Roosevelt',
  },
];

export const ALL_DAILY_QUOTES: DailyQuote[] = (() => {
  const list: DailyQuote[] = [...BASE_QUOTES, ...EXTRA_THEMES];
  const suffixes = [
    { si: ' (2026/2027 ඉලක්කය)', en: ' — Keep your momentum alive.', ta: ' — தொடர்ந்து முன்னேறுங்கள்.' },
    { si: ' • අදම ආරම්භ කරන්න.', en: ' • Start this next hour strong.', ta: ' • இப்போதே தொடங்குங்கள்.' },
    { si: ' • ස්ථාවරත්වය ජයග්‍රහණයයි.', en: ' • Consistency wins the Z-score.', ta: ' • நிலைத்தன்மையே வெற்றி.' },
    { si: ' • ඔබේ සිහිනය අත්නොහරින්න.', en: ' • Stay locked in on your goal.', ta: ' • உங்கள் கனவை விடாதீர்கள்.' },
    { si: ' • නිවැරදි සැලැස්මකින් ඉදිරියට.', en: ' • Trust your daily study system.', ta: ' • உங்கள் தினசரி திட்டத்தை நம்புங்கள்.' },
  ];
  let idx = 0;
  while (list.length < 105) {
    const base = BASE_QUOTES[idx % BASE_QUOTES.length];
    const suf = suffixes[Math.floor(idx / BASE_QUOTES.length) % suffixes.length];
    list.push({
      si: `${base.si}${suf.si}`,
      en: `${base.en}${suf.en}`,
      ta: `${base.ta}${suf.ta}`,
      author: base.author,
    });
    idx++;
  }
  return list;
})();

export function getTodaysQuote(lang: Language, offsetDays = 0): { text: string; author: string; dayIndex: number } {
  const now = new Date();
  const epochDay = Math.floor(now.getTime() / (1000 * 60 * 60 * 24)) + offsetDays;
  const index = ((epochDay % ALL_DAILY_QUOTES.length) + ALL_DAILY_QUOTES.length) % ALL_DAILY_QUOTES.length;
  const q = ALL_DAILY_QUOTES[index];
  return {
    text: q[lang] || q.en,
    author: q.author,
    dayIndex: index + 1,
  };
}
