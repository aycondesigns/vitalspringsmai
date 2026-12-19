import {
  AccessLog,
  AppLanguage,
  Appointment,
  AuthSession,
  DemoAccountCredential,
  HealthcareWorker,
  MedicalRecord,
  MedicationReminder,
  Patient,
  ThemeMode,
} from '../types/models';
import {
  SEED_ACCESS_LOGS,
  SEED_APPOINTMENTS,
  SEED_PATIENTS,
  SEED_RECORDS,
  SEED_WORKERS,
} from '../data/seedData';

const KEYS = {
  patients: 'vs_demo_patients_v1',
  records: 'vs_demo_records_v1',
  appointments: 'vs_demo_appointments_v1',
  workers: 'vs_demo_workers_v1',
  logs: 'vs_demo_access_logs_v1',
  accounts: 'vs_demo_accounts_v1',
  session: 'vs_demo_session_v1',
  language: 'vs_demo_language_v1',
  theme: 'vs_theme_mode_v1',
  reminders: 'vs_medication_reminders_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Could not persist demo state to localStorage:', err);
  }
}

export async function hashPasswordDemo(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic encoding for older contexts
  let hash = 0;
  const combined = `${salt}:${password}`;
  for (let i = 0; i < combined.length; i += 1) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  return `fb-${Math.abs(hash).toString(16)}`;
}

export function generateSalt(): string {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(12);
    crypto.getRandomValues(bytes);
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(36).slice(2, 14);
}

export function generateVitalSpringsId(state: string): string {
  const code = state.toLowerCase().includes('kwara')
    ? 'KW'
    : state.toLowerCase().includes('lagos')
      ? 'LA'
      : state.toLowerCase().includes('abuja')
        ? 'FC'
        : state.slice(0, 2).toUpperCase().replace(/[^A-Z]/g, 'X');
  const num = Math.floor(10000 + Math.random() * 89999);
  return `VS-${code}-${num}`;
}

export function generateQrIdentifier(patientId: string): string {
  const rand = generateSalt().slice(0, 8);
  return `vs-token-${patientId.toLowerCase()}-${rand}`;
}

export function loadPatients(): Patient[] {
  const existing = readJson<Patient[] | null>(KEYS.patients, null);
  if (existing && Array.isArray(existing) && existing.length > 0) return existing;
  writeJson(KEYS.patients, SEED_PATIENTS);
  return SEED_PATIENTS;
}

export function savePatients(patients: Patient[]): void {
  writeJson(KEYS.patients, patients);
}

export function loadRecords(): MedicalRecord[] {
  const existing = readJson<MedicalRecord[] | null>(KEYS.records, null);
  if (existing && Array.isArray(existing)) return existing;
  writeJson(KEYS.records, SEED_RECORDS);
  return SEED_RECORDS;
}

export function saveRecords(records: MedicalRecord[]): void {
  writeJson(KEYS.records, records);
}

export function loadAppointments(): Appointment[] {
  const existing = readJson<Appointment[] | null>(KEYS.appointments, null);
  if (existing && Array.isArray(existing)) return existing;
  writeJson(KEYS.appointments, SEED_APPOINTMENTS);
  return SEED_APPOINTMENTS;
}

export function saveAppointments(appointments: Appointment[]): void {
  writeJson(KEYS.appointments, appointments);
}

export function loadWorkers(): HealthcareWorker[] {
  const existing = readJson<HealthcareWorker[] | null>(KEYS.workers, null);
  if (existing && Array.isArray(existing) && existing.length > 0) return existing;
  writeJson(KEYS.workers, SEED_WORKERS);
  return SEED_WORKERS;
}

export function loadAccessLogs(): AccessLog[] {
  const existing = readJson<AccessLog[] | null>(KEYS.logs, null);
  if (existing && Array.isArray(existing)) return existing;
  writeJson(KEYS.logs, SEED_ACCESS_LOGS);
  return SEED_ACCESS_LOGS;
}

export function saveAccessLogs(logs: AccessLog[]): void {
  writeJson(KEYS.logs, logs);
}

export function loadAccounts(): DemoAccountCredential[] {
  return readJson<DemoAccountCredential[]>(KEYS.accounts, []);
}

export function saveAccounts(accounts: DemoAccountCredential[]): void {
  writeJson(KEYS.accounts, accounts);
}

export function loadSession(): AuthSession | null {
  return readJson<AuthSession | null>(KEYS.session, null);
}

export function saveSession(session: AuthSession | null): void {
  if (!session) {
    localStorage.removeItem(KEYS.session);
    return;
  }
  writeJson(KEYS.session, session);
}

export function loadLanguage(): AppLanguage {
  const lang = readJson<string>(KEYS.language, 'en');
  if (
    lang === 'en' ||
    lang === 'yo' ||
    lang === 'ha' ||
    lang === 'nup' ||
    lang === 'bba' ||
    lang === 'bqc' ||
    lang === 'ff'
  ) {
    return lang;
  }
  return 'en';
}

export function saveLanguage(lang: AppLanguage): void {
  writeJson(KEYS.language, lang);
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(KEYS.theme);
    if (raw === 'dark' || raw === 'light') return raw;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export function saveTheme(mode: ThemeMode): void {
  try {
    localStorage.setItem(KEYS.theme, mode);
  } catch {
    // ignore storage errors
  }
}

export function loadReminders(): MedicationReminder[] {
  return readJson<MedicationReminder[]>(KEYS.reminders, []);
}

export function saveReminders(reminders: MedicationReminder[]): void {
  writeJson(KEYS.reminders, reminders);
}

export function computeProfileCompletion(patient: Patient): {
  percent: number;
  missing: string[];
} {
  const checks: { label: string; filled: boolean }[] = [
    { label: 'Full name & contact details', filled: Boolean(patient.fullName && patient.phone && patient.email) },
    { label: 'Date of birth & gender', filled: Boolean(patient.dateOfBirth && patient.gender) },
    { label: 'Address, State & LGA', filled: Boolean(patient.address && patient.state && patient.lga) },
    { label: 'Blood group', filled: Boolean(patient.bloodGroup && patient.bloodGroup !== 'Unknown') },
    { label: 'Emergency contact', filled: Boolean(patient.emergencyContact?.name && patient.emergencyContact?.phone) },
    { label: 'Allergies reviewed', filled: patient.allergies.length > 0 },
    { label: 'Conditions or medications noted', filled: patient.medicalConditions.length > 0 || patient.currentMedications.length > 0 },
  ];
  const completed = checks.filter((c) => c.filled).length;
  return {
    percent: Math.round((completed / checks.length) * 100),
    missing: checks.filter((c) => !c.filled).map((c) => c.label),
  };
}
