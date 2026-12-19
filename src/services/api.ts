import {
  AiReportAnalysis,
  AppLanguage,
  Appointment,
  ChatMessage,
  MedicalRecord,
  MedicationReminder,
  Patient,
} from '../types/models';
import { HEALTHCARE_CENTRES } from '../data/seedData';

export interface ApiError extends Error {
  code?: string;
  status?: number;
}

async function parseErrorResponse(res: Response, fallback: string): Promise<ApiError> {
  const error: ApiError = new Error(fallback);
  error.status = res.status;
  try {
    const data = (await res.json()) as { error?: string; code?: string };
    if (data?.error) error.message = data.error;
    if (data?.code) error.code = data.code;
  } catch {
    // Keep fallback error message
  }
  return error;
}

export async function checkAiHealth(): Promise<{ status: string; aiConfigured: boolean }> {
  const res = await fetch('/api/health');
  if (!res.ok) throw await parseErrorResponse(res, 'Could not reach VitalSprings server.');
  return (await res.json()) as { status: string; aiConfigured: boolean };
}

export async function requestReportAnalysis(payload: {
  fileName: string;
  mimeType: string;
  base64Data?: string;
  textContent?: string;
  reportTitle: string;
  category: string;
  language?: string;
}): Promise<AiReportAnalysis> {
  const res = await fetch('/api/analyze-report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw await parseErrorResponse(
      res,
      'Could not connect to Vitality to analyse this report. Please retry.',
    );
  }
  const data = (await res.json()) as { analysis?: AiReportAnalysis };
  if (!data?.analysis) {
    throw new Error('Vitality did not return a structured explanation. Please retry.');
  }
  return data.analysis;
}

export async function requestReportTranslation(payload: {
  title: string;
  textContent: string;
  language: AppLanguage;
}): Promise<{ translatedTitle: string; translatedText: string; language: string }> {
  const res = await fetch('/api/translate-report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw await parseErrorResponse(
      res,
      'Could not translate this medical report right now. Please retry.',
    );
  }
  return (await res.json()) as {
    translatedTitle: string;
    translatedText: string;
    language: string;
  };
}

export async function requestAssistantChat(payload: {
  message: string;
  history: ChatMessage[];
  patient: Patient;
  records: MedicalRecord[];
  appointments?: Appointment[];
  reminders?: MedicationReminder[];
  language: string;
}): Promise<{ reply: string; disclaimer: string }> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: payload.message,
      history: payload.history
        .filter((m) => !m.error)
        .slice(-10)
        .map((m) => ({ role: m.role, text: m.text })),
      patientContext: {
        id: payload.patient.id,
        fullName: payload.patient.fullName,
        bloodGroup: payload.patient.bloodGroup,
        state: payload.patient.state,
        lga: payload.patient.lga,
        allergies: payload.patient.allergies,
        medicalConditions: payload.patient.medicalConditions,
        currentMedications: payload.patient.currentMedications,
      },
      recordsSummary: payload.records.slice(0, 10).map((r) => ({
        title: r.title,
        category: r.category,
        uploadDate: r.reportDate,
        approvalStatus: r.approvalStatus,
        summary: r.aiSummary?.about,
      })),
      appointments: (payload.appointments ?? [])
        .filter((a) => a.status === 'upcoming')
        .slice(0, 10)
        .map((a) => ({
          title: a.title,
          facility: a.facility,
          doctorName: a.doctorName,
          date: a.date,
          time: a.time,
          notes: a.notes,
        })),
      reminders: (payload.reminders ?? []).filter((r) => r.enabled).slice(0, 15).map((r) => ({
        medicationName: r.medicationName,
        dosageNote: r.dosageNote,
        timeOfDay: r.timeOfDay,
        frequency: r.frequency,
        takenToday: r.takenToday,
      })),
      hospitals: HEALTHCARE_CENTRES.map((h) => ({
        name: h.name,
        lga: h.lga,
        state: h.state,
        phone: h.phone,
        address: h.address,
        services: h.services.slice(0, 6),
      })),
      language: payload.language,
    }),
  });

  if (!res.ok) {
    throw await parseErrorResponse(
      res,
      'Could not reach Vitality right now. Please try again.',
    );
  }

  return (await res.json()) as { reply: string; disclaimer: string };
}
