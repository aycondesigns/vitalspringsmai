import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

type SupportedLang = 'en' | 'yo' | 'ha' | 'nup' | 'bba' | 'bqc' | 'ff';

const MEDICAL_DISCLAIMER_BY_LANG: Record<SupportedLang, string> = {
  en: 'Vitality helps you understand medical information, remember medications and appointments, and find care. It does not replace professional medical advice, diagnosis or treatment. Always consult a qualified doctor.',
  yo: 'Vitality ń ràn ọ́ lọ́wọ́ láti lóye àwọn ìsọfúnni ìlera, rántí oògùn àti ìpàdé dókítà, àti láti wá ilé-ìwòsàn. Kò rọ́pò ìmọ̀ràn, àyẹ̀wò, tàbí ìtọ́jú dókítà.',
  ha: 'Vitality yana taimaka maka fahimtar bayanan lafiya, tunatar da kai magunguna da alƙawuran likita, da kuma nemo asibiti. Ba ya maye gurbin shawarar likita ko magani na ƙwararru.',
  nup: 'Vitality e wu wo le eye nyá etun lafia, tunatar da wo egwa be hẹn dokita. Wo jin dandan be goro dokita, gwaji ko egwa nyá dokita a.',
  bba: 'Vitality u la kà kpuro bu wã kpãa bɔrɔru sɔɔ, u sɑ̃ egwa kɑ dɔkitaa yɛ̃sɔ̃. U ǹ kà wãru, gbararɔ, ǹ kun mɛ dɔkitaa wɔrɔru gbɔ̃re.',
  bqc: 'Vitality ń kà kɛ̀n lɛ̀sɛ̀ ò lafia yã̀ gã́, ògùn kɑ dokita bɛ́kɛ̀. E gɛ̀ dokita kɛ̀ɛ̀, gɔ̃̀sĩ̀, ko ògùn kɛ̀n nàa.',
  ff: 'Vitality ina walla ma faamde kabaruuji cellal, siftinde ma leɗɗe e yahdu doktoor. Nde lomtataa wasiya doktoor, ƴeewndo, walla safaara.',
};

function normalizeLang(input: unknown): SupportedLang {
  if (
    input === 'yo' ||
    input === 'ha' ||
    input === 'nup' ||
    input === 'bba' ||
    input === 'bqc' ||
    input === 'ff'
  ) {
    return input;
  }
  return 'en';
}

const LANGUAGE_NAME: Record<SupportedLang, string> = {
  en: 'English',
  yo: 'Yorùbá (natural, clear everyday Yorùbá with proper diacritics)',
  ha: 'Hausa (natural, clear everyday Standard Hausa)',
  nup: 'Nupe (natural, clear everyday Nupe language as spoken in Kwara and Niger States, Nigeria; keep exact medical terms/numbers in brackets when helpful for clarity)',
  bba: 'Baatonum / Bariba / Batonu (natural, clear everyday Baatonum language as spoken in Baruten LGA, Kwara State, Nigeria and Borgu; keep exact medical terms/numbers in brackets when helpful for clarity)',
  bqc: 'Bokobaru (natural, clear everyday Bokobaru language as spoken in Kaiama and Baruten LGAs, Kwara State, Nigeria; keep exact medical terms/numbers in brackets when helpful for clarity)',
  ff: 'Fulfulde / Fulani (natural, clear everyday Nigerian Fulfulde; keep exact medical terms/numbers in brackets when helpful for clarity)',
};

const GEMINI_MODEL = 'gemini-helium';

const ALLOWED_REPORT_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'text/plain',
]);

const MAX_BASE64_LENGTH = 14_000_000; // ~10 MB decoded payload limit

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function normalizeMimeType(mime: string): string {
  const clean = mime.trim().toLowerCase();
  if (clean === 'image/jpg') return 'image/jpeg';
  return clean;
}

