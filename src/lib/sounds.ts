/**
 * 10 Distinct, Loud, Offline-Ready Web Audio API Alarm & Chime Sounds
 * Works on iOS 12+, Android 6+, and Windows Desktop with zero external MP3 dependencies.
 */

export type SoundId =
  | 'classic_bell'
  | 'digital_alarm'
  | 'crystal_chime'
  | 'school_bell'
  | 'zen_gong'
  | 'urgent_pulse'
  | 'piano_arpeggio'
  | 'retro_arcade'
  | 'sonar_ping'
  | 'victory_fanfare';

export const REMINDER_SOUNDS: Array<{ id: SoundId; labelEn: string; labelSi: string }> = [
  { id: 'classic_bell', labelEn: '1. Classic Study Bell', labelSi: '1. සම්භාව්‍ය සීනුව' },
  { id: 'digital_alarm', labelEn: '2. Loud Digital Alarm', labelSi: '2. ඩිජිටල් අලාම් නාදය' },
  { id: 'school_bell', labelEn: '3. School Ring Bell', labelSi: '3. පාසල් සීනුව' },
  { id: 'urgent_pulse', labelEn: '4. Urgent Dual Beep', labelSi: '4. හදිසි සංඥා නාදය' },
  { id: 'crystal_chime', labelEn: '5. Crystal Chime', labelSi: '5. ස්ඵටික නාදය' },
  { id: 'zen_gong', labelEn: '6. Deep Zen Gong', labelSi: '6. ගැඹුරු සන්සුන් නාදය' },
  { id: 'piano_arpeggio', labelEn: '7. Piano Arpeggio', labelSi: '7. පියානෝ නාදය' },
  { id: 'retro_arcade', labelEn: '8. Retro Power-Up', labelSi: '8. රෙට්රෝ නාදය' },
  { id: 'sonar_ping', labelEn: '9. Crisp Sonar Ping', labelSi: '9. සෝනාර් නාදය' },
  { id: 'victory_fanfare', labelEn: '10. Victory Fanfare', labelSi: '10. ජයග්‍රාහී නාදය' },
];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    return AudioCtx ? new AudioCtx() : null;
  } catch {
    return null;
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  volume: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
  gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
  gain.gain.linearRampToValueAtTime(Math.min(1, volume), ctx.currentTime + startOffset + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.03);
}

export function playReminderSound(soundId: SoundId = 'classic_bell', volumeLevel = 0.85): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const vol = Math.max(0.15, Math.min(1.0, volumeLevel));

  switch (soundId) {
    case 'classic_bell':
      playTone(ctx, 880, 0, 0.7, 'sine', vol);
      playTone(ctx, 1760, 0, 0.45, 'triangle', vol * 0.45);
      playTone(ctx, 880, 0.45, 0.85, 'sine', vol);
      break;

    case 'digital_alarm':
      for (let i = 0; i < 4; i++) {
        playTone(ctx, 1200, i * 0.22, 0.14, 'square', vol * 0.65);
      }
      break;

    case 'school_bell':
      for (let i = 0; i < 8; i++) {
        playTone(ctx, i % 2 === 0 ? 1050 : 1320, i * 0.09, 0.08, 'sawtooth', vol * 0.55);
      }
      break;

    case 'urgent_pulse':
      playTone(ctx, 980, 0, 0.22, 'sawtooth', vol * 0.7);
      playTone(ctx, 1380, 0.24, 0.22, 'sawtooth', vol * 0.7);
      playTone(ctx, 980, 0.52, 0.22, 'sawtooth', vol * 0.7);
      playTone(ctx, 1380, 0.76, 0.3, 'sawtooth', vol * 0.7);
      break;

    case 'crystal_chime':
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
        playTone(ctx, f, idx * 0.13, 0.55, 'sine', vol * 0.85)
      );
      break;

    case 'zen_gong':
      playTone(ctx, 220, 0, 1.4, 'sine', vol);
      playTone(ctx, 330, 0.02, 1.1, 'triangle', vol * 0.5);
      playTone(ctx, 440, 0.04, 0.9, 'sine', vol * 0.35);
      break;

    case 'piano_arpeggio':
      [440, 554.37, 659.25, 880, 659.25, 880].forEach((f, idx) =>
        playTone(ctx, f, idx * 0.11, 0.35, 'triangle', vol * 0.8)
      );
      break;

    case 'retro_arcade':
      [440, 587.33, 739.99, 880, 1174.66].forEach((f, idx) =>
        playTone(ctx, f, idx * 0.08, 0.12, 'square', vol * 0.5)
      );
      break;

    case 'sonar_ping':
      playTone(ctx, 1480, 0, 0.5, 'sine', vol * 0.9);
      playTone(ctx, 1480, 0.55, 0.6, 'sine', vol * 0.7);
      break;

    case 'victory_fanfare':
      playTone(ctx, 523.25, 0, 0.16, 'triangle', vol * 0.8);
      playTone(ctx, 659.25, 0.16, 0.16, 'triangle', vol * 0.8);
      playTone(ctx, 783.99, 0.32, 0.18, 'triangle', vol * 0.85);
      playTone(ctx, 1046.5, 0.52, 0.65, 'triangle', vol);
      break;
  }
}
