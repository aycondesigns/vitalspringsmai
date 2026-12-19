export type RecordCategory =
  | 'Laboratory Results'
  | 'Prescriptions'
  | 'Medical Reports'
  | 'Scan and Imaging Reports'
  | 'Discharge Summaries'
  | 'Other Medical Documents';

export type ApprovalStatus = 'unanalysed' | 'awaiting_approval' | 'verified';

export type UserRole = 'patient' | 'worker';

export type AppLanguage = 'en' | 'yo' | 'ha' | 'nup' | 'bba' | 'bqc' | 'ff';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Patient {
  id: string; // e.g., VS-KW-10482 (FHIR-ready identifier)
  fullName: string;
  dateOfBirth: string; // ISO YYYY-MM-DD
  gender: 'Female' | 'Male' | 'Other' | 'Prefer not to say';
  phone: string;
  email: string;
  address: string;
  state: string;
  lga: string;
  bloodGroup?: string;
  genotype?: string;
  allergies: string[];
  medicalConditions: string[];
  currentMedications: string[];
  emergencyContact: EmergencyContact;
  qrIdentifier: string; // Non-sensitive unique emergency lookup token
  avatarUrl?: string;
  isDemoRecord?: boolean;
  createdAt: string;
}

export interface TermExplanation {
  term: string;
  explanation: string;
}

export interface AbnormalValue {
  name: string;
  reportedValue: string;
  referenceRange: string;
  flag: 'High' | 'Low' | 'Abnormal' | 'Borderline';
  note: string;
}

export interface ExtractedLabItem {
  name: string;
  value: string;
  unit: string;
  flag?: string;
}

export interface ExtractedInformation {
  allergies: string[];
  conditions: string[];
  medications: string[];
  labs: ExtractedLabItem[];
}

export interface AiReportAnalysis {
  about: string;
  keyFindings: string[];
  termsExplained: TermExplanation[];
  abnormalValues: AbnormalValue[];
  generalMeaning: string;
  questionsForDoctor: string[];
  requiringProfessionalReview: string[];
  missingOrUnclear: string[];
  extractedProfileHints: ExtractedInformation;
  analysedAt: string;
  model: string;
  language?: AppLanguage;
  disclaimer: string;
}

export interface OriginalFileMetadata {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  storageKey: string; // IndexedDB key for binary blobs, or 'inline' for seeded text originals
  inlineText?: string; // Preserved original text for plain-text or sample lab reports
  uploadedAt: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  title: string;
  category: RecordCategory;
  facilityName?: string;
  reportDate: string; // Date on the report or upload date YYYY-MM-DD
  uploadDate: string; // ISO timestamp
  originalFile: OriginalFileMetadata;
  extractedInformation?: ExtractedInformation;
  aiSummary?: AiReportAnalysis;
  translations?: Partial<
    Record<
      AppLanguage,
      {
        title: string;
        text: string;
        translatedAt: string;
      }
    >
  >;
  approvalStatus: ApprovalStatus;
  verifiedAt?: string;
  isDemoRecord?: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  title: string;
  facility: string;
  doctorName?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  notes?: string;
  status: 'upcoming' | 'completed' | 'cancelled';
}

export interface HealthcareWorker {
  id: string;
  name: string;
  role: string;
  specialty?: string;
  organisation: string;
  licenseLabel: string;
  email?: string;
  phone?: string;
  state?: string;
  lga?: string;
  emailVerified?: boolean;
  avatarUrl?: string;
  accessPermissions: string[];
  isDemoAccount: boolean;
}

export interface AccessLog {
  id: string;
  workerId: string;
  workerName: string;
  patientId: string;
  patientName: string;
  accessTime: string; // ISO timestamp
  accessMethod: 'qr_scan' | 'patient_search' | 'manual_token';
  accessReason: string;
}

export interface HealthcareCentre {
  id: string;
  name: string;
  type: 'Teaching Hospital' | 'General Hospital' | 'Specialist Hospital' | 'Private Hospital' | 'Primary Health Centre' | 'Diagnostic Centre';
  address: string;
  lga: string;
  state: string;
  phone: string;
  altPhones?: string[];
  email?: string;
  emergencyUnit: boolean;
  hours: string;
  services: string[];
  latitude: number;
  longitude: number;
  isSampleListing?: boolean;
}

export interface MedicationReminder {
  id: string;
  patientId: string;
  medicationName: string;
  dosageNote: string;
  timeOfDay: string; // e.g., "08:00"
  frequency: 'Once daily' | 'Twice daily' | 'Three times daily' | 'As needed';
  takenToday?: boolean;
  lastTakenDate?: string; // YYYY-MM-DD
  enabled: boolean;
}

export type ThemeMode = 'light' | 'dark';

export interface DemoAccountCredential {
  email: string;
  role: UserRole;
  linkedId: string; // patientId or workerId
  passwordHash: string;
  salt: string;
}

export interface AuthSession {
  role: UserRole;
  userId: string; // patientId, workerId, or Firebase UID
  email: string;
  signedInAt: string;
  isDemoSession: boolean;
  authProvider?: 'firebase' | 'demo';
  emailVerified?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  error?: boolean;
}

export type PatientRoute =
  | 'dashboard'
  | 'vault'
  | 'explain'
  | 'assistant'
  | 'qr-card'
  | 'centres'
  | 'emergency'
  | 'profile';

export type WorkerRoute =
  | 'worker-overview'
  | 'worker-scanner'
  | 'worker-patients'
  | 'worker-logs'
  | 'worker-centres';

export type AppRoute = PatientRoute | WorkerRoute;

export const RECORD_CATEGORIES: RecordCategory[] = [
  'Laboratory Results',
  'Prescriptions',
  'Medical Reports',
  'Scan and Imaging Reports',
  'Discharge Summaries',
  'Other Medical Documents',
];

export const MEDICAL_DISCLAIMER =
  'Vitality helps you understand medical information, manage reminders, and flag urgent symptoms for referral. It does not replace professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional.';

export const EMERGENCY_DISCLAIMER =
  'In an emergency, seek immediate medical assistance. VitalSprings is an information-access tool and must never delay emergency treatment.';
