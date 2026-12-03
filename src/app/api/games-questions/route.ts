import { NextResponse } from 'next/server';
import {
  getBuiltInCycleQuestions,
  getCurrentThreeDayCycle,
} from '@/lib/gameQuestionsBank';
import type { CustomGameQuestion } from '@/lib/types';

interface CycleCacheEntry {
  cycleId: number;
  source: 'ai-auto' | 'rotating-bank';
  questions: CustomGameQuestion[];
}

let cachedCycle: CycleCacheEntry | null = null;

async function generateTrilingualCycleQuestions(
  cycleId: number
): Promise<CustomGameQuestion[] | null> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  const prompt = `Generate a brand-new set of 9 authentic Sri Lankan G.C.E. A/L Science & Combined Mathematics quiz questions for 3-day cycle #${cycleId}, strictly aligned with the Sri Lankan NIE syllabus:
- 3 questions with "game": "formula_sprint" (subjects: "maths" or "physics", 4 options)
- 3 questions with "game": "organic_match" (subject: "chemistry", 4 options)
- 3 questions with "game": "true_false" (subjects: "bio" or "physics", 2 options: True/False)

Return ONLY a valid JSON array of 9 objects with this exact shape:
[
  {
    "id": "auto-${cycleId}-1",
    "game": "formula_sprint",
    "subject": "maths",
    "question": "English question",
    "options": ["opt1", "opt2", "opt3", "opt4"],
    "correctIndex": 0,
    "explanation": "English short explanation",
    "translations": {
      "si": { "question": "Sinhala question", "options": ["...", "...", "...", "..."], "explanation": "Sinhala explanation" },
      "en": { "question": "English question", "options": ["...", "...", "...", "..."], "explanation": "English explanation" },
      "ta": { "question": "Tamil question", "options": ["...", "...", "...", "..."], "explanation": "Tamil explanation" }
    }
  }
]`;

  const models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'];

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7 },
          }),
        }
      );

      if (!res.ok) continue;
      const data = await res.json();
      const rawText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const cleaned = rawText.replace(/```json/gi, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed) && parsed.length >= 6) {
        const valid = parsed.filter(
          (q) =>
            q &&
            typeof q.question === 'string' &&
            Array.isArray(q.options) &&
            typeof q.correctIndex === 'number' &&
            ['formula_sprint', 'organic_match', 'true_false'].includes(q.game)
        ) as CustomGameQuestion[];
        if (valid.length >= 6) return valid;
      }
    } catch {
      // try next fallback model
    }
  }

  return null;
}

export async function GET() {
  const { cycleId, nextRefreshAt } = getCurrentThreeDayCycle();

  if (cachedCycle && cachedCycle.cycleId === cycleId) {
    return NextResponse.json({
      cycleId,
      nextRefreshAt,
      source: cachedCycle.source,
      questions: cachedCycle.questions,
    });
  }

  const aiQuestions = await generateTrilingualCycleQuestions(cycleId);
  if (aiQuestions && aiQuestions.length >= 6) {
    cachedCycle = { cycleId, source: 'ai-auto', questions: aiQuestions };
  } else {
    cachedCycle = {
      cycleId,
      source: 'rotating-bank',
      questions: getBuiltInCycleQuestions(cycleId),
    };
  }

  return NextResponse.json({
    cycleId,
    nextRefreshAt,
    source: cachedCycle.source,
    questions: cachedCycle.questions,
  });
}
