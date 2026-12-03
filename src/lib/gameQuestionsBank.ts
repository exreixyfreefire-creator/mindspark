import type { CustomGameQuestion } from './types';

export const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export function getCurrentThreeDayCycle(nowMs = Date.now()): {
  cycleId: number;
  nextRefreshAt: string;
} {
  const cycleId = Math.floor(nowMs / THREE_DAYS_MS);
  const nextRefreshAt = new Date((cycleId + 1) * THREE_DAYS_MS).toISOString();
  return { cycleId, nextRefreshAt };
}

/**
 * 4 Full Trilingual (Sinhala, English, Tamil) Sri Lankan G.C.E. A/L Question Sets
 * that automatically rotate every 3 days (and act as offline/fallback bank alongside AI auto-refresh).
 */
export const ROTATING_QUESTION_SETS: CustomGameQuestion[][] = [
  // ================= CYCLE SET 1 =================
  [
    {
      id: 'c1-trig-1',
      game: 'formula_sprint',
      subject: 'maths',
      question: 'sin(2A) in terms of t = tan(A) is:',
      options: ['2t / (1 + t²)', '(1 - t²) / (1 + t²)', '2t / (1 - t²)', '1 / (1 + t²)'],
      correctIndex: 0,
      explanation: 'sin(2A) = 2tanA / (1 + tan²A) = 2t / (1 + t²).',
      translations: {
        si: {
          question: 't = tan(A) ඇසුරෙන් sin(2A) ප්‍රකාශ කළ විට ලැබෙන්නේ:',
          options: ['2t / (1 + t²)', '(1 - t²) / (1 + t²)', '2t / (1 - t²)', '1 / (1 + t²)'],
          explanation: 'sin(2A) = 2tanA / (1 + tan²A) = 2t / (1 + t²) වේ.',
        },
        en: {
          question: 'sin(2A) in terms of t = tan(A) is:',
          options: ['2t / (1 + t²)', '(1 - t²) / (1 + t²)', '2t / (1 - t²)', '1 / (1 + t²)'],
          explanation: 'sin(2A) = 2tanA / (1 + tan²A) = 2t / (1 + t²).',
        },
        ta: {
          question: 't = tan(A) சார்பில் sin(2A) இன் மதிப்பு:',
          options: ['2t / (1 + t²)', '(1 - t²) / (1 + t²)', '2t / (1 - t²)', '1 / (1 + t²)'],
          explanation: 'sin(2A) = 2tanA / (1 + tan²A) = 2t / (1 + t²) ஆகும்.',
        },
      },
    },
    {
      id: 'c1-phy-1',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'Energy stored in a charged capacitor C at voltage V:',
      options: ['CV²', '½CV²', '½CV', 'Q²C'],
      correctIndex: 1,
      explanation: 'E = ½QV = ½CV² = Q² / 2C.',
      translations: {
        si: {
          question: 'V විභව අන්තරයකට ආරෝපිත C ධාරිත්‍රකයක ගබඩා වන ශක්තිය:',
          options: ['CV²', '½CV²', '½CV', 'Q²C'],
          explanation: 'ධාරිත්‍රකයක ගබඩා වන ශක්තිය E = ½QV = ½CV² = Q² / 2C වේ.',
        },
        en: {
          question: 'Energy stored in a charged capacitor C at voltage V:',
          options: ['CV²', '½CV²', '½CV', 'Q²C'],
          explanation: 'E = ½QV = ½CV² = Q² / 2C.',
        },
        ta: {
          question: 'V மின்னழுத்தத்தில் C கொள்ளளவியில் சேமிக்கப்படும் ஆற்றல்:',
          options: ['CV²', '½CV²', '½CV', 'Q²C'],
          explanation: 'E = ½QV = ½CV² = Q² / 2C ஆகும்.',
        },
      },
    },
    {
      id: 'c1-phy-2',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'Diffraction grating maxima condition:',
      options: ['d cosθ = nλ', 'd sinθ = nλ', 'λ sinθ = nd', 'd tanθ = nλ'],
      correctIndex: 1,
      explanation: 'Constructive interference occurs when d sinθ = nλ.',
      translations: {
        si: {
          question: 'විවර්තන ග්‍රේටිමක උපරිම (maxima) ඇති වීමේ කොන්දේසිය:',
          options: ['d cosθ = nλ', 'd sinθ = nλ', 'λ sinθ = nd', 'd tanθ = nλ'],
          explanation: 'නිර්මාණාත්මක නිරෝධනය සඳහා d sinθ = nλ තෘප්ත විය යුතුය.',
        },
        en: {
          question: 'Diffraction grating maxima condition:',
          options: ['d cosθ = nλ', 'd sinθ = nλ', 'λ sinθ = nd', 'd tanθ = nλ'],
          explanation: 'Constructive interference occurs when d sinθ = nλ.',
        },
        ta: {
          question: 'விளிம்பு விளைவு கிரேட்டிங்கின் பெரும நிபந்தனை:',
          options: ['d cosθ = nλ', 'd sinθ = nλ', 'λ sinθ = nd', 'd tanθ = nλ'],
          explanation: 'ஆக்கக் குறுக்கீட்டு விளைவுக்கு d sinθ = nλ பூர்த்தியாக வேண்டும்.',
        },
      },
    },
    {
      id: 'c1-org-1',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Convert R-CH₂OH (1° Alcohol) → R-CHO (Aldehyde) without over-oxidation:',
      options: ['KMnO₄ / H⁺', 'PCC / CH₂Cl₂', 'LiAlH₄', 'Conc. H₂SO₄, 170°C'],
      correctIndex: 1,
      explanation: 'PCC (Pyridinium chlorochromate) stops oxidation cleanly at the aldehyde stage.',
      translations: {
        si: {
          question: 'R-CH₂OH (1° මධ්‍යසාරය) අධික ඔක්සිකරණයෙන් තොරව R-CHO (ඇල්ඩිහයිඩය) බවට පත් කිරීමට භාවිතා කරන ප්‍රතිකාරකය:',
          options: ['KMnO₄ / H⁺', 'PCC / CH₂Cl₂', 'LiAlH₄', 'සාන්ද්‍ර H₂SO₄, 170°C'],
          explanation: 'PCC (Pyridinium chlorochromate) මගින් ඔක්සිකරණය ඇල්ඩිහයිඩ අවස්ථාවේදී නතර කරයි.',
        },
        en: {
          question: 'Convert R-CH₂OH (1° Alcohol) → R-CHO (Aldehyde) without over-oxidation:',
          options: ['KMnO₄ / H⁺', 'PCC / CH₂Cl₂', 'LiAlH₄', 'Conc. H₂SO₄, 170°C'],
          explanation: 'PCC (Pyridinium chlorochromate) stops oxidation cleanly at the aldehyde stage.',
        },
        ta: {
          question: 'R-CH₂OH (1° ஆல்கஹால்) ஐ அதிக ஆக்சிஜனேற்றமின்றி R-CHO (ஆல்டிஹைடு) ஆக மாற்றும் வினைப்பொருள்:',
          options: ['KMnO₄ / H⁺', 'PCC / CH₂Cl₂', 'LiAlH₄', 'செறி. H₂SO₄, 170°C'],
          explanation: 'PCC (Pyridinium chlorochromate) ஆக்சிஜனேற்றத்தை ஆல்டிஹைடு நிலையில் நிறுத்துகிறது.',
        },
      },
    },
    {
      id: 'c1-org-2',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Convert Aniline (Ar-NH₂) → Benzene Diazonium Chloride (Ar-N₂⁺Cl⁻):',
      options: ['HNO₃ / H₂SO₄', 'NaNO₂ / HCl at 0–5°C', 'KCN / EtOH', 'Br₂ / FeBr₃'],
      correctIndex: 1,
      explanation: 'Diazotization requires NaNO₂ + HCl kept ice-cold at 0–5°C.',
      translations: {
        si: {
          question: 'ඇනිලීන් (Ar-NH₂) බෙන්සීන් ඩයසෝනියම් ක්ලෝරයිඩ් (Ar-N₂⁺Cl⁻) බවට පත් කරන ප්‍රතිකාරකය:',
          options: ['HNO₃ / H₂SO₄', 'NaNO₂ / HCl (0–5°C)', 'KCN / EtOH', 'Br₂ / FeBr₃'],
          explanation: 'ඩයසොටීකරණය සඳහා 0–5°C අයිස් සිසිල් තත්ත්ව යටතේ NaNO₂ + HCl අවශ්‍ය වේ.',
        },
        en: {
          question: 'Convert Aniline (Ar-NH₂) → Benzene Diazonium Chloride (Ar-N₂⁺Cl⁻):',
          options: ['HNO₃ / H₂SO₄', 'NaNO₂ / HCl at 0–5°C', 'KCN / EtOH', 'Br₂ / FeBr₃'],
          explanation: 'Diazotization requires NaNO₂ + HCl kept ice-cold at 0–5°C.',
        },
        ta: {
          question: 'அனிலீன் (Ar-NH₂) ஐ பென்சீன் டையசோனியம் குளோரைடு (Ar-N₂⁺Cl⁻) ஆக மாற்றும் வினைப்பொருள்:',
          options: ['HNO₃ / H₂SO₄', 'NaNO₂ / HCl (0–5°C)', 'KCN / EtOH', 'Br₂ / FeBr₃'],
          explanation: 'டையசோட்டாக்கத்திற்கு 0–5°C வெப்பநிலையில் NaNO₂ + HCl தேவைப்படுகிறது.',
        },
      },
    },
    {
      id: 'c1-org-3',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Which reagent gives a bright yellow precipitate (CHI₃) with CH₃CO-R?',
      options: ['Tollen’s Reagent', 'Lucas Reagent', 'I₂ / NaOH (Iodoform)', '2,4-DNP'],
      correctIndex: 2,
      explanation: 'Methyl ketones and ethanol/CH₃CH(OH)R give yellow CHI₃↓ with I₂/NaOH.',
      translations: {
        si: {
          question: 'CH₃CO-R සමඟ දීප්තිමත් කහ පැහැති අවක්ෂේපයක් (CHI₃) ලබා දෙන ප්‍රතිකාරකය කුමක්ද?',
          options: ['ටොලන්ස් ප්‍රතිකාරකය', 'ලූකස් ප්‍රතිකාරකය', 'I₂ / NaOH (අයඩොෆෝම්)', '2,4-DNP'],
          explanation: 'මෙතිල් කීටෝන සහ CH₃CH(OH)R කාණ්ඩය ඇති මධ්‍යසාර I₂/NaOH සමඟ කහ CHI₃↓ දෙයි.',
        },
        en: {
          question: 'Which reagent gives a bright yellow precipitate (CHI₃) with CH₃CO-R?',
          options: ['Tollen’s Reagent', 'Lucas Reagent', 'I₂ / NaOH (Iodoform)', '2,4-DNP'],
          explanation: 'Methyl ketones and ethanol/CH₃CH(OH)R give yellow CHI₃↓ with I₂/NaOH.',
        },
        ta: {
          question: 'CH₃CO-R உடன் பிரகாசமான மஞ்சள் வீழ்படிவை (CHI₃) தரும் வினைப்பொருள் எது?',
          options: ['டோலன்ஸ் வினைப்பொருள்', 'லூகாஸ் வினைப்பொருள்', 'I₂ / NaOH (அயடோஃபார்ம்)', '2,4-DNP'],
          explanation: 'மெத்தில் கீட்டோன்கள் I₂/NaOH உடன் மஞ்சள் நிற CHI₃↓ வீழ்படிவைத் தரும்.',
        },
      },
    },
    {
      id: 'c1-tf-1',
      game: 'true_false',
      subject: 'bio',
      question: 'In C4 plants, PEP carboxylase fixes CO₂ first inside mesophyll cells.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! PEP carboxylase fixes CO₂ into oxaloacetate in mesophyll cells.',
      translations: {
        si: {
          question: 'C4 ශාකවලදී පත්‍ර මධ්‍ය සෛල (mesophyll cells) තුළ CO₂ ප්‍රථමයෙන් තිර කරනු ලබන්නේ PEP කාබොක්සිලේස් එන්සයිමය මගිනි.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! PEP කාබොක්සිලේස් පත්‍ර මධ්‍ය සෛල තුළදී CO₂ ඔක්සැලොඇසිටේට් බවට තිර කරයි.',
        },
        en: {
          question: 'In C4 plants, PEP carboxylase fixes CO₂ first inside mesophyll cells.',
          options: ['True', 'False'],
          explanation: 'True! PEP carboxylase fixes CO₂ into oxaloacetate in mesophyll cells.',
        },
        ta: {
          question: 'C4 தாவரங்களில், இலைஇடைத் திசு செல்களில் PEP கார்பாக்சிலேஸ் முதலில் CO₂ ஐ நிலைநிறுத்துகிறது.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! PEP கார்பாக்சிலேஸ் இலைஇடைத் திசு செல்களில் CO₂ ஐ ஆக்சலோஅசிட்டேட்டாக மாற்றுகிறது.',
        },
      },
    },
    {
      id: 'c1-tf-2',
      game: 'true_false',
      subject: 'bio',
      question: 'Pure water at standard atmospheric pressure has a Water Potential Ψw = -1 MPa.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Pure water has the maximum water potential: Ψw = 0 MPa.',
      translations: {
        si: {
          question: 'සම්මත වායුගෝලීය පීඩනයේදී සංශුද්ධ ජලයේ ජල විභවය Ψw = -1 MPa වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'අසත්‍යයි! සම්මත පීඩනයේදී සංශුද්ධ ජලයේ ජල විභවය උපරිම වන අතර එය Ψw = 0 MPa වේ.',
        },
        en: {
          question: 'Pure water at standard atmospheric pressure has a Water Potential Ψw = -1 MPa.',
          options: ['True', 'False'],
          explanation: 'False! Pure water has the maximum water potential: Ψw = 0 MPa.',
        },
        ta: {
          question: 'சாதாரண வளிமண்டல அழுத்தத்தில் தூய நீரின் நீர்த்திறன் Ψw = -1 MPa ஆகும்.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'தவறு! தூய நீரின் நீர்த்திறன் பெருமமாக Ψw = 0 MPa ஆகும்.',
        },
      },
    },
    {
      id: 'c1-tf-3',
      game: 'true_false',
      subject: 'physics',
      question: 'In the Photoelectric Effect, increasing light intensity increases the maximum kinetic energy of photoelectrons.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Maximum KE depends only on frequency (hf = Φ + KE_max); intensity changes photocurrent.',
      translations: {
        si: {
          question: 'ප්‍රකාශ විද්‍යුත් ආචරණයේදී ආලෝක තීව්‍රතාව වැඩි කිරීමෙන් ප්‍රකාශ ඉලෙක්ට්‍රෝනවල උපරිම චාලක ශක්තිය වැඩි වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'අසත්‍යයි! උපරිම චාලක ශක්තිය රඳා පවතින්නේ සංඛ්‍යාතය මත පමණි (hf = Φ + KE_max). තීව්‍රතාව මගින් ප්‍රකාශ ධාරාව පමණක් වෙනස් වේ.',
        },
        en: {
          question: 'In the Photoelectric Effect, increasing light intensity increases the maximum kinetic energy of photoelectrons.',
          options: ['True', 'False'],
          explanation: 'False! Maximum KE depends only on frequency (hf = Φ + KE_max); intensity changes photocurrent.',
        },
        ta: {
          question: 'ஒளிமின் விளைவில், ஒளிச்செறிவை அதிகரிப்பது ஒளி எலக்ட்ரான்களின் பெரும இயக்க ஆற்றலை அதிகரிக்கும்.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'தவறு! பெரும இயக்க ஆற்றல் அதிர்வெண்ணை மட்டுமே சார்ந்தது (hf = Φ + KE_max).',
        },
      },
    },
  ],

  // ================= CYCLE SET 2 =================
  [
    {
      id: 'c2-trig-1',
      game: 'formula_sprint',
      subject: 'maths',
      question: 'General solution of cos(θ) = cos(α) is:',
      options: ['nπ + (-1)ⁿα', '2nπ ± α', 'nπ + α', '2nπ + α'],
      correctIndex: 1,
      explanation: 'For cosine, θ = 2nπ ± α where n ∈ ℤ.',
      translations: {
        si: {
          question: 'cos(θ) = cos(α) සමීකරණයේ සාධාරණ විසඳුම කුමක්ද?',
          options: ['nπ + (-1)ⁿα', '2nπ ± α', 'nπ + α', '2nπ + α'],
          explanation: 'කෝසයින සඳහා සාධාරණ විසඳුම θ = 2nπ ± α (n ∈ ℤ) වේ.',
        },
        en: {
          question: 'General solution of cos(θ) = cos(α) is:',
          options: ['nπ + (-1)ⁿα', '2nπ ± α', 'nπ + α', '2nπ + α'],
          explanation: 'For cosine, θ = 2nπ ± α where n ∈ ℤ.',
        },
        ta: {
          question: 'cos(θ) = cos(α) இன் பொதுத் தீர்வு:',
          options: ['nπ + (-1)ⁿα', '2nπ ± α', 'nπ + α', '2nπ + α'],
          explanation: 'கொசைன் சமன்பாட்டிற்கு θ = 2nπ ± α (n ∈ ℤ) ஆகும்.',
        },
      },
    },
    {
      id: 'c2-maths-2',
      game: 'formula_sprint',
      subject: 'maths',
      question: 'Derivative of ln(sec x + tan x) with respect to x is:',
      options: ['sec x', 'tan x', 'sec² x', 'cosec x'],
      correctIndex: 0,
      explanation: 'd/dx [ln(sec x + tan x)] = (sec x tan x + sec² x)/(sec x + tan x) = sec x.',
      translations: {
        si: {
          question: 'x විෂයෙන් ln(sec x + tan x) හි අවකලන සංගුණකය:',
          options: ['sec x', 'tan x', 'sec² x', 'cosec x'],
          explanation: 'd/dx [ln(sec x + tan x)] = sec x (tan x + sec x)/(sec x + tan x) = sec x වේ.',
        },
        en: {
          question: 'Derivative of ln(sec x + tan x) with respect to x is:',
          options: ['sec x', 'tan x', 'sec² x', 'cosec x'],
          explanation: 'd/dx [ln(sec x + tan x)] = (sec x tan x + sec² x)/(sec x + tan x) = sec x.',
        },
        ta: {
          question: 'x ஐப் பொறுத்து ln(sec x + tan x) இன் வகையீடு:',
          options: ['sec x', 'tan x', 'sec² x', 'cosec x'],
          explanation: 'd/dx [ln(sec x + tan x)] = sec x ஆகும்.',
        },
      },
    },
    {
      id: 'c2-phy-1',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'Escape velocity from a planet of mass M and radius R:',
      options: ['√(GM / R)', '√(2GM / R)', 'GM / R²', '2GM / R'],
      correctIndex: 1,
      explanation: '½mv² = GMm/R ⇒ v_e = √(2GM / R) = √(2gR).',
      translations: {
        si: {
          question: 'M ස්කන්ධයක් සහ R අරයක් ඇති ග්‍රහලෝකයකින් පලා යාමේ ප්‍රවේගය (Escape Velocity):',
          options: ['√(GM / R)', '√(2GM / R)', 'GM / R²', '2GM / R'],
          explanation: '½mv² = GMm/R බැවින් v_e = √(2GM / R) = √(2gR) වේ.',
        },
        en: {
          question: 'Escape velocity from a planet of mass M and radius R:',
          options: ['√(GM / R)', '√(2GM / R)', 'GM / R²', '2GM / R'],
          explanation: '½mv² = GMm/R ⇒ v_e = √(2GM / R) = √(2gR).',
        },
        ta: {
          question: 'M நிறையும் R ஆரமும் கொண்ட கோளிலிருந்து விடுபடு திசைவேகம்:',
          options: ['√(GM / R)', '√(2GM / R)', 'GM / R²', '2GM / R'],
          explanation: '½mv² = GMm/R ⇒ v_e = √(2GM / R) = √(2gR) ஆகும்.',
        },
      },
    },
    {
      id: 'c2-org-1',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Convert Nitrobenzene (C₆H₅NO₂) → Aniline (C₆H₅NH₂):',
      options: ['Sn / Conc. HCl then NaOH', 'K₂Cr₂O₇ / H⁺', 'PCl₅', 'Cl₂ / UV'],
      correctIndex: 0,
      explanation: 'Tin + Conc. HCl reduces -NO₂ to -NH₃⁺Cl⁻, and NaOH liberates free Aniline.',
      translations: {
        si: {
          question: 'නයිට්‍රොබෙන්සීන් (C₆H₅NO₂) ඇනිලීන් (C₆H₅NH₂) බවට ඔක්සිහරණය කරන ප්‍රතිකාරකය:',
          options: ['Sn / සාන්ද්‍ර HCl පසුව NaOH', 'K₂Cr₂O₇ / H⁺', 'PCl₅', 'Cl₂ / UV'],
          explanation: 'Sn / සාන්ද්‍ර HCl මගින් -NO₂ කාණ්ඩය -NH₃⁺Cl⁻ බවටත් පසුව NaOH මගින් ඇනිලීන් බවටත් පත් කරයි.',
        },
        en: {
          question: 'Convert Nitrobenzene (C₆H₅NO₂) → Aniline (C₆H₅NH₂):',
          options: ['Sn / Conc. HCl then NaOH', 'K₂Cr₂O₇ / H⁺', 'PCl₅', 'Cl₂ / UV'],
          explanation: 'Tin + Conc. HCl reduces -NO₂ to -NH₃⁺Cl⁻, and NaOH liberates free Aniline.',
        },
        ta: {
          question: 'நைட்ரோபென்சீன் (C₆H₅NO₂) ஐ அனிலீன் (C₆H₅NH₂) ஆக ஒடுக்கும் வினைப்பொருள்:',
          options: ['Sn / செறி. HCl பின்னர் NaOH', 'K₂Cr₂O₇ / H⁺', 'PCl₅', 'Cl₂ / UV'],
          explanation: 'Sn / செறி. HCl மற்றும் NaOH மூலம் நைட்ரோபென்சீன் அனிலீனாக ஒடுக்கப்படுகிறது.',
        },
      },
    },
    {
      id: 'c2-org-2',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Reagent used to distinguish 1°, 2°, and 3° alcohols rapidly at room temperature:',
      options: ['Lucas Reagent (Anhyd. ZnCl₂ / Conc. HCl)', 'Fehling’s Solution', 'Brady’s Reagent', 'Ammoniacal AgNO₃'],
      correctIndex: 0,
      explanation: 'Lucas Reagent gives immediate turbidity with 3° alcohols, ~5 min with 2°, and none with 1° at room temp.',
      translations: {
        si: {
          question: 'කාමර උෂ්ණත්වයේදී 1°, 2° සහ 3° මධ්‍යසාර වෙන්කර හඳුනා ගැනීමට යොදාගන්නා ප්‍රතිකාරකය:',
          options: ['ලූකස් ප්‍රතිකාරකය (නිර්ජලීය ZnCl₂ / සාන්ද්‍ර HCl)', 'ෆේලිං ද්‍රාවණය', 'බ්‍රැඩි ප්‍රතිකාරකය', 'ඇමෝනියකෘත AgNO₃'],
          explanation: 'ලූකස් ප්‍රතිකාරකය 3° මධ්‍යසාර සමඟ ක්ෂණිකව ආවිලතාවක් ලබා දෙයි.',
        },
        en: {
          question: 'Reagent used to distinguish 1°, 2°, and 3° alcohols rapidly at room temperature:',
          options: ['Lucas Reagent (Anhyd. ZnCl₂ / Conc. HCl)', 'Fehling’s Solution', 'Brady’s Reagent', 'Ammoniacal AgNO₃'],
          explanation: 'Lucas Reagent gives immediate turbidity with 3° alcohols, ~5 min with 2°, and none with 1° at room temp.',
        },
        ta: {
          question: 'அறை வெப்பநிலையில் 1°, 2°, 3° ஆல்கஹால்களை வேறுபடுத்தும் வினைப்பொருள்:',
          options: ['லூகாஸ் வினைப்பொருள் (நீரற்ற ZnCl₂ / செறி. HCl)', 'ஃபெலிங் கரைசல்', 'பிராடி வினைப்பொருள்', 'அம்மோனியாக்கல் AgNO₃'],
          explanation: 'லூகாஸ் வினைப்பொருள் 3° ஆல்கஹால்களுடன் உடனடியாக கலங்கலைத் தருகிறது.',
        },
      },
    },
    {
      id: 'c2-org-3',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Convert R-COOH (Carboxylic acid) → R-COCl (Acid chloride):',
      options: ['SOCl₂ (Thionyl chloride)', 'NaBH₄', 'HBr / Peroxide', 'Conc. HNO₃'],
      correctIndex: 0,
      explanation: 'SOCl₂ cleanly converts R-COOH to R-COCl releasing gaseous SO₂ and HCl.',
      translations: {
        si: {
          question: 'R-COOH (කාබොක්සිලික් අම්ලය) R-COCl (ඇසිල් ක්ලෝරයිඩය) බවට පත් කරන ප්‍රතිකාරකය:',
          options: ['SOCl₂ (තයොනිල් ක්ලෝරයිඩ්)', 'NaBH₄', 'HBr / පෙරොක්සයිඩ්', 'සාන්ද්‍ර HNO₃'],
          explanation: 'SOCl₂ මගින් වායුමය SO₂ සහ HCl පිට කරමින් පිරිසිදු R-COCl සාදයි.',
        },
        en: {
          question: 'Convert R-COOH (Carboxylic acid) → R-COCl (Acid chloride):',
          options: ['SOCl₂ (Thionyl chloride)', 'NaBH₄', 'HBr / Peroxide', 'Conc. HNO₃'],
          explanation: 'SOCl₂ cleanly converts R-COOH to R-COCl releasing gaseous SO₂ and HCl.',
        },
        ta: {
          question: 'R-COOH (கார்பாக்சிலிக் அமிலம்) ஐ R-COCl (அமில குளோரைடு) ஆக மாற்றும் வினைப்பொருள்:',
          options: ['SOCl₂ (தயோனைல் குளோரைடு)', 'NaBH₄', 'HBr / பெராக்சைடு', 'செறி. HNO₃'],
          explanation: 'SOCl₂ வாயுக்களான SO₂ மற்றும் HCl ஐ வெளியேற்றி R-COCl ஐ உருவாக்குகிறது.',
        },
      },
    },
    {
      id: 'c2-tf-1',
      game: 'true_false',
      subject: 'bio',
      question: 'Mitosis produces two genetically identical diploid daughter cells.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Mitosis maintains the chromosome number (2n → 2n) and genetic identity.',
      translations: {
        si: {
          question: 'අනූනන විභාජනය (Mitosis) මගින් ප්‍රවේණිකව සමාන ද්විගුණ (2n) දුහිතෘ සෛල දෙකක් සාදයි.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! අනූනන විභාජනයේදී වර්ණදේහ සංඛ්‍යාව නියතව පවතී (2n → 2n).',
        },
        en: {
          question: 'Mitosis produces two genetically identical diploid daughter cells.',
          options: ['True', 'False'],
          explanation: 'True! Mitosis maintains the chromosome number (2n → 2n) and genetic identity.',
        },
        ta: {
          question: 'மைட்டாசிஸ் பகுப்பு மரபணு ரீதியாக ஒத்த இரண்டு இரட்டைமய மகள் செல்களை உருவாக்குகிறது.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! மைட்டாசிஸ் குரோமோசோம் எண்ணிக்கையை (2n → 2n) மாறாமல் காக்கிறது.',
        },
      },
    },
    {
      id: 'c2-tf-2',
      game: 'true_false',
      subject: 'physics',
      question: 'In an adiabatic expansion of an ideal gas, no heat enters or leaves the system (Q = 0).',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! By definition, Q = 0 in an adiabatic process, so ΔU = -W.',
      translations: {
        si: {
          question: 'පරිපූර්ණ වායුවක ස්ථිරතාපී (Adiabatic) ප්‍රසාරණයකදී පද්ධතියට තාපය ඇතුළු වීමක් හෝ පිට වීමක් සිදු නොවේ (Q = 0).',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! ස්ථිරතාපී ක්‍රියාවලියකදී Q = 0 බැවින් ΔU = -W වේ.',
        },
        en: {
          question: 'In an adiabatic expansion of an ideal gas, no heat enters or leaves the system (Q = 0).',
          options: ['True', 'False'],
          explanation: 'True! By definition, Q = 0 in an adiabatic process, so ΔU = -W.',
        },
        ta: {
          question: 'ஒரு நல்லியல்பு வாயுவின் வெப்பமாறா (Adiabatic) விரிவில் வெப்ப பரிமாற்றம் இல்லை (Q = 0).',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! வெப்பமாறா செயல்முறையில் Q = 0 என்பதால் ΔU = -W ஆகும்.',
        },
      },
    },
    {
      id: 'c2-tf-3',
      game: 'true_false',
      subject: 'bio',
      question: 'Bile contains digestive enzymes that chemically break down lipids into fatty acids.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Bile has no digestive enzymes; bile salts only emulsify fats into tiny droplets.',
      translations: {
        si: {
          question: 'පිත (Bile) තුළ ලිපිඩ රසායනිකව මේද අම්ල බවට බිඳ දමන ජීර්ණ එන්සයිම අඩංගු වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'අසත්‍යයි! පිතෙහි ජීර්ණ එන්සයිම නොමැත; පිත් ලවණ මගින් සිදු කරන්නේ මේදය තෛලෝදකරණය (emulsification) පමණි.',
        },
        en: {
          question: 'Bile contains digestive enzymes that chemically break down lipids into fatty acids.',
          options: ['True', 'False'],
          explanation: 'False! Bile has no digestive enzymes; bile salts only emulsify fats into tiny droplets.',
        },
        ta: {
          question: 'பித்தநீரில் கொழுப்புகளை வேதியியல் ரீதியாக சிதைக்கும் செரிமான நொதிகள் உள்ளன.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'தவறு! பித்தநீரில் நொதிகள் இல்லை; அது கொழுப்பை பால்மமாக்கல் மட்டுமே செய்கிறது.',
        },
      },
    },
  ],

  // ================= CYCLE SET 3 =================
  [
    {
      id: 'c3-maths-1',
      game: 'formula_sprint',
      subject: 'maths',
      question: 'Sum to infinity of a geometric progression with |r| < 1 is:',
      options: ['a / (1 + r)', 'a / (1 - r)', 'a(1 - r)', 'ar / (1 - r)'],
      correctIndex: 1,
      explanation: 'For |r| < 1, S_∞ = a / (1 - r).',
      translations: {
        si: {
          question: '|r| < 1 විට ගුණෝත්තර ශ්‍රේණියක අනන්තය දක්වා ඓක්‍යය (S_∞):',
          options: ['a / (1 + r)', 'a / (1 - r)', 'a(1 - r)', 'ar / (1 - r)'],
          explanation: '|r| < 1 විට ගුණෝත්තර ශ්‍රේණියක අනන්ත ඓක්‍යය S_∞ = a / (1 - r) වේ.',
        },
        en: {
          question: 'Sum to infinity of a geometric progression with |r| < 1 is:',
          options: ['a / (1 + r)', 'a / (1 - r)', 'a(1 - r)', 'ar / (1 - r)'],
          explanation: 'For |r| < 1, S_∞ = a / (1 - r).',
        },
        ta: {
          question: '|r| < 1 எனில் பெருக்குத்தொடரின் முடிவிலி கூட்டுத்தொகை (S_∞):',
          options: ['a / (1 + r)', 'a / (1 - r)', 'a(1 - r)', 'ar / (1 - r)'],
          explanation: '|r| < 1 எனில் S_∞ = a / (1 - r) ஆகும்.',
        },
      },
    },
    {
      id: 'c3-phy-1',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'De Broglie wavelength λ of a particle with momentum p:',
      options: ['h × p', 'h / p', 'p / h', 'h / p²'],
      correctIndex: 1,
      explanation: 'De Broglie relation: λ = h / p = h / (mv).',
      translations: {
        si: {
          question: 'p ගම්‍යතාවක් ඇති අංශුවක ඩි බ්‍රොග්ලි (de Broglie) තරංග ආයාමය λ:',
          options: ['h × p', 'h / p', 'p / h', 'h / p²'],
          explanation: 'ඩි බ්‍රොග්ලි සමීකරණය: λ = h / p = h / (mv) වේ.',
        },
        en: {
          question: 'De Broglie wavelength λ of a particle with momentum p:',
          options: ['h × p', 'h / p', 'p / h', 'h / p²'],
          explanation: 'De Broglie relation: λ = h / p = h / (mv).',
        },
        ta: {
          question: 'p உந்தம் கொண்ட துகளின் டி-பிராய் (de Broglie) அலைநீளம் λ:',
          options: ['h × p', 'h / p', 'p / h', 'h / p²'],
          explanation: 'டி-பிராய் சமன்பாடு: λ = h / p = h / (mv) ஆகும்.',
        },
      },
    },
    {
      id: 'c3-phy-2',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'Period T of a simple pendulum of length l:',
      options: ['2π√(g / l)', '2π√(l / g)', 'π√(l / g)', '2π(l / g)'],
      correctIndex: 1,
      explanation: 'For small oscillations, T = 2π√(l / g).',
      translations: {
        si: {
          question: 'l දිගැති සරල අවලම්බයක ආවර්ත කාලය T:',
          options: ['2π√(g / l)', '2π√(l / g)', 'π√(l / g)', '2π(l / g)'],
          explanation: 'කුඩා දෝලන සඳහා සරල අවලම්බයේ ආවර්ත කාලය T = 2π√(l / g) වේ.',
        },
        en: {
          question: 'Period T of a simple pendulum of length l:',
          options: ['2π√(g / l)', '2π√(l / g)', 'π√(l / g)', '2π(l / g)'],
          explanation: 'For small oscillations, T = 2π√(l / g).',
        },
        ta: {
          question: 'l நீளமுள்ள தனி ஊசலின் அலைவு நேரம் T:',
          options: ['2π√(g / l)', '2π√(l / g)', 'π√(l / g)', '2π(l / g)'],
          explanation: 'சிறிய அலைவுகளுக்கு T = 2π√(l / g) ஆகும்.',
        },
      },
    },
    {
      id: 'c3-org-1',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Reagent that reduces Ketone (R₂C=O) → 2° Alcohol (R₂CH-OH) selectively:',
      options: ['NaBH₄ / MeOH', 'KMnO₄ / OH⁻', 'O₃ / Zn, H₂O', 'Br₂ / CCl₄'],
      correctIndex: 0,
      explanation: 'NaBH₄ selectively reduces aldehydes and ketones to alcohols without reducing esters or carboxylic acids.',
      translations: {
        si: {
          question: 'කීටෝනයක් (R₂C=O) වරණීයව 2° මධ්‍යසාරයක් (R₂CH-OH) බවට ඔක්සිහරණය කරන ප්‍රතිකාරකය:',
          options: ['NaBH₄ / MeOH', 'KMnO₄ / OH⁻', 'O₃ / Zn, H₂O', 'Br₂ / CCl₄'],
          explanation: 'NaBH₄ මගින් ඇල්ඩිහයිඩ සහ කීටෝන මධ්‍යසාර බවට වරණීයව ඔක්සිහරණය කරයි.',
        },
        en: {
          question: 'Reagent that reduces Ketone (R₂C=O) → 2° Alcohol (R₂CH-OH) selectively:',
          options: ['NaBH₄ / MeOH', 'KMnO₄ / OH⁻', 'O₃ / Zn, H₂O', 'Br₂ / CCl₄'],
          explanation: 'NaBH₄ selectively reduces aldehydes and ketones to alcohols without reducing esters or carboxylic acids.',
        },
        ta: {
          question: 'கீட்டோன் (R₂C=O) ஐ 2° ஆல்கஹால் (R₂CH-OH) ஆகத் தேர்ந்தெடுத்து ஒடுக்கும் வினைப்பொருள்:',
          options: ['NaBH₄ / MeOH', 'KMnO₄ / OH⁻', 'O₃ / Zn, H₂O', 'Br₂ / CCl₄'],
          explanation: 'NaBH₄ ஆல்டிஹைடுகள் மற்றும் கீட்டோன்களை ஆல்கஹால்களாக ஒடுக்குகிறது.',
        },
      },
    },
    {
      id: 'c3-org-2',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Anti-Markovnikov addition of HBr to an unsymmetrical alkene uses:',
      options: ['HBr + Organic Peroxide (ROOR)', 'Conc. H₂SO₄', 'Cold dilute KMnO₄', 'H₂ / Ni'],
      correctIndex: 0,
      explanation: 'Peroxide initiates a free-radical mechanism leading to Anti-Markovnikov addition of HBr.',
      translations: {
        si: {
          question: 'අසමමිතික ඇල්කීනයකට HBr ප්‍රති-මාර්කොනිකොව් (Anti-Markovnikov) ආකලනය සිදු කිරීමට යොදන්නේ:',
          options: ['HBr + කාබනික පෙරොක්සයිඩ් (ROOR)', 'සාන්ද්‍ර H₂SO₄', 'සිසිල් තනුක KMnO₄', 'H₂ / Ni'],
          explanation: 'පෙරොක්සයිඩ් හමුවේ මුක්ත ඛණ්ඩක යාන්ත්‍රණයෙන් Anti-Markovnikov ආකලනය සිදු වේ.',
        },
        en: {
          question: 'Anti-Markovnikov addition of HBr to an unsymmetrical alkene uses:',
          options: ['HBr + Organic Peroxide (ROOR)', 'Conc. H₂SO₄', 'Cold dilute KMnO₄', 'H₂ / Ni'],
          explanation: 'Peroxide initiates a free-radical mechanism leading to Anti-Markovnikov addition of HBr.',
        },
        ta: {
          question: 'சமச்சீரற்ற அல்கீனில் HBr இன் எதிர்-மார்கோனிகோவ் சேர்க்கைக்கு பயன்படுவது:',
          options: ['HBr + கரிம பெராக்சைடு (ROOR)', 'செறி. H₂SO₄', 'குளிர்ந்த நீர்த்த KMnO₄', 'H₂ / Ni'],
          explanation: 'பெராக்சைடு முன்னிலையில் தனி உறுப்பு வினைவழியால் எதிர்-மார்கோனிகோவ் சேர்க்கை நிகழ்கிறது.',
        },
      },
    },
    {
      id: 'c3-org-3',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Test that produces a silver mirror with Aldehydes (R-CHO) but NOT Ketones:',
      options: ['Tollen’s Reagent [Ag(NH₃)₂]⁺OH⁻', '2,4-DNP', 'FeCl₃ neutral', 'Br₂ water'],
      correctIndex: 0,
      explanation: 'Aldehydes reduce [Ag(NH₃)₂]⁺ to metallic Ag (silver mirror).',
      translations: {
        si: {
          question: 'ඇල්ඩිහයිඩ (R-CHO) සමඟ රිදී කැඩපතක් සාදන නමුත් කීටෝන සමඟ ප්‍රතික්‍රියා නොකරන පරීක්ෂාව:',
          options: ['ටොලන්ස් ප්‍රතිකාරකය [Ag(NH₃)₂]⁺OH⁻', '2,4-DNP', 'උදාසීන FeCl₃', 'බ්‍රෝමීන් ජලය'],
          explanation: 'ඇල්ඩිහයිඩ මගින් [Ag(NH₃)₂]⁺ අයන ලෝහමය Ag බවට ඔක්සිහරණය කර රිදී කැඩපත සාදයි.',
        },
        en: {
          question: 'Test that produces a silver mirror with Aldehydes (R-CHO) but NOT Ketones:',
          options: ['Tollen’s Reagent [Ag(NH₃)₂]⁺OH⁻', '2,4-DNP', 'FeCl₃ neutral', 'Br₂ water'],
          explanation: 'Aldehydes reduce [Ag(NH₃)₂]⁺ to metallic Ag (silver mirror).',
        },
        ta: {
          question: 'ஆல்டிஹைடுகளுடன் (R-CHO) வெள்ளி ஆடி சோதனையைத் தந்து கீட்டோன்களுடன் தராத வினைப்பொருள்:',
          options: ['டோலன்ஸ் வினைப்பொருள் [Ag(NH₃)₂]⁺OH⁻', '2,4-DNP', 'நடுநிலை FeCl₃', 'புரோமின் நீர்'],
          explanation: 'ஆல்டிஹைடுகள் [Ag(NH₃)₂]⁺ ஐ வெள்ளி (Ag) ஆக ஒடுக்கி வெள்ளி ஆடியை உருவாக்கும்.',
        },
      },
    },
    {
      id: 'c3-tf-1',
      game: 'true_false',
      subject: 'bio',
      question: 'Sinoatrial (SA) node is known as the natural pacemaker of the human heart.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! The SA node in the right atrium initiates rhythmic cardiac impulses.',
      translations: {
        si: {
          question: 'කෝටර කර්ණික (SA) ගැටය මිනිස් හෘදයේ ස්වාභාවික පියවර තබන්නා (Pacemaker) ලෙස හැඳින්වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! දකුණු කර්ණිකාවේ පිහිටි SA ගැටය හෘද ස්පන්දන ආවේග ආරම්භ කරයි.',
        },
        en: {
          question: 'Sinoatrial (SA) node is known as the natural pacemaker of the human heart.',
          options: ['True', 'False'],
          explanation: 'True! The SA node in the right atrium initiates rhythmic cardiac impulses.',
        },
        ta: {
          question: 'சைனோஏட்ரியல் (SA) கணு மனித இதயத்தின் இயற்கை பேஸ்மேக்கர் என அழைக்கப்படுகிறது.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! வலது ஆரிக்கிளில் உள்ள SA கணு இதயத் துடிப்பைத் தொடங்குகிறது.',
        },
      },
    },
    {
      id: 'c3-tf-2',
      game: 'true_false',
      subject: 'physics',
      question: 'Sound waves in air are transverse waves.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Sound waves in air are longitudinal waves consisting of compressions and rarefactions.',
      translations: {
        si: {
          question: 'වාතය තුළ ගමන් කරන ධ්වනි තරංග තීර්යක් (Transverse) තරංග වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'අසත්‍යයි! වාතයේ ධ්වනි තරංග යනු සම්පීඩන සහ විරලන සහිත අන්වායාම (Longitudinal) තරංග වේ.',
        },
        en: {
          question: 'Sound waves in air are transverse waves.',
          options: ['True', 'False'],
          explanation: 'False! Sound waves in air are longitudinal waves consisting of compressions and rarefactions.',
        },
        ta: {
          question: 'காற்றில் பரவும் ஒலி அலைகள் குறுக்கலைகள் ஆகும்.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'தவறு! காற்றில் உள்ள ஒலி அலைகள் நெட்டலைகள் (Longitudinal waves) ஆகும்.',
        },
      },
    },
    {
      id: 'c3-tf-3',
      game: 'true_false',
      subject: 'bio',
      question: 'ATP synthesis in oxidative phosphorylation occurs across the inner mitochondrial membrane.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Proton gradient across the inner mitochondrial membrane drives ATP synthase.',
      translations: {
        si: {
          question: 'ඔක්සිකාරක පොස්පොරයිලීකරණයේදී ATP සංශ්ලේෂණය මයිටොකොන්ඩ්‍රියාවේ ඇතුළු පටලය හරහා සිදු වේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! ඇතුළු මයිටොකොන්ඩ්‍රීය පටලය හරහා ඇති ප්‍රෝටෝන අනුක්‍රමණය ATP සින්තේස් ක්‍රියාත්මක කරයි.',
        },
        en: {
          question: 'ATP synthesis in oxidative phosphorylation occurs across the inner mitochondrial membrane.',
          options: ['True', 'False'],
          explanation: 'True! Proton gradient across the inner mitochondrial membrane drives ATP synthase.',
        },
        ta: {
          question: 'ஆக்சிஜனேற்ற பாஸ்பரிலேற்றத்தில் ATP உற்பத்தி மைட்டோகாண்ட்ரியாவின் உள் சவ்வில் நடைபெறுகிறது.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! உள் சவ்வின் குறுக்கே உள்ள புரோட்டான் சரிவு ATP சின்தேஸை இயக்குகிறது.',
        },
      },
    },
  ],

  // ================= CYCLE SET 4 =================
  [
    {
      id: 'c4-maths-1',
      game: 'formula_sprint',
      subject: 'maths',
      question: 'cos(2A) in terms of t = tan(A) is:',
      options: ['(1 - t²) / (1 + t²)', '2t / (1 + t²)', '(1 + t²) / (1 - t²)', '2t / (1 - t²)'],
      correctIndex: 0,
      explanation: 'cos(2A) = (1 - tan²A) / (1 + tan²A) = (1 - t²) / (1 + t²).',
      translations: {
        si: {
          question: 't = tan(A) ඇසුරෙන් cos(2A) ප්‍රකාශ කළ විට ලැබෙන්නේ:',
          options: ['(1 - t²) / (1 + t²)', '2t / (1 + t²)', '(1 + t²) / (1 - t²)', '2t / (1 - t²)'],
          explanation: 'cos(2A) = (1 - tan²A) / (1 + tan²A) = (1 - t²) / (1 + t²) වේ.',
        },
        en: {
          question: 'cos(2A) in terms of t = tan(A) is:',
          options: ['(1 - t²) / (1 + t²)', '2t / (1 + t²)', '(1 + t²) / (1 - t²)', '2t / (1 - t²)'],
          explanation: 'cos(2A) = (1 - tan²A) / (1 + tan²A) = (1 - t²) / (1 + t²).',
        },
        ta: {
          question: 't = tan(A) சார்பில் cos(2A) இன் மதிப்பு:',
          options: ['(1 - t²) / (1 + t²)', '2t / (1 + t²)', '(1 + t²) / (1 - t²)', '2t / (1 - t²)'],
          explanation: 'cos(2A) = (1 - t²) / (1 + t²) ஆகும்.',
        },
      },
    },
    {
      id: 'c4-phy-1',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'Magnetic force on a straight conductor of length L carrying current I at angle θ to field B:',
      options: ['BIL cosθ', 'BIL sinθ', 'BI / L', 'BL sinθ / I'],
      correctIndex: 1,
      explanation: 'F = B I L sinθ (maximum when perpendicular to B).',
      translations: {
        si: {
          question: 'B චුම්භක ක්ෂේත්‍රයකට θ කෝණයකින් ඇති I ධාරාවක් ගෙන යන L දිග සන්නායකය මත චුම්භක බලය:',
          options: ['BIL cosθ', 'BIL sinθ', 'BI / L', 'BL sinθ / I'],
          explanation: 'චුම්භක බලය F = BIL sinθ වේ.',
        },
        en: {
          question: 'Magnetic force on a straight conductor of length L carrying current I at angle θ to field B:',
          options: ['BIL cosθ', 'BIL sinθ', 'BI / L', 'BL sinθ / I'],
          explanation: 'F = B I L sinθ (maximum when perpendicular to B).',
        },
        ta: {
          question: 'B காந்தப்புலத்தில் θ கோணத்தில் I மின்னோட்டம் பாயும் L நீள கடத்தியின் மீதான விசை:',
          options: ['BIL cosθ', 'BIL sinθ', 'BI / L', 'BL sinθ / I'],
          explanation: 'F = BIL sinθ ஆகும்.',
        },
      },
    },
    {
      id: 'c4-phy-2',
      game: 'formula_sprint',
      subject: 'physics',
      question: 'RMS value of an alternating current with peak value I₀:',
      options: ['I₀ / 2', 'I₀ / √2', '√2 × I₀', 'I₀ / π'],
      correctIndex: 1,
      explanation: 'For sinusoidal AC, I_rms = I₀ / √2 ≈ 0.707 I₀.',
      translations: {
        si: {
          question: 'I₀ උපරිම අගයක් ඇති ප්‍රත්‍යාවර්ත ධාරාවක වර්ග මධ්‍යන්‍ය මූල (RMS) අගය:',
          options: ['I₀ / 2', 'I₀ / √2', '√2 × I₀', 'I₀ / π'],
          explanation: 'සයිනාකාර AC ධාරාවක I_rms = I₀ / √2 වේ.',
        },
        en: {
          question: 'RMS value of an alternating current with peak value I₀:',
          options: ['I₀ / 2', 'I₀ / √2', '√2 × I₀', 'I₀ / π'],
          explanation: 'For sinusoidal AC, I_rms = I₀ / √2 ≈ 0.707 I₀.',
        },
        ta: {
          question: 'I₀ பெரும மதிப்பு கொண்ட மாறுதிசை மின்னோட்டத்தின் RMS மதிப்பு:',
          options: ['I₀ / 2', 'I₀ / √2', '√2 × I₀', 'I₀ / π'],
          explanation: 'I_rms = I₀ / √2 ஆகும்.',
        },
      },
    },
    {
      id: 'c4-org-1',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Friedel-Crafts Alkylation of Benzene with CH₃Cl requires catalyst:',
      options: ['Anhydrous AlCl₃', 'Conc. H₂SO₄', 'NaOH (aq)', 'Pt / H₂'],
      correctIndex: 0,
      explanation: 'Anhydrous AlCl₃ acts as a Lewis acid to generate the CH₃⁺ electrophile.',
      translations: {
        si: {
          question: 'බෙන්සීන් CH₃Cl සමඟ ෆ්‍රීඩෙල්-ක්‍රාෆ්ට්ස් ඇල්කයිලීකරණය සඳහා අවශ්‍ය උත්ප්‍රේරකය:',
          options: ['නිර්ජලීය AlCl₃', 'සාන්ද්‍ර H₂SO₄', 'ජලීය NaOH', 'Pt / H₂'],
          explanation: 'නිර්ජලීය AlCl₃ ලුවිස් අම්ලයක් ලෙස ක්‍රියා කර CH₃⁺ ඉලෙක්ට්‍රොෆයිලය සාදයි.',
        },
        en: {
          question: 'Friedel-Crafts Alkylation of Benzene with CH₃Cl requires catalyst:',
          options: ['Anhydrous AlCl₃', 'Conc. H₂SO₄', 'NaOH (aq)', 'Pt / H₂'],
          explanation: 'Anhydrous AlCl₃ acts as a Lewis acid to generate the CH₃⁺ electrophile.',
        },
        ta: {
          question: 'பென்சீனின் ஃபிரீடல்-கிராஃப்ட்ஸ் அல்கைலேற்றத்திற்கு (CH₃Cl உடன்) தேவைப்படும் வினையூக்கி:',
          options: ['நீரற்ற AlCl₃', 'செறி. H₂SO₄', 'நீர் NaOH', 'Pt / H₂'],
          explanation: 'நீரற்ற AlCl₃ லூயிஸ் அமிலமாக செயல்பட்டு CH₃⁺ எலக்ட்ரான்கவர்பொருளை உருவாக்குகிறது.',
        },
      },
    },
    {
      id: 'c4-org-2',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Dehydration of Ethanol (CH₃CH₂OH) → Ethene (CH₂=CH₂) uses:',
      options: ['Conc. H₂SO₄ at 170°C', 'Dilute HCl at 25°C', 'NaOH / EtOH', 'K₂Cr₂O₇ / H⁺'],
      correctIndex: 0,
      explanation: 'Excess Conc. H₂SO₄ at 170°C (or Al₂O₃ at 350°C) dehydrates ethanol to ethene.',
      translations: {
        si: {
          question: 'එතනෝල් (CH₃CH₂OH) විජලනය කර එතීන් (CH₂=CH₂) ලබා ගැනීමට යොදන්නේ:',
          options: ['සාන්ද්‍ර H₂SO₄, 170°C', 'තනුක HCl, 25°C', 'NaOH / EtOH', 'K₂Cr₂O₇ / H⁺'],
          explanation: '170°C දී වැඩිපුර සාන්ද්‍ර H₂SO₄ මගින් එතනෝල් එතීන් බවට විජලනය කරයි.',
        },
        en: {
          question: 'Dehydration of Ethanol (CH₃CH₂OH) → Ethene (CH₂=CH₂) uses:',
          options: ['Conc. H₂SO₄ at 170°C', 'Dilute HCl at 25°C', 'NaOH / EtOH', 'K₂Cr₂O₇ / H⁺'],
          explanation: 'Excess Conc. H₂SO₄ at 170°C (or Al₂O₃ at 350°C) dehydrates ethanol to ethene.',
        },
        ta: {
          question: 'எத்தனால் (CH₃CH₂OH) ஐ நீர்நீக்கம் செய்து எத்தீன் (CH₂=CH₂) பெற பயன்படுவது:',
          options: ['செறி. H₂SO₄, 170°C', 'நீர்த்த HCl, 25°C', 'NaOH / EtOH', 'K₂Cr₂O₇ / H⁺'],
          explanation: '170°C இல் செறிந்த H₂SO₄ எத்தனாலை எத்தீனாக நீர்நீக்கம் செய்கிறது.',
        },
      },
    },
    {
      id: 'c4-org-3',
      game: 'organic_match',
      subject: 'chemistry',
      question: 'Phenol reacts with Bromine water (Br₂/H₂O) at room temperature to give:',
      options: ['White ppt of 2,4,6-tribromophenol', 'No reaction', 'Yellow ppt', 'Bromobenzene only'],
      correctIndex: 0,
      explanation: 'The strongly activating -OH group causes rapid trisubstitution forming white 2,4,6-tribromophenol↓.',
      translations: {
        si: {
          question: 'ෆීනෝල් කාමර උෂ්ණත්වයේදී බ්‍රෝමීන් ජලය (Br₂/H₂O) සමඟ ප්‍රතික්‍රියා කර ලබා දෙන්නේ:',
          options: ['2,4,6-ට්‍රයිබ්‍රෝමොෆීනෝල් සුදු අවක්ෂේපය', 'ප්‍රතික්‍රියාවක් නොමැත', 'කහ අවක්ෂේපයක්', 'බ්‍රෝමොබෙන්සීන් පමණි'],
          explanation: '-OH කාණ්ඩය ප්‍රබල සක්‍රියකාරකයක් බැවින් සුදු පැහැති 2,4,6-ට්‍රයිබ්‍රෝමොෆීනෝල්↓ සාදයි.',
        },
        en: {
          question: 'Phenol reacts with Bromine water (Br₂/H₂O) at room temperature to give:',
          options: ['White ppt of 2,4,6-tribromophenol', 'No reaction', 'Yellow ppt', 'Bromobenzene only'],
          explanation: 'The strongly activating -OH group causes rapid trisubstitution forming white 2,4,6-tribromophenol↓.',
        },
        ta: {
          question: 'பீனால் அறை வெப்பநிலையில் புரோமின் நீருடன் (Br₂/H₂O) வினைபுரிந்து தருவது:',
          options: ['2,4,6-டிரைபுரோமோபீனால் வெள்ளை வீழ்படிவு', 'வினை இல்லை', 'மஞ்சள் வீழ்படிவு', 'புரோமோபென்சீன் மட்டும்'],
          explanation: 'பீனால் புரோமின் நீருடன் வெள்ளை நிற 2,4,6-டிரைபுரோமோபீனால் வீழ்படிவைத் தருகிறது.',
        },
      },
    },
    {
      id: 'c4-tf-1',
      game: 'true_false',
      subject: 'bio',
      question: 'ADH (Antidiuretic Hormone) increases water permeability of kidney collecting ducts.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! ADH inserts aquaporins into collecting duct walls, increasing water reabsorption.',
      translations: {
        si: {
          question: 'ADH (ප්‍රතිමූත්‍රක හෝමෝනය) වෘක්කාණුවේ සංග්‍රාහක ප්‍රණාලයේ ජල පාරගම්‍යතාව වැඩි කරයි.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! ADH මගින් ඇක්වාපොරීන් නාලිකා ඇතුළු කර ජලය ප්‍රතිශෝෂණය වැඩි කරයි.',
        },
        en: {
          question: 'ADH (Antidiuretic Hormone) increases water permeability of kidney collecting ducts.',
          options: ['True', 'False'],
          explanation: 'True! ADH inserts aquaporins into collecting duct walls, increasing water reabsorption.',
        },
        ta: {
          question: 'ADH ஹார்மோன் சிறுநீரக சேகரிக்கும் நாளங்களின் நீர் ஊடுருவும் திறனை அதிகரிக்கிறது.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! ADH நீர் மீள உறிஞ்சப்படுவதை அதிகரிக்கிறது.',
        },
      },
    },
    {
      id: 'c4-tf-2',
      game: 'true_false',
      subject: 'physics',
      question: 'Kirchhoff’s First Law (Junction Rule) is a consequence of conservation of electric charge.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'True! Total current entering a junction equals total current leaving due to charge conservation.',
      translations: {
        si: {
          question: 'කර්චොෆ්ගේ පළමු නියමය (සන්ධි නියමය) විද්‍යුත් ආරෝපණ සංස්ථිති නියමයේ ප්‍රතිඵලයකි.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'සත්‍යයි! සන්ධියකට ඇතුළු වන මුළු ධාරාව පිටවන මුළු ධාරාවට සමාන වේ.',
        },
        en: {
          question: 'Kirchhoff’s First Law (Junction Rule) is a consequence of conservation of electric charge.',
          options: ['True', 'False'],
          explanation: 'True! Total current entering a junction equals total current leaving due to charge conservation.',
        },
        ta: {
          question: 'கிர்ச்சாஃப் முதல் விதி (சந்தி விதி) மின்னூட்ட அழிவின்மை விதியின் விளைவாகும்.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'சரி! சந்திக்குள் நுழையும் மொத்த மின்னோட்டம் வெளியேறும் மின்னோட்டத்திற்கு சமம்.',
        },
      },
    },
    {
      id: 'c4-tf-3',
      game: 'true_false',
      subject: 'bio',
      question: 'Xylem vessels transport sucrose bidirectionally from leaves to roots and buds.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'False! Phloem sieve tubes transport sucrose bidirectionally; xylem transports water and minerals upward.',
      translations: {
        si: {
          question: 'ශෛලම වාහිනී මගින් සුක්‍රෝස් පත්‍රවල සිට මුල් සහ අංකුර දක්වා දෙදිශාවටම පරිවහනය කෙරේ.',
          options: ['සත්‍යයි (True)', 'අසත්‍යයි (False)'],
          explanation: 'අසත්‍යයි! සුක්‍රෝස් දෙදිශාවට පරිවහනය කරන්නේ ප්ලෝයම මගිනි; ශෛලම මගින් ජලය හා ඛනිජ ඉහළට පරිවහනය කෙරේ.',
        },
        en: {
          question: 'Xylem vessels transport sucrose bidirectionally from leaves to roots and buds.',
          options: ['True', 'False'],
          explanation: 'False! Phloem sieve tubes transport sucrose bidirectionally; xylem transports water and minerals upward.',
        },
        ta: {
          question: 'சைலம் குழாய்கள் சுக்ரோஸை இலைகளிலிருந்து வேர்களுக்கு இரு திசைகளிலும் கடத்துகின்றன.',
          options: ['சரி (True)', 'தவறு (False)'],
          explanation: 'தவறு! ஃபுளோயம் (Phloem) சுக்ரோஸை கடத்துகிறது; சைலம் நீர் மற்றும் கனிமங்களை மட்டுமே கடத்தும்.',
        },
      },
    },
  ],
];

export function getBuiltInCycleQuestions(cycleId: number): CustomGameQuestion[] {
  const idx = Math.abs(cycleId) % ROTATING_QUESTION_SETS.length;
  return ROTATING_QUESTION_SETS[idx];
}