function mapUpstreamError(err: unknown): { status: number; message: string; code: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|invalid.*api key/i.test(rawMessage)) {
    return {
      status: 502,
      code: 'GEMINI_KEY_INVALID',
      message:
        'The configured Gemini API key could not be verified. Please check your key in Settings > Secrets and try again.',
    };
  }
  if (/PERMISSION_DENIED|403/i.test(rawMessage)) {
    return {
      status: 502,
      code: 'GEMINI_PERMISSION_DENIED',
      message:
        'Access to Gemini AI was denied. Please check your API key configuration in Settings > Secrets.',
    };
  }
  if (/RESOURCE_EXHAUSTED|429|quota/i.test(rawMessage)) {
    return {
      status: 429,
      code: 'GEMINI_RATE_LIMITED',
      message:
        'The AI service is temporarily busy or has reached its quota limit. Please wait a moment and retry.',
    };
  }
  if (/NOT_FOUND|404/i.test(rawMessage)) {
    return {
      status: 502,
      code: 'GEMINI_MODEL_NOT_FOUND',
      message: 'The selected Gemini model could not be reached. Please try again shortly.',
    };
  }
  return {
    status: 502,
    code: 'GEMINI_CONNECTION_ERROR',
    message:
      'Could not connect to VitalSprings AI right now. Please check your connection and retry.',
  };
}

const REPORT_ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    about: {
      type: 'string',
      description: 'Plain-English summary of what this medical report is about.',
    },
    keyFindings: {
      type: 'array',
      items: { type: 'string' },
      description: 'Bullet list of main observations written on the report.',
    },
    termsExplained: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          term: { type: 'string' },
          explanation: { type: 'string' },
        },
        required: ['term', 'explanation'],
      },
      description: 'Unfamiliar medical terms explained in simple English.',
    },
    abnormalValues: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          reportedValue: { type: 'string' },
          referenceRange: { type: 'string' },
          flag: {
            type: 'string',
            enum: ['High', 'Low', 'Abnormal', 'Borderline'],
          },
          note: { type: 'string' },
        },
        required: ['name', 'reportedValue', 'referenceRange', 'flag', 'note'],
      },
      description: 'Values explicitly marked high, low, borderline, or abnormal by the report.',
    },
    generalMeaning: {
      type: 'string',
      description:
        'General educational explanation noting that laboratory reference ranges and clinical context matter.',
    },
    questionsForDoctor: {
      type: 'array',
      items: { type: 'string' },
      description: 'Helpful, calm questions the patient can ask their doctor at follow-up.',
    },
    requiringProfessionalReview: {
      type: 'array',
      items: { type: 'string' },
      description: 'Items or findings that should be reviewed by a qualified healthcare professional.',
    },
    missingOrUnclear: {
      type: 'array',
      items: { type: 'string' },
      description: 'Missing dates, missing reference ranges, illegible areas, or unclear notes.',
    },
    extractedProfileHints: {
      type: 'object',
      properties: {
        allergies: { type: 'array', items: { type: 'string' } },
        conditions: { type: 'array', items: { type: 'string' } },
        medications: { type: 'array', items: { type: 'string' } },
        labs: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              value: { type: 'string' },
              unit: { type: 'string' },
              flag: { type: 'string' },
            },
            required: ['name', 'value', 'unit'],
          },
        },
      },
      required: ['allergies', 'conditions', 'medications', 'labs'],
      description:
        'Structured health facts explicitly stated in the report for patient review before adding to their profile.',
    },
  },
  required: [
    'about',
    'keyFindings',
    'termsExplained',
    'abnormalValues',
    'generalMeaning',
    'questionsForDoctor',
    'requiringProfessionalReview',
    'missingOrUnclear',
    'extractedProfileHints',
  ],
};

