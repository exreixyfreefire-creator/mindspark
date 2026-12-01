import { NextRequest, NextResponse } from 'next/server';

const MODEL_FALLBACKS: Record<string, string[]> = {
  'gemini-3.8-flash': ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-flash'],
  'gemini-3.5-flash-lite': ['gemini-3.5-flash-lite', 'gemini-3.8-flash'],
  'gemini-2.5-pro': ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-2.5-pro'],
  'gemini-2.5-flash': ['gemini-3.8-flash', 'gemini-3.5-flash-lite'],
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      mode,
      prompt,
      language = 'si',
      model = 'gemini-3.8-flash',
      apiKey,
      planInput,
    } = body as {
      mode: 'study-plan' | 'doubt-solver' | 'quiz' | 'short-notes';
      prompt?: string;
      language?: 'si' | 'en' | 'ta';
      model?: string;
      apiKey?: string;
      planInput?: {
        stream: 'bio' | 'maths';
        examYear: string;
        weakSubjects: string;
        dailyHours: number;
      };
    };

    const resolvedKey = (apiKey || process.env.GEMINI_API_KEY || '').trim();
    if (!resolvedKey) {
      return NextResponse.json(
        {
          error:
            'Gemini API key එකක් ඇතුළත් කර නැත. .env.local හෝ Settings වෙත ඔබේ Google AI Studio key එක යොදන්න.',
        },
        { status: 400 }
      );
    }

    const langName =
      language === 'si' ? 'Sinhala (සිංහල)' : language === 'ta' ? 'Tamil (தமிழ்)' : 'English';

    let systemInstruction = `You are an expert Sri Lankan G.C.E. A/L Science & Combined Mathematics tutor aligned strictly with the Sri Lankan NIE syllabus and marking schemes. Always respond clearly in ${langName}.`;
    let userPrompt = prompt || '';

    if (mode === 'study-plan' && planInput) {
      systemInstruction +=
        ' Return ONLY valid JSON with keys: "summary" (string) and "sessions" (array of objects with "dayOffset" 0..6, "startTime" HH:MM, "endTime" HH:MM, "subject" one of "maths"|"bio"|"physics"|"chemistry", "unit" string).';
      userPrompt = `Create a 7-day Sri Lankan A/L study timetable in ${langName} for a ${planInput.stream === 'bio' ? 'Biology' : 'Combined Mathematics'} stream student sitting in ${planInput.examYear}. Weak subjects/units: ${planInput.weakSubjects || 'General revision'}. Daily free hours: ${planInput.dailyHours} hours. Give 2 to 3 focused blocks per day.`;
    } else if (mode === 'doubt-solver') {
      userPrompt = `Solve this Sri Lankan A/L question step-by-step in ${langName}, showing every formula, substitution, unit, and final answer clearly:\n\n${prompt}`;
    } else if (mode === 'quiz') {
      userPrompt = `Generate 5 Sri Lankan G.C.E. A/L standard Multiple Choice Questions (with 5 options 1–5 like the real A/L Paper I) on the topic: "${prompt}". Include the correct answer and a concise explanation for each in ${langName}.`;
    } else if (mode === 'short-notes') {
      userPrompt = `Write crisp, high-yield Sri Lankan G.C.E. A/L revision short notes (with key equations, definitions, and exam tips) on: "${prompt}" in ${langName}.`;
    }

    const candidates = MODEL_FALLBACKS[model] || ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
    let text = '';
    let usedModel = model;
    let lastError = 'Gemini API request failed';

    for (const candidate of candidates) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${candidate}:generateContent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': resolvedKey,
            },
            body: JSON.stringify({
              system_instruction: { parts: [{ text: systemInstruction }] },
              contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
              generationConfig: {
                temperature: mode === 'study-plan' ? 0.3 : 0.4,
              },
            }),
          }
        );

        const data = await res.json();
        if (res.ok) {
          text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          usedModel = candidate;
          if (text) break;
        } else {
          lastError = data?.error?.message || `HTTP ${res.status}`;
        }
      } catch (err: unknown) {
        lastError = err instanceof Error ? err.message : 'Network error';
      }
    }

    if (!text) {
      return NextResponse.json({ error: lastError }, { status: 500 });
    }

    if (mode === 'study-plan') {
      const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
      try {
        const parsed = JSON.parse(cleaned);
        return NextResponse.json({ result: parsed, raw: text, model: usedModel });
      } catch {
        return NextResponse.json({ result: null, raw: text, model: usedModel });
      }
    }

    return NextResponse.json({ text, model: usedModel });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI request failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