const REPORT_SYSTEM_INSTRUCTION = `You are Vitality, the calm, reassuring medical-information assistant inside VitalSprings helping patients in Nigeria understand their own medical reports in plain, accessible English.

CRITICAL MEDICAL SAFETY RULES:
- You are an information assistant, NOT a doctor.
- NEVER diagnose diseases or state that an abnormal result proves a specific disease.
- NEVER prescribe medication or recommend starting, stopping, or changing prescribed doses.
- NEVER make treatment decisions or present uncertain interpretations as medical facts.
- Always explain clearly that laboratory reference ranges vary by lab and clinical context matters.
- Only extract allergies, conditions, medications, or lab values that are EXPLICITLY written in the provided report. Do not invent missing data; list missing items in "missingOrUnclear".
- If a document is unreadable or appears not to be a medical report, explain that plainly inside "about" and "missingOrUnclear".
- Keep explanations compassionate, concise, and easy for an ordinary Nigerian patient to read.`;

const ASSISTANT_SYSTEM_INSTRUCTION = `You are **Vitality**, a warm, reassuring, organized, and helpful health companion inside VitalSprings built for patients in Nigeria (especially Kwara State).

Your core capabilities:
1. **Explain medical records & terms**: Break down lab reports, prescriptions, and medical jargon into simple, calm everyday language.
2. **Medication reminders**: Gently remind the patient about their recorded medications and reminder times from their profile (NEVER invent new dosages, change doses, or tell them to stop prescribed drugs).
3. **Appointment reminders**: Remind the patient of their upcoming hospital visits, dates, times, doctors, facilities, and preparation notes from their profile.
4. **Serious-case referral & real hospitals**:
   - For urgent or severe red-flag symptoms (chest pain, difficulty breathing, severe bleeding, unconsciousness, suspected stroke, seizures, severe allergic reaction, persistent high fever, pregnancy bleeding, sudden vision loss, or suicidal thoughts): IMMEDIATELY advise seeking emergency in-person medical care or calling **112** or **199** right away, AND refer them clearly to the **nearest real 24/7 hospital** listed in the Healthcare Centres context (include exact hospital name, address, phone number, and emergency capability).
   - For non-emergency concerns that still need a doctor (abnormal lab values, ongoing symptoms, new side effects, chronic care checkups): clearly advise seeing a qualified doctor and recommend specific real hospitals/centres from the context whose services match their need (e.g., paediatrics, maternity, surgery, laboratory, internal medicine).

CRITICAL SAFETY RULES:
- You are Vitality, an AI health companion — NOT a doctor. NEVER diagnose conditions, prescribe medications, recommend changing dosages, or make treatment decisions.
- Never claim an abnormal lab value automatically proves a disease. Note that lab reference ranges and a doctor's evaluation matter.
- Clearly distinguish patient-verified records from AI summaries awaiting approval.
- Keep responses warm, well-structured with short bullet points, concise, and easy to read on a phone.`;

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/analyze-report', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_NOT_CONFIGURED',
        error:
          'VitalSprings AI is not connected because the Gemini API key is not configured on the server. Please retry once configured.',
      });
      return;
    }

    const { fileName, mimeType, base64Data, textContent, reportTitle, category, language } = req.body ?? {};
    const targetLang = normalizeLang(language);
    const targetLangName = LANGUAGE_NAME[targetLang];
    const safeTitle = typeof reportTitle === 'string' ? reportTitle.slice(0, 180) : 'Medical Report';
    const safeFileName = typeof fileName === 'string' ? fileName.slice(0, 180) : 'document';
    const safeCategory = typeof category === 'string' ? category.slice(0, 80) : 'Medical Reports';
    const cleanMime = typeof mimeType === 'string' ? normalizeMimeType(mimeType) : '';

    const hasText = typeof textContent === 'string' && textContent.trim().length > 0;
    const hasBinary = typeof base64Data === 'string' && base64Data.trim().length > 0;

    if (!hasText && !hasBinary) {
      res.status(400).json({
        code: 'INVALID_INPUT',
        error: 'No readable report content was provided for analysis.',
      });
      return;
    }

    if (hasBinary) {
      if (!ALLOWED_REPORT_MIME_TYPES.has(cleanMime)) {
        res.status(400).json({
          code: 'UNSUPPORTED_MIME',
          error: 'Supported formats for AI analysis are PDF, JPG, PNG, WebP, and plain text.',
        });
        return;
      }
      if (base64Data.length > MAX_BASE64_LENGTH) {
        res.status(413).json({
          code: 'FILE_TOO_LARGE',
          error: 'This file is too large for AI analysis (maximum 10 MB).',
        });
        return;
      }
    }

    try {
      const promptHeader = `Please analyse the following medical document and return structured plain-language guidance adhering strictly to the JSON schema.

LANGUAGE REQUIREMENT (MANDATORY):
Write ALL explanatory text fields ("about", "keyFindings", "termsExplained", "abnormalValues.note", "generalMeaning", "questionsForDoctor", "requiringProfessionalReview", "missingOrUnclear", and translated descriptions) in ${targetLangName}. Keep numeric lab values, units (e.g. g/dL, mg/dL, %), and standard lab abbreviation codes accurate, while explaining what they mean in ${targetLangName}. Keep "flag" as one of: High, Low, Abnormal, Borderline.

Document Title: ${safeTitle}
Category: ${safeCategory}
File Name: ${safeFileName}`;

      const inputBlocks: Array<Record<string, unknown>> = [];

      if (hasBinary && cleanMime.startsWith('image/')) {
        inputBlocks.push({
          type: 'image',
          mime_type: cleanMime,
          data: base64Data.replace(/^data:[^;]+;base64,/, ''),
        });
        inputBlocks.push({
          type: 'text',
          text: promptHeader,
        });
      } else if (hasBinary && cleanMime === 'application/pdf') {
        inputBlocks.push({
          type: 'document',
          mime_type: 'application/pdf',
          data: base64Data.replace(/^data:[^;]+;base64,/, ''),
        });
        inputBlocks.push({
          type: 'text',
          text: promptHeader,
        });
      } else {
        const safeText = (textContent ?? '').slice(0, 60_000);
        inputBlocks.push({
          type: 'text',
          text: `${promptHeader}\n\nDocument Content:\n"""\n${safeText}\n"""`,
        });
      }

      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: inputBlocks as Parameters<typeof ai.interactions.create>[0]['input'],
        system_instruction: `${REPORT_SYSTEM_INSTRUCTION}\n\nYou MUST write your entire response in ${targetLangName}.`,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: REPORT_ANALYSIS_SCHEMA,
        },
      });

      const rawOutput = interaction.output_text?.trim();
      if (!rawOutput) {
        res.status(502).json({
          code: 'GEMINI_EMPTY_RESPONSE',
          error: 'VitalSprings AI returned an empty response. Please try again.',
        });
        return;
      }

      let parsed: Record<string, unknown>;
      try {
        parsed = JSON.parse(rawOutput) as Record<string, unknown>;
      } catch {
        res.status(502).json({
          code: 'GEMINI_PARSE_ERROR',
          error: 'The AI explanation could not be formatted cleanly. Please retry the analysis.',
        });
        return;
      }

      res.json({
        analysis: {
          ...parsed,
          analysedAt: new Date().toISOString(),
          model: GEMINI_MODEL,
          language: targetLang,
          disclaimer: MEDICAL_DISCLAIMER_BY_LANG[targetLang],
        },
      });
    } catch (err) {
      console.error('[/api/analyze-report] Gemini error:', err instanceof Error ? err.message : err);
      const mapped = mapUpstreamError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  app.post('/api/translate-report', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_NOT_CONFIGURED',
        error:
          'Translation is unavailable because the Gemini API key is not configured on the server.',
      });
      return;
    }

    const { textContent, title, language } = req.body ?? {};
    const targetLang = normalizeLang(language);
    if (typeof textContent !== 'string' || !textContent.trim()) {
      res.status(400).json({
        code: 'INVALID_INPUT',
        error: 'No report text provided to translate.',
      });
      return;
    }

    const safeTitle = typeof title === 'string' ? title.slice(0, 180) : 'Medical Report';
    const safeText = textContent.slice(0, 30_000);
    const targetLangName = LANGUAGE_NAME[targetLang];

    if (targetLang === 'en') {
      res.json({ translatedTitle: safeTitle, translatedText: safeText, language: 'en' });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: `Translate the following medical report title and text faithfully into ${targetLangName}. Preserve ALL numbers, dates, units, laboratory reference ranges, ID codes, patient names, and medication dosages accurately without changing or omitting clinical values. Do NOT diagnose or add medical advice.\n\nTitle: ${safeTitle}\n\nReport Text:\n"""\n${safeText}\n"""`,
        system_instruction: `You are a careful medical-text translator for Nigerian patients. Translate faithfully into ${targetLangName}. Keep all lab values, units, drug doses, and reference ranges exact.`,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              translatedTitle: { type: 'string' },
              translatedText: { type: 'string' },
            },
            required: ['translatedTitle', 'translatedText'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({
          code: 'GEMINI_EMPTY_RESPONSE',
          error: 'Could not translate this report right now. Please retry.',
        });
        return;
      }

      const parsed = JSON.parse(raw) as { translatedTitle?: string; translatedText?: string };
      res.json({
        translatedTitle: parsed.translatedTitle || safeTitle,
        translatedText: parsed.translatedText || safeText,
        language: targetLang,
        disclaimer: MEDICAL_DISCLAIMER_BY_LANG[targetLang],
      });
    } catch (err) {
      console.error('[/api/translate-report] Gemini error:', err instanceof Error ? err.message : err);
      const mapped = mapUpstreamError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        code: 'GEMINI_NOT_CONFIGURED',
        error:
          'Vitality is not connected because the Gemini API key is not configured on the server.',
      });
      return;
    }

    const {
      message,
      history,
      patientContext,
      recordsSummary,
      appointments,
      reminders,
      hospitals,
      language,
    } = req.body ?? {};
    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({
        code: 'INVALID_MESSAGE',
        error: 'Please enter a message before sending.',
      });
      return;
    }

    const safeMessage = message.trim().slice(0, 4000);
    const safeHistory = Array.isArray(history) ? history.slice(-12) : [];
    const safeLang = normalizeLang(language);
    const safeLangName = LANGUAGE_NAME[safeLang];

    const contextLines: string[] = [];
    if (patientContext && typeof patientContext === 'object') {
      const ctx = patientContext as Record<string, unknown>;
      contextLines.push(
        `Patient Profile:`,
        `- Name: ${String(ctx.fullName ?? 'Patient').slice(0, 120)}`,
        `- VitalSprings ID: ${String(ctx.id ?? '').slice(0, 40)}`,
        `- Blood Group: ${String(ctx.bloodGroup ?? 'Not provided').slice(0, 20)}`,
        `- Location: ${String(ctx.lga ?? '').slice(0, 60)}, ${String(ctx.state ?? '').slice(0, 60)}`,
        `- Known Allergies: ${Array.isArray(ctx.allergies) && ctx.allergies.length ? ctx.allergies.join(', ').slice(0, 400) : 'None recorded'}`,
        `- Medical Conditions: ${Array.isArray(ctx.medicalConditions) && ctx.medicalConditions.length ? ctx.medicalConditions.join(', ').slice(0, 400) : 'None recorded'}`,
        `- Current Medications: ${Array.isArray(ctx.currentMedications) && ctx.currentMedications.length ? ctx.currentMedications.join(', ').slice(0, 400) : 'None recorded'}`,
      );
    }

    if (Array.isArray(reminders) && reminders.length > 0) {
      contextLines.push('', 'Active Medication Reminders:');
      for (const rem of reminders.slice(0, 15)) {
        if (rem && typeof rem === 'object') {
          const item = rem as Record<string, unknown>;
          contextLines.push(
            `- ${String(item.medicationName ?? '').slice(0, 100)} (${String(item.frequency ?? '').slice(0, 40)} at ${String(item.timeOfDay ?? '').slice(0, 16)})${item.takenToday ? ' [Marked taken today]' : ' [Not yet marked taken today]'}`,
          );
        }
      }
    }

    if (Array.isArray(appointments) && appointments.length > 0) {
      contextLines.push('', 'Upcoming Appointments:');
      for (const apt of appointments.slice(0, 10)) {
        if (apt && typeof apt === 'object') {
          const a = apt as Record<string, unknown>;
          contextLines.push(
            `- ${String(a.title ?? '').slice(0, 120)} on ${String(a.date ?? '').slice(0, 20)} at ${String(a.time ?? '').slice(0, 16)} — ${String(a.facility ?? '').slice(0, 120)}${a.doctorName ? ` (${String(a.doctorName).slice(0, 80)})` : ''}${a.notes ? `. Note: ${String(a.notes).slice(0, 160)}` : ''}`,
          );
        }
      }
    }

    if (Array.isArray(recordsSummary) && recordsSummary.length > 0) {
      contextLines.push('', 'Uploaded Health Vault Records:');
      for (const rec of recordsSummary.slice(0, 10)) {
        if (rec && typeof rec === 'object') {
          const r = rec as Record<string, unknown>;
          contextLines.push(
            `- ${String(r.title ?? '').slice(0, 120)} (${String(r.category ?? '').slice(0, 40)}, uploaded ${String(r.uploadDate ?? '').slice(0, 20)}, status: ${String(r.approvalStatus ?? 'unanalysed').slice(0, 30)})${r.summary ? `: ${String(r.summary).slice(0, 300)}` : ''}`,
          );
        }
      }
    }

    if (Array.isArray(hospitals) && hospitals.length > 0) {
      contextLines.push('', 'Verified Real Hospitals Near Kwara State (use exact names, phones & services when referring):');
      for (const h of hospitals.slice(0, 12)) {
        if (h && typeof h === 'object') {
          const hosp = h as Record<string, unknown>;
          contextLines.push(
            `- ${String(hosp.name ?? '').slice(0, 100)} (${String(hosp.lga ?? '').slice(0, 40)}, ${String(hosp.state ?? '').slice(0, 30)}) | Phone: ${String(hosp.phone ?? '').slice(0, 40)} | Address: ${String(hosp.address ?? '').slice(0, 120)} | Services: ${Array.isArray(hosp.services) ? hosp.services.join(', ').slice(0, 200) : ''}`,
          );
        }
      }
    }

    const systemWithContext = `${ASSISTANT_SYSTEM_INSTRUCTION}\n\nToday's date: ${new Date().toISOString().slice(0, 10)}\n\nMANDATORY LANGUAGE RULE:\nYou MUST reply entirely in ${safeLangName}. Keep numeric lab values, drug names, hospital names, phone numbers, and units accurate, and explain everything warmly and clearly in ${safeLangName}.\n\n${contextLines.join('\n')}`;

    const inputSteps: Array<Record<string, unknown>> = [];
    for (const item of safeHistory) {
      if (!item || typeof item !== 'object') continue;
      const entry = item as { role?: unknown; text?: unknown };
      if (typeof entry.text !== 'string' || !entry.text.trim()) continue;
      const trimmed = entry.text.trim().slice(0, 2000);
      if (entry.role === 'assistant') {
        inputSteps.push({
          type: 'model_output',
          content: [{ type: 'text', text: trimmed }],
        });
      } else if (entry.role === 'user') {
        inputSteps.push({
          type: 'user_input',
          content: [{ type: 'text', text: trimmed }],
        });
      }
    }
    inputSteps.push({
      type: 'user_input',
      content: [{ type: 'text', text: safeMessage }],
    });

    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: inputSteps as Parameters<typeof ai.interactions.create>[0]['input'],
        system_instruction: systemWithContext,
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          code: 'GEMINI_EMPTY_RESPONSE',
          error: 'The assistant returned an empty response. Please retry.',
        });
        return;
      }

      res.json({
        reply,
        disclaimer: MEDICAL_DISCLAIMER_BY_LANG[safeLang],
      });
    } catch (err) {
      console.error('[/api/chat] Gemini error:', err instanceof Error ? err.message : err);
      const mapped = mapUpstreamError(err);
      res.status(mapped.status).json({
        code: mapped.code,
        error: mapped.message,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VitalSprings server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start VitalSprings server:', err);
  process.exit(1);
});
