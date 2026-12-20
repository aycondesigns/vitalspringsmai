import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Analytics } from '@vercel/analytics/react';
import { Upload, ScanLine, ShieldCheck, Stethoscope, User as UserIcon, ArrowLeft, Globe, QrCode, Loader2 } from 'lucide-react';
import {
  AccessLog,
  AppLanguage,
  AppRoute,
  Appointment,
  AuthSession,
  DemoAccountCredential,
  ExtractedInformation,
  HealthcareWorker,
  MedicalRecord,
  MedicationReminder,
  Patient,
  ThemeMode,
  UserRole,
  WorkerRoute,
} from './types/models';
import {
  generateQrIdentifier,
  generateVitalSpringsId,
  hashPasswordDemo,
  loadAccessLogs,
  loadAccounts,
  loadAppointments,
  loadLanguage,
  loadPatients,
  loadRecords,
  loadReminders,
  loadSession,
  loadTheme,
  loadWorkers,
  saveAccessLogs,
  saveAccounts,
  saveAppointments,
  saveLanguage,
  savePatients,
  saveRecords,
  saveReminders,
  saveSession,
  saveTheme,
} from './services/storage';
import { auth } from './services/firebase';
import {
  DoctorProfileDraft,
  DoctorRegistrationInput,
  PatientProfileDraft,
  appendDoctorAccessLog,
  clearPendingDoctorDraft,
  clearPendingPatientDraft,
  clearPendingRole,
  getUserRole,
  loadDoctorAccessLogs,
  loadDoctorProfile,
  loadPatientProfileFromCloud,
  loadPendingDoctorDraft,
  loadPendingPatientDraft,
  loadPendingRole,
  mapFirebaseAuthError,
  refreshCurrentUser,
  resendVerificationEmail,
  saveDoctorProfile,
  savePatientProfileToCloud,
  savePendingDoctorDraft,
  savePendingPatientDraft,
  saveUserRole,
  sendPasswordReset,
  signInWithEmail,
  signInWithGoogle,
  signOutFirebase,
  signUpDoctorWithEmail,
  signUpPatientWithEmail,
} from './services/firebaseAuth';
import { deleteOriginalFileBlob } from './services/fileStore';
import { exportPatientSummaryPdf } from './services/pdfExport';
import { decodeQrPayload, mergeUniqueItems, splitCommaItems } from './utils/format';
import { LANGUAGE_OPTIONS, UI_COPY } from './data/i18n';
import { AppShell } from './components/AppShell';
import { Avatar } from './components/Avatar';
import { BrandMark } from './components/BrandMark';
import { EmailVerificationBanner } from './components/EmailVerificationBanner';
import { OnboardingCard } from './components/OnboardingCard';
import { ToastNotice, ToastStack } from './components/Toast';
import { RecordDetailModal } from './components/RecordDetailModal';
import { AuthPage } from './pages/AuthPage';
import { LandingPage } from './pages/LandingPage';
import { PatientDashboard } from './pages/PatientDashboard';
import { HealthVaultPage } from './pages/HealthVaultPage';
import { ReportExplainerPage } from './pages/ReportExplainerPage';
import { AiAssistantPage } from './pages/AiAssistantPage';
import { QrHealthCardPage } from './pages/QrHealthCardPage';
import { PatientProfilePage } from './pages/PatientProfilePage';
import { EmergencyAssistancePage } from './pages/EmergencyAssistancePage';
import { FindCentresPage } from './pages/FindCentresPage';
import { QrScannerPage } from './pages/QrScannerPage';
import { WorkerDashboardPage } from './pages/WorkerDashboardPage';

function extractInitialQrToken(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const paramToken = params.get('patient');
    if (paramToken && paramToken.trim()) return paramToken.trim();

    const pathMatch = window.location.pathname.match(/^\/patient\/([^/]+)\/?$/i);
    if (pathMatch?.[1]) return decodeURIComponent(pathMatch[1]);
  } catch {
    // Ignore malformed URLs
  }
  return null;
}

function clearPatientUrlParam(): void {
  try {
    const url = new URL(window.location.href);
    let changed = false;
    if (url.searchParams.has('patient')) {
      url.searchParams.delete('patient');
      changed = true;
    }
    if (/^\/patient\/[^/]+\/?$/i.test(url.pathname)) {
      url.pathname = '/';
      changed = true;
    }
    if (changed) {
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
  } catch {
    // Ignore history API issues
  }
}

export default function App() {
  const [patients, setPatients] = useState<Patient[]>(() => loadPatients());
  const [records, setRecords] = useState<MedicalRecord[]>(() => loadRecords());
  const [appointments, setAppointments] = useState<Appointment[]>(() => loadAppointments());
  const [workers] = useState<HealthcareWorker[]>(() => loadWorkers());
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>(() => loadAccessLogs());
  const [accounts] = useState<DemoAccountCredential[]>(() => loadAccounts());
  const [session, setSession] = useState<AuthSession | null>(() => loadSession());
  const [language, setLanguage] = useState<AppLanguage>(() => loadLanguage());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [reminders, setReminders] = useState<MedicationReminder[]>(() => loadReminders());
  const seededReminderPatientsRef = useRef<Set<string>>(new Set());

  // Firebase Auth & Firestore cloud profile state
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudDoctor, setCloudDoctor] = useState<HealthcareWorker | null>(null);
  const [cloudPatient, setCloudPatient] = useState<Patient | null>(null);
  const [cloudAccessLogs, setCloudAccessLogs] = useState<AccessLog[]>([]);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const syncSeqRef = useRef(0);
  const registeringRef = useRef(false);

  const [route, setRoute] = useState<AppRoute>(() =>
    loadSession()?.role === 'worker' ? 'worker-overview' : 'dashboard',
  );
  const [activeRecordModal, setActiveRecordModal] = useState<{
    recordId: string;
    tab: 'original' | 'ai';
  } | null>(null);
  const [workerSelectedPatientId, setWorkerSelectedPatientId] = useState<string | null>(null);
  const [linkedQrToken, setLinkedQrToken] = useState<string | null>(() => extractInitialQrToken());
  const [unauthView, setUnauthView] = useState<'landing' | 'auth'>('landing');
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>('login');
  const [notices, setNotices] = useState<ToastNotice[]>([]);

  // Persist demo changes to browser storage (never persist real Firebase session here)
  useEffect(() => savePatients(patients), [patients]);
  useEffect(() => saveRecords(records), [records]);
  useEffect(() => saveAppointments(appointments), [appointments]);
  useEffect(() => saveAccessLogs(accessLogs), [accessLogs]);
  useEffect(() => saveAccounts(accounts), [accounts]);
  useEffect(() => {
    if (session?.authProvider !== 'firebase') {
      saveSession(session);
    }
  }, [session]);
  useEffect(() => saveLanguage(language), [language]);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);
  useEffect(() => saveReminders(reminders), [reminders]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const notify = useCallback((tone: ToastNotice['tone'], message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setNotices((prev) => [...prev.slice(-3), { id, tone, message }]);
    window.setTimeout(() => {
      setNotices((prev) => prev.filter((n) => n.id !== id));
    }, 4200);
  }, []);

  const dismissNotice = (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const buildDoctorFromDraft = (
    uid: string,
    draft: DoctorProfileDraft,
    emailVerified: boolean,
  ): HealthcareWorker => ({
    id: uid,
    name: draft.fullName,
    role: draft.specialty || 'Medical Officer',
    specialty: draft.specialty || 'Medical Officer',
    organisation: draft.organisation,
    licenseLabel: draft.licenseLabel,
    email: draft.email,
    phone: draft.phone,
    state: draft.state,
    lga: draft.lga,
    emailVerified,
    accessPermissions: ['qr_scan', 'patient_search', 'emergency_summary', 'original_documents'],
    isDemoAccount: false,
  });

  const buildPatientFromDraft = (draft: PatientProfileDraft): Patient => ({
    id: draft.vitalSpringsId,
    fullName: draft.fullName,
    dateOfBirth: draft.dateOfBirth || '1995-01-01',
    gender: draft.gender,
    phone: draft.phone,
    email: draft.email,
    address: draft.address,
    state: draft.state,
    lga: draft.lga,
    bloodGroup: draft.bloodGroup || 'Unknown',
    genotype: draft.genotype,
    allergies: draft.allergies,
    medicalConditions: draft.medicalConditions,
    currentMedications: draft.currentMedications,
    emergencyContact: {
      name: draft.emergencyContactName,
      relationship: draft.emergencyContactRelationship || 'Family member',
      phone: draft.emergencyContactPhone,
    },
    qrIdentifier: draft.qrIdentifier,
    isDemoRecord: false,
    createdAt: new Date().toISOString(),
  });

  const syncFirebaseUser = useCallback(async (user: User) => {
    const seq = ++syncSeqRef.current;
    setFirebaseUser(user);

    let role: 'doctor' | 'patient' | null = null;
    try {
      role = await getUserRole(user.uid);
    } catch (err) {
      console.warn('Could not fetch user role from Firestore:', err);
    }

    if (seq !== syncSeqRef.current) return;

    const pendingRole = loadPendingRole(user.uid);
    const pendingDoctor = loadPendingDoctorDraft(user.uid);
    const pendingPatient = loadPendingPatientDraft(user.uid);

    // Existing doctor role in Firestore
    if (role === 'doctor') {
      let doctor: HealthcareWorker | null = null;
      try {
        doctor = await loadDoctorProfile(user.uid);
      } catch (err) {
        console.warn('Could not load doctor profile:', err);
      }

      if (!doctor && pendingDoctor) {
        if (user.emailVerified) {
          doctor = await saveDoctorProfile(user.uid, pendingDoctor, true);
          clearPendingDoctorDraft(user.uid);
          clearPendingRole(user.uid);
        } else {
          doctor = buildDoctorFromDraft(user.uid, pendingDoctor, false);
        }
      }

      if (seq !== syncSeqRef.current) return;

      if (doctor) {
        const hydratedDoctor = { ...doctor, emailVerified: user.emailVerified };
        let logs: AccessLog[] = [];
        if (!pendingDoctor) {
          try {
            logs = await loadDoctorAccessLogs(user.uid);
          } catch (err) {
            console.warn('Could not load doctor access logs:', err);
          }
        }
        if (seq !== syncSeqRef.current) return;

        setCloudDoctor(hydratedDoctor);
        setCloudPatient(null);
        setCloudAccessLogs(logs);
        setNeedsOnboarding(false);
        setSession({
          role: 'worker',
          userId: user.uid,
          email: user.email || hydratedDoctor.email || '',
          signedInAt: new Date().toISOString(),
          isDemoSession: false,
          authProvider: 'firebase',
          emailVerified: user.emailVerified,
        });
        setRoute((prev) => (prev.startsWith('worker-') ? prev : 'worker-overview'));
        return;
      }
    }

    // Existing patient role in Firestore
    if (role === 'patient') {
      let patient: Patient | null = null;
      try {
        patient = await loadPatientProfileFromCloud(user.uid);
      } catch (err) {
        console.warn('Could not load patient profile:', err);
      }

      if (!patient && pendingPatient) {
        if (user.emailVerified) {
          patient = await savePatientProfileToCloud(user.uid, pendingPatient, true);
          clearPendingPatientDraft(user.uid);
          clearPendingRole(user.uid);
        } else {
          patient = buildPatientFromDraft(pendingPatient);
        }
      }

      if (seq !== syncSeqRef.current) return;

      if (patient) {
        setCloudPatient(patient);
        setCloudDoctor(null);
        setCloudAccessLogs([]);
        setNeedsOnboarding(false);
        setSession({
          role: 'patient',
          userId: patient.id,
          email: user.email || patient.email,
          signedInAt: new Date().toISOString(),
          isDemoSession: false,
          authProvider: 'firebase',
          emailVerified: user.emailVerified,
        });
        setRoute((prev) => (prev.startsWith('worker-') ? 'dashboard' : prev));
        return;
      }
    }

    // Brand-new account with pending draft (email/password signup awaiting or completing verification)
    if (pendingDoctor && (pendingRole === 'doctor' || !pendingRole)) {
      if (user.emailVerified) {
        try {
          await saveUserRole(user.uid, 'doctor');
          const saved = await saveDoctorProfile(user.uid, pendingDoctor, true);
          clearPendingDoctorDraft(user.uid);
          clearPendingRole(user.uid);
          if (seq !== syncSeqRef.current) return;
          setCloudDoctor(saved);
          setCloudPatient(null);
          setCloudAccessLogs([]);
          setNeedsOnboarding(false);
          setSession({
            role: 'worker',
            userId: user.uid,
            email: user.email || saved.email || '',
            signedInAt: new Date().toISOString(),
            isDemoSession: false,
            authProvider: 'firebase',
            emailVerified: true,
          });
          setRoute('worker-overview');
          return;
        } catch (err) {
          console.warn('Could not flush pending doctor profile:', err);
        }
      } else {
        const tempDoctor = buildDoctorFromDraft(user.uid, pendingDoctor, false);
        setCloudDoctor(tempDoctor);
        setCloudPatient(null);
        setCloudAccessLogs([]);
        setNeedsOnboarding(false);
        setSession({
          role: 'worker',
          userId: user.uid,
          email: user.email || tempDoctor.email || '',
          signedInAt: new Date().toISOString(),
          isDemoSession: false,
          authProvider: 'firebase',
          emailVerified: false,
        });
        setRoute('worker-overview');
        return;
      }
    }

    if (pendingPatient && (pendingRole === 'patient' || !pendingRole)) {
      if (user.emailVerified) {
        try {
          await saveUserRole(user.uid, 'patient');
          const saved = await savePatientProfileToCloud(user.uid, pendingPatient, true);
          clearPendingPatientDraft(user.uid);
          clearPendingRole(user.uid);
          if (seq !== syncSeqRef.current) return;
          setCloudPatient(saved);
          setCloudDoctor(null);
          setCloudAccessLogs([]);
          setNeedsOnboarding(false);
          setSession({
            role: 'patient',
            userId: saved.id,
            email: user.email || saved.email,
            signedInAt: new Date().toISOString(),
            isDemoSession: false,
            authProvider: 'firebase',
            emailVerified: true,
          });
          setRoute('dashboard');
          return;
        } catch (err) {
          console.warn('Could not flush pending patient profile:', err);
        }
      } else {
        const tempPatient = buildPatientFromDraft(pendingPatient);
        setCloudPatient(tempPatient);
        setCloudDoctor(null);
        setCloudAccessLogs([]);
        setNeedsOnboarding(false);
        setSession({
          role: 'patient',
          userId: tempPatient.id,
          email: user.email || tempPatient.email,
          signedInAt: new Date().toISOString(),
          isDemoSession: false,
          authProvider: 'firebase',
          emailVerified: false,
        });
        setRoute('dashboard');
        return;
      }
    }

    // No Firestore role and no pending draft (e.g., first-time Google Sign-In)
    setCloudDoctor(null);
    setCloudPatient(null);
    setCloudAccessLogs([]);
    setNeedsOnboarding(true);
  }, []);

  // Subscribe to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (registeringRef.current) {
          setFirebaseUser(user);
          setAuthReady(true);
          return;
        }
        try {
          await syncFirebaseUser(user);
        } catch (err) {
          console.warn('Firebase auth sync error:', err);
        }
      } else {
        syncSeqRef.current += 1;
        setFirebaseUser(null);
        setCloudDoctor(null);
        setCloudPatient(null);
        setCloudAccessLogs([]);
        setNeedsOnboarding(false);
        setSession((prev) => (prev?.authProvider === 'firebase' ? null : prev));
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, [syncFirebaseUser]);

  const currentPatient = useMemo(() => {
    if (!session || session.role !== 'patient') return undefined;
    if (session.authProvider === 'firebase') return cloudPatient ?? undefined;
    return patients.find((p) => p.id === session.userId);
  }, [session, patients, cloudPatient]);

  const currentWorker = useMemo(() => {
    if (!session || session.role !== 'worker') return undefined;
    if (session.authProvider === 'firebase') return cloudDoctor ?? undefined;
    return workers.find((w) => w.id === session.userId) ?? workers[0];
  }, [session, workers, cloudDoctor]);

  const effectiveAccessLogs = useMemo(() => {
    if (session?.authProvider === 'firebase' && session.role === 'worker') {
      return cloudAccessLogs;
    }
    return accessLogs;
  }, [session, cloudAccessLogs, accessLogs]);

  const allPatientsForLookup = useMemo(() => {
    if (cloudPatient && !patients.some((p) => p.id === cloudPatient.id)) {
      return [cloudPatient, ...patients];
    }
    return patients;
  }, [patients, cloudPatient]);

  const linkedQrPatient = useMemo(() => {
    if (!linkedQrToken) return null;
    const decoded = decodeQrPayload(linkedQrToken);
    if (!decoded) return null;
    return (
      allPatientsForLookup.find(
        (p) =>
          p.qrIdentifier.toLowerCase() === decoded.toLowerCase() ||
          p.id.toLowerCase() === decoded.toLowerCase(),
      ) ?? null
    );
  }, [linkedQrToken, allPatientsForLookup]);

  // Auto-open scanned QR profile if already signed in as a clinician
  useEffect(() => {
    if (session?.role === 'worker' && currentWorker && linkedQrPatient) {
      const reasonText =
        session.authProvider === 'firebase'
          ? 'Opened via scanned QR profile link'
          : 'Opened via scanned QR profile link (demo)';
      const entry: AccessLog = {
        id: `log-${Date.now()}`,
        workerId: currentWorker.id,
        workerName: currentWorker.name,
        patientId: linkedQrPatient.id,
        patientName: linkedQrPatient.fullName,
        accessTime: new Date().toISOString(),
        accessMethod: 'qr_scan',
        accessReason: reasonText,
      };
      if (session.authProvider === 'firebase') {
        setCloudAccessLogs((prev) => [entry, ...prev]);
        if (firebaseUser?.emailVerified) {
          void appendDoctorAccessLog(firebaseUser.uid, {
            workerId: entry.workerId,
            workerName: entry.workerName,
            patientId: entry.patientId,
            patientName: entry.patientName,
            accessMethod: entry.accessMethod,
            accessReason: entry.accessReason,
          }).catch((err) => console.warn('Could not persist QR access log:', err));
        }
      } else {
        setAccessLogs((prev) => [entry, ...prev]);
      }
      setWorkerSelectedPatientId(linkedQrPatient.id);
      setRoute('worker-patients');
      setLinkedQrToken(null);
      clearPatientUrlParam();
      notify('success', `QR link opened: ${linkedQrPatient.fullName}`);
    }
  }, [session?.role, session?.authProvider, currentWorker, linkedQrPatient, firebaseUser, notify]);

  const patientRecords = useMemo(() => {
    if (!currentPatient) return [];
    return records.filter((r) => r.patientId === currentPatient.id);
  }, [records, currentPatient]);

  const patientAppointments = useMemo(() => {
    if (!currentPatient) return [];
    return appointments.filter((a) => a.patientId === currentPatient.id);
  }, [appointments, currentPatient]);

  const patientReminders = useMemo(() => {
    if (!currentPatient) return [];
    return reminders.filter((r) => r.patientId === currentPatient.id);
  }, [reminders, currentPatient]);

  // Seed default medication reminders once per patient session if none exist yet
  useEffect(() => {
    if (!currentPatient) return;
    if (seededReminderPatientsRef.current.has(currentPatient.id)) return;
    seededReminderPatientsRef.current.add(currentPatient.id);
    if (currentPatient.currentMedications.length === 0) return;

    setReminders((prev) => {
      if (prev.some((r) => r.patientId === currentPatient.id)) return prev;
      const seeded: MedicationReminder[] = currentPatient.currentMedications.map((med, idx) => {
        const lower = med.toLowerCase();
        const isAsNeeded = lower.includes('inhaler') || lower.includes('as needed') || lower.includes('prn');
        const isTwice = lower.includes('twice') || lower.includes('bd') || lower.includes('2x');
        const isThree = lower.includes('three') || lower.includes('tds') || lower.includes('3x');
        const frequency: MedicationReminder['frequency'] = isAsNeeded
          ? 'As needed'
          : isThree
            ? 'Three times daily'
            : isTwice
              ? 'Twice daily'
              : 'Once daily';
        const time = isAsNeeded
          ? '08:00'
          : idx === 0
            ? '08:00'
            : idx === 1
              ? '19:00'
              : '13:00';
        return {
          id: `rem-seed-${currentPatient.id}-${idx}`,
          patientId: currentPatient.id,
          medicationName: med,
          dosageNote: isAsNeeded ? 'Use as directed' : 'Follow prescribed dose',
          timeOfDay: time,
          frequency,
          enabled: true,
        };
      });
      return [...prev, ...seeded];
    });
  }, [currentPatient]);

  const modalRecord = useMemo(() => {
    if (!activeRecordModal) return null;
    const found = records.find((r) => r.id === activeRecordModal.recordId);
    if (!found) return null;
    // Enforce patient ownership guard inside client view
    if (session?.role === 'patient' && found.patientId !== session.userId) {
      return null;
    }
    return found;
  }, [activeRecordModal, records, session]);

  const workerSelectedPatient = useMemo(() => {
    if (!workerSelectedPatientId) return null;
    return allPatientsForLookup.find((p) => p.id === workerSelectedPatientId) ?? null;
  }, [allPatientsForLookup, workerSelectedPatientId]);

  // Auth Handlers (Firebase Auth + fallback for seeded demo accounts)
  const tryDemoSignIn = async (
    cleanEmail: string,
    password: string,
  ): Promise<{ ok: boolean; matched: boolean; error?: string }> => {
    const matchedAccount = accounts.find((a) => a.email.toLowerCase() === cleanEmail);
    if (matchedAccount) {
      const candidateHash = await hashPasswordDemo(password, matchedAccount.salt);
      if (candidateHash !== matchedAccount.passwordHash) {
        return { ok: false, matched: true, error: 'Incorrect password for this demo account.' };
      }
      if (auth.currentUser) {
        await signOutFirebase().catch(() => {});
      }
      setSession({
        role: matchedAccount.role,
        userId: matchedAccount.linkedId,
        email: matchedAccount.email,
        signedInAt: new Date().toISOString(),
        isDemoSession: true,
        authProvider: 'demo',
      });
      setRoute(matchedAccount.role === 'worker' ? 'worker-overview' : 'dashboard');
      notify('success', 'Signed in to VitalSprings demo session.');
      return { ok: true, matched: true };
    }

    const seededDemo = patients.find(
      (p) => p.isDemoRecord && p.email.toLowerCase() === cleanEmail,
    );
    if (seededDemo) {
      if (auth.currentUser) {
        await signOutFirebase().catch(() => {});
      }
      setSession({
        role: 'patient',
        userId: seededDemo.id,
        email: seededDemo.email,
        signedInAt: new Date().toISOString(),
        isDemoSession: true,
        authProvider: 'demo',
      });
      setRoute('dashboard');
      notify('info', `Signed in to demo profile: ${seededDemo.fullName}.`);
      return { ok: true, matched: true };
    }

    return { ok: false, matched: false };
  };

  const handleSignIn = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const user = await signInWithEmail(cleanEmail, password);
      await syncFirebaseUser(user);
      notify(
        'success',
        user.emailVerified
          ? 'Signed in to VitalSprings.'
          : 'Signed in. Please confirm your email address to sync updates.',
      );
      return { ok: true };
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (
        code === 'auth/user-not-found' ||
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/operation-not-allowed'
      ) {
        const demoRes = await tryDemoSignIn(cleanEmail, password);
        if (demoRes.matched) {
          return { ok: demoRes.ok, error: demoRes.error };
        }
      }
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  };

  const handleGoogleSignIn = async (): Promise<{ ok: boolean; error?: string }> => {
    try {
      const user = await signInWithGoogle();
      await syncFirebaseUser(user);
      notify('success', `Signed in with Google as ${user.email ?? user.displayName ?? 'user'}.`);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  };

  const handleResetPassword = async (
    email: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    try {
      await sendPasswordReset(email);
      notify('success', `Password reset email sent to ${email.trim()}.`);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  };

  const handleRegisterDoctor = async (
    data: DoctorRegistrationInput,
  ): Promise<{ ok: boolean; error?: string; verificationSent?: boolean }> => {
    registeringRef.current = true;
    try {
      const { user, verificationSent } = await signUpDoctorWithEmail(data);
      await syncFirebaseUser(user);
      notify(
        verificationSent ? 'success' : 'info',
        verificationSent
          ? `Doctor account created! Confirmation email sent to ${data.email}.`
          : 'Doctor account created! Use Resend Email in the banner to confirm your address.',
      );
      return { ok: true, verificationSent };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    } finally {
      registeringRef.current = false;
    }
  };

  const handleRegisterPatient = async (data: {
    fullName: string;
    dateOfBirth: string;
    gender: Patient['gender'];
    phone: string;
    email: string;
    password: string;
    address: string;
    state: string;
    lga: string;
    bloodGroup: string;
    emergencyContactName: string;
    emergencyContactRelationship: string;
    emergencyContactPhone: string;
    allergies: string;
    medicalConditions: string;
    currentMedications: string;
  }): Promise<{ ok: boolean; error?: string; patient?: Patient; verificationSent?: boolean }> => {
    const cleanEmail = data.email.trim().toLowerCase();
    let vitalSpringsId = generateVitalSpringsId(data.state);
    while (allPatientsForLookup.some((p) => p.id === vitalSpringsId)) {
      vitalSpringsId = generateVitalSpringsId(data.state);
    }

    const draft: PatientProfileDraft = {
      vitalSpringsId,
      qrIdentifier: generateQrIdentifier(vitalSpringsId),
      fullName: data.fullName,
      email: cleanEmail,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      phone: data.phone,
      address: data.address,
      state: data.state,
      lga: data.lga,
      bloodGroup: data.bloodGroup || 'Unknown',
      allergies: splitCommaItems(data.allergies),
      medicalConditions: splitCommaItems(data.medicalConditions),
      currentMedications: splitCommaItems(data.currentMedications),
      emergencyContactName: data.emergencyContactName,
      emergencyContactRelationship: data.emergencyContactRelationship,
      emergencyContactPhone: data.emergencyContactPhone,
    };

    registeringRef.current = true;
    try {
      const { user, verificationSent } = await signUpPatientWithEmail(
        cleanEmail,
        data.password,
        draft,
      );
      await syncFirebaseUser(user);
      const patient = buildPatientFromDraft(draft);
      notify(
        verificationSent ? 'success' : 'info',
        verificationSent
          ? `Account created! VitalSprings ID ${vitalSpringsId}. Confirmation email sent.`
          : `Account created! VitalSprings ID ${vitalSpringsId}.`,
      );
      return { ok: true, patient, verificationSent };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    } finally {
      registeringRef.current = false;
    }
  };

  const handleCompleteOnboardingDoctor = async (
    draft: DoctorProfileDraft,
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!firebaseUser) return { ok: false, error: 'Please sign in again.' };
    if (!firebaseUser.emailVerified) {
      savePendingDoctorDraft(firebaseUser.uid, draft);
      await syncFirebaseUser(firebaseUser);
      notify('info', 'Doctor profile saved locally. Confirm your email to sync to Firestore.');
      return { ok: true };
    }
    try {
      await saveUserRole(firebaseUser.uid, 'doctor');
      await saveDoctorProfile(firebaseUser.uid, draft, true);
      clearPendingDoctorDraft(firebaseUser.uid);
      clearPendingRole(firebaseUser.uid);
      await syncFirebaseUser(firebaseUser);
      notify('success', 'Doctor profile saved to Cloud Firestore.');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  };

  const handleCompleteOnboardingPatient = async (
    draft: PatientProfileDraft,
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!firebaseUser) return { ok: false, error: 'Please sign in again.' };
    if (!firebaseUser.emailVerified) {
      savePendingPatientDraft(firebaseUser.uid, draft);
      await syncFirebaseUser(firebaseUser);
      notify('info', 'Patient profile saved locally. Confirm your email to sync to Firestore.');
      return { ok: true };
    }
    try {
      await saveUserRole(firebaseUser.uid, 'patient');
      await savePatientProfileToCloud(firebaseUser.uid, draft, true);
      clearPendingPatientDraft(firebaseUser.uid);
      clearPendingRole(firebaseUser.uid);
      await syncFirebaseUser(firebaseUser);
      notify('success', `Patient profile saved! Your VitalSprings ID is ${draft.vitalSpringsId}.`);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapFirebaseAuthError(err) };
    }
  };

  const handleRefreshVerification = async () => {
    const refreshed = await refreshCurrentUser();
    if (!refreshed) return;
    if (refreshed.emailVerified) {
      await syncFirebaseUser(refreshed);
      notify('success', 'Email confirmed! Your profile is now synced to Cloud Firestore.');
    } else {
      notify(
        'info',
        'Email is not confirmed yet. Click the link in your inbox (or spam folder), then refresh again.',
      );
    }
  };

  const handleSaveWorkerProfile = async (draft: {
    fullName: string;
    specialty: string;
    organisation: string;
    licenseLabel: string;
    phone: string;
    state: string;
    lga: string;
  }) => {
    if (!firebaseUser || !cloudDoctor) return;
    const fullDraft: DoctorProfileDraft = {
      ...draft,
      email: firebaseUser.email || cloudDoctor.email || '',
    };
    if (firebaseUser.emailVerified) {
      try {
        const updated = await saveDoctorProfile(firebaseUser.uid, fullDraft, false);
        setCloudDoctor(updated);
        notify('success', 'Clinician profile updated in Cloud Firestore.');
      } catch (err) {
        notify('error', mapFirebaseAuthError(err));
      }
    } else {
      savePendingDoctorDraft(firebaseUser.uid, fullDraft);
      setCloudDoctor(buildDoctorFromDraft(firebaseUser.uid, fullDraft, false));
      notify('info', 'Changes saved locally. Confirm your email to sync to Cloud Firestore.');
    }
  };

  const handleDemoPatientLogin = (patientId: string) => {
    const match = patients.find((p) => p.id === patientId);
    if (!match) return;
    if (auth.currentUser) {
      void signOutFirebase().catch(() => {});
    }
    setSession({
      role: 'patient',
      userId: match.id,
      email: match.email,
      signedInAt: new Date().toISOString(),
      isDemoSession: true,
      authProvider: 'demo',
    });
    setWorkerSelectedPatientId(null);
    setLinkedQrToken(null);
    clearPatientUrlParam();
    setRoute('dashboard');
    notify('success', `Viewing demo patient: ${match.fullName}`);
  };

  const handleDemoWorkerLogin = () => {
    const worker = workers[0];
    if (auth.currentUser) {
      void signOutFirebase().catch(() => {});
    }
    setSession({
      role: 'worker',
      userId: worker.id,
      email: 'dr.sadiq@demo.vitalsprings.ng',
      signedInAt: new Date().toISOString(),
      isDemoSession: true,
      authProvider: 'demo',
    });
    setWorkerSelectedPatientId(null);
    setRoute('worker-overview');
    notify('success', `Signed in as ${worker.name} (Demo Clinician Session).`);
  };

  const handleOpenQrAsClinician = (patient: Patient) => {
    const worker = workers[0];
    if (auth.currentUser) {
      void signOutFirebase().catch(() => {});
    }
    const entry: AccessLog = {
      id: `log-${Date.now()}`,
      workerId: worker.id,
      workerName: worker.name,
      patientId: patient.id,
      patientName: patient.fullName,
      accessTime: new Date().toISOString(),
      accessMethod: 'qr_scan',
      accessReason: 'Opened via scanned QR profile link (demo)',
    };
    setAccessLogs((prev) => [entry, ...prev]);
    setSession({
      role: 'worker',
      userId: worker.id,
      email: 'dr.sadiq@demo.vitalsprings.ng',
      signedInAt: new Date().toISOString(),
      isDemoSession: true,
      authProvider: 'demo',
    });
    setWorkerSelectedPatientId(patient.id);
    setRoute('worker-patients');
    setLinkedQrToken(null);
    clearPatientUrlParam();
    notify('success', `Authorised emergency profile opened for ${patient.fullName}.`);
  };

  const handleSwitchRoleDemo = (targetRole: UserRole) => {
    if (targetRole === 'worker') {
      handleDemoWorkerLogin();
    } else {
      const targetPatient = patients[0];
      if (targetPatient) handleDemoPatientLogin(targetPatient.id);
    }
  };

  const handleSignOut = async () => {
    if (auth.currentUser) {
      try {
        await signOutFirebase();
      } catch (err) {
        console.warn('Error signing out of Firebase:', err);
      }
    }
    setSession(null);
    setCloudDoctor(null);
    setCloudPatient(null);
    setCloudAccessLogs([]);
    setNeedsOnboarding(false);
    setActiveRecordModal(null);
    setWorkerSelectedPatientId(null);
    setUnauthView('landing');
    notify('info', 'You have signed out.');
  };

  // Patient Record Handlers
  const handleAddRecord = (record: MedicalRecord) => {
    setRecords((prev) => [record, ...prev]);
  };

  const handleUpdateRecord = (updated: MedicalRecord) => {
    setRecords((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const handleDeleteRecord = (recordId: string) => {
    const target = records.find((r) => r.id === recordId);
    if (target && target.originalFile.storageKey && target.originalFile.storageKey !== 'inline') {
      void deleteOriginalFileBlob(target.originalFile.storageKey).catch(() => {});
    }
    setRecords((prev) => prev.filter((r) => r.id !== recordId));
    if (activeRecordModal?.recordId === recordId) {
      setActiveRecordModal(null);
    }
    notify('success', 'Medical record removed from your Health Vault.');
  };

  const handleApproveExtracted = (recordId: string, approved: ExtractedInformation) => {
    const nowIso = new Date().toISOString();
    const targetRecord = records.find((r) => r.id === recordId);
    if (!targetRecord || !currentPatient) return;

    setRecords((prev) =>
      prev.map((r) =>
        r.id === recordId
          ? {
              ...r,
              extractedInformation: approved,
              approvalStatus: 'verified',
              verifiedAt: nowIso,
            }
          : r,
      ),
    );

    const mergedPatient: Patient = {
      ...currentPatient,
      allergies: mergeUniqueItems(currentPatient.allergies, approved.allergies),
      medicalConditions: mergeUniqueItems(currentPatient.medicalConditions, approved.conditions),
      currentMedications: mergeUniqueItems(currentPatient.currentMedications, approved.medications),
    };

    if (session?.authProvider === 'firebase' && firebaseUser) {
      setCloudPatient(mergedPatient);
      if (firebaseUser.emailVerified) {
        void savePatientProfileToCloud(
          firebaseUser.uid,
          {
            vitalSpringsId: mergedPatient.id,
            qrIdentifier: mergedPatient.qrIdentifier,
            fullName: mergedPatient.fullName,
            email: mergedPatient.email,
            dateOfBirth: mergedPatient.dateOfBirth,
            gender: mergedPatient.gender,
            phone: mergedPatient.phone,
            address: mergedPatient.address,
            state: mergedPatient.state,
            lga: mergedPatient.lga,
            bloodGroup: mergedPatient.bloodGroup || 'Unknown',
            genotype: mergedPatient.genotype,
            allergies: mergedPatient.allergies,
            medicalConditions: mergedPatient.medicalConditions,
            currentMedications: mergedPatient.currentMedications,
            emergencyContactName: mergedPatient.emergencyContact.name,
            emergencyContactRelationship: mergedPatient.emergencyContact.relationship,
            emergencyContactPhone: mergedPatient.emergencyContact.phone,
          },
          false,
        ).catch((err) => console.warn('Could not sync approved extracted profile:', err));
      }
    } else {
      setPatients((prev) => prev.map((p) => (p.id === currentPatient.id ? mergedPatient : p)));
    }

    notify(
      'success',
      'Extracted information approved and synced to your VitalSprings health profile.',
    );
  };

  const handleSaveProfile = (updated: Patient) => {
    if (session?.authProvider === 'firebase' && firebaseUser) {
      setCloudPatient(updated);
      const draft: PatientProfileDraft = {
        vitalSpringsId: updated.id,
        qrIdentifier: updated.qrIdentifier,
        fullName: updated.fullName,
        email: updated.email,
        dateOfBirth: updated.dateOfBirth,
        gender: updated.gender,
        phone: updated.phone,
        address: updated.address,
        state: updated.state,
        lga: updated.lga,
        bloodGroup: updated.bloodGroup || 'Unknown',
        genotype: updated.genotype,
        allergies: updated.allergies,
        medicalConditions: updated.medicalConditions,
        currentMedications: updated.currentMedications,
        emergencyContactName: updated.emergencyContact.name,
        emergencyContactRelationship: updated.emergencyContact.relationship,
        emergencyContactPhone: updated.emergencyContact.phone,
      };
      if (firebaseUser.emailVerified) {
        void savePatientProfileToCloud(firebaseUser.uid, draft, false)
          .then((saved) => {
            setCloudPatient(saved);
            notify('success', 'Health profile updated in Cloud Firestore.');
          })
          .catch((err) => notify('error', mapFirebaseAuthError(err)));
      } else {
        savePendingPatientDraft(firebaseUser.uid, draft);
        notify('info', 'Profile saved locally. Confirm your email to sync to Cloud Firestore.');
      }
      return;
    }

    setPatients((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    notify('success', 'Health profile updated successfully.');
  };

  const handleAddAppointment = (apt: Omit<Appointment, 'id' | 'patientId' | 'status'>) => {
    if (!currentPatient) return;
    const next: Appointment = {
      ...apt,
      id: `apt-${Date.now()}`,
      patientId: currentPatient.id,
      status: 'upcoming',
    };
    setAppointments((prev) => [...prev, next]);
    notify('success', 'Appointment added to your dashboard.');
  };

  const handleExportPatientSummaryPdf = (targetPatient: Patient) => {
    try {
      const targetRecords = records.filter((r) => r.patientId === targetPatient.id);
      const targetAppointments = appointments.filter((a) => a.patientId === targetPatient.id);
      exportPatientSummaryPdf(targetPatient, targetRecords, targetAppointments, language);
      notify('success', 'Formatted medical summary PDF downloaded.');
    } catch (err) {
      notify(
        'error',
        err instanceof Error ? err.message : 'Could not export summary PDF. Please try again.',
      );
    }
  };

  // Worker Access Logging
  const logClinicianAccess = (
    patient: Patient,
    method: AccessLog['accessMethod'],
    reason: string,
  ) => {
    if (!currentWorker) return;
    const entry: AccessLog = {
      id: `log-${Date.now()}`,
      workerId: currentWorker.id,
      workerName: currentWorker.name,
      patientId: patient.id,
      patientName: patient.fullName,
      accessTime: new Date().toISOString(),
      accessMethod: method,
      accessReason: reason,
    };
    if (session?.authProvider === 'firebase') {
      setCloudAccessLogs((prev) => [entry, ...prev]);
      if (firebaseUser?.emailVerified) {
        void appendDoctorAccessLog(firebaseUser.uid, {
          workerId: entry.workerId,
          workerName: entry.workerName,
          patientId: entry.patientId,
          patientName: entry.patientName,
          accessMethod: entry.accessMethod,
          accessReason: entry.accessReason,
        }).catch((err) => console.warn('Could not persist doctor access log:', err));
      }
    } else {
      setAccessLogs((prev) => [entry, ...prev]);
    }
  };

  const handleWorkerAuthorizePatient = (
    patient: Patient,
    method: 'qr_scan' | 'manual_token',
    reason: string,
  ) => {
    logClinicianAccess(patient, method, reason);
    setWorkerSelectedPatientId(patient.id);
    setRoute('worker-patients');
    notify('success', `Authorised emergency profile opened for ${patient.fullName}.`);
  };

  const handleWorkerSelectPatient = (patient: Patient | null, reason?: string) => {
    if (!patient) {
      setWorkerSelectedPatientId(null);
      return;
    }
    logClinicianAccess(
      patient,
      'patient_search',
      reason ??
        (session?.authProvider === 'firebase'
          ? 'Clinical registry review'
          : 'Clinical registry review (demo)'),
    );
    setWorkerSelectedPatientId(patient.id);
  };

  const copy = UI_COPY[language];

  // Scanned QR Profile Deep-Link Gate (for signed-out visitors or patient sessions opening a QR link)
  if (linkedQrPatient && session?.role !== 'worker') {
    return (
      <div className="min-h-screen bg-[#F6F8F7] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white border border-[#DFE6E2] rounded-2xl overflow-hidden shadow-lg">
          <div className="bg-[#113C2B] text-white px-6 py-5 flex items-center justify-between gap-3">
            <BrandMark inverted size="sm" />
            <label className="inline-flex items-center gap-1.5 text-xs text-white/90">
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as AppLanguage)}
                aria-label={copy.labels.language}
                className="bg-white/10 border border-white/20 rounded-md px-2 py-1 text-xs text-white focus-visible:outline-none"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code} className="text-[#111C17]">
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-[#F1F8F4] text-[#1F8A5B] flex items-center justify-center shrink-0">
                <QrCode className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-display text-lg font-bold text-[#111C17]">
                  {copy.qrGate.heading}
                </h1>
                <p className="text-xs text-[#52615A] mt-0.5">{copy.qrGate.subtitle}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F6F8F7] border border-[#DFE6E2] flex items-center gap-3.5">
              <Avatar
                name={linkedQrPatient.fullName}
                src={linkedQrPatient.avatarUrl}
                size="lg"
              />
              <div className="min-w-0">
                <p className="font-display text-base font-bold text-[#111C17] truncate">
                  {linkedQrPatient.fullName}
                </p>
                <p className="font-mono text-xs text-[#1F8A5B] tabular-nums">
                  {linkedQrPatient.id}
                </p>
                <p className="text-xs text-[#52615A] truncate">
                  {linkedQrPatient.lga}, {linkedQrPatient.state}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleOpenQrAsClinician(linkedQrPatient)}
                className="w-full py-3 px-4 rounded-xl bg-[#113C2B] hover:bg-[#18513A] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Stethoscope className="h-4 w-4 shrink-0" />
                <span>{copy.qrGate.openAsClinician}</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoPatientLogin(linkedQrPatient.id)}
                className="w-full py-2.5 px-4 rounded-xl border border-[#CFD9D4] hover:border-[#1F8A5B] text-[#113C2B] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <UserIcon className="h-4 w-4 shrink-0" />
                <span>{copy.qrGate.openAsPatient}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setLinkedQrToken(null);
                  clearPatientUrlParam();
                }}
                className="w-full py-2 px-4 text-xs font-medium text-[#52615A] hover:text-[#111C17] inline-flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{copy.qrGate.backToApp}</span>
              </button>
            </div>

            <p className="text-xs text-[#52615A] flex items-start gap-2 pt-3 border-t border-[#EDF1EE] leading-relaxed">
              <ShieldCheck className="h-4 w-4 text-[#1F8A5B] shrink-0 mt-0.5" />
              <span>{copy.qrGate.privacyNote}</span>
            </p>
          </div>
        </div>
        <ToastStack notices={notices} onDismiss={dismissNotice} />
      </div>
    );
  }

  // Wait briefly for initial Firebase auth state check
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F6F8F7] flex flex-col items-center justify-center gap-3 text-[#113C2B]">
        <Loader2 className="h-6 w-6 animate-spin text-[#1F8A5B]" />
        <p className="text-sm font-medium text-[#52615A]">Loading VitalSprings...</p>
      </div>
    );
  }

  // First-time Google Sign-In role & profile onboarding
  if (firebaseUser && needsOnboarding) {
    return (
      <>
        <OnboardingCard
          defaultName={firebaseUser.displayName || ''}
          email={firebaseUser.email || ''}
          onCompleteDoctor={handleCompleteOnboardingDoctor}
          onCompletePatient={handleCompleteOnboardingPatient}
          onSignOut={handleSignOut}
        />
        <ToastStack notices={notices} onDismiss={dismissNotice} />
      </>
    );
  }

  // Unauthenticated view: Landing Page first, transitioning smoothly into AuthPage
  if (
    !session ||
    (session.role === 'patient' && !currentPatient) ||
    (session.role === 'worker' && !currentWorker)
  ) {
    return (
      <MotionConfig reducedMotion="user">
        {unauthView === 'landing' ? (
          <LandingPage
            language={language}
            onLanguageChange={setLanguage}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            onGetStarted={() => {
              setAuthInitialMode('register');
              setUnauthView('auth');
            }}
            onSignIn={() => {
              setAuthInitialMode('login');
              setUnauthView('auth');
            }}
            onExploreDemo={() => {
              const target = patients.find((p) => p.isDemoRecord) ?? patients[0];
              if (target) handleDemoPatientLogin(target.id);
              else {
                setAuthInitialMode('login');
                setUnauthView('auth');
              }
            }}
            onExploreClinician={handleDemoWorkerLogin}
          />
        ) : (
          <AuthPage
            demoPatients={patients.filter((p) => p.isDemoRecord)}
            language={language}
            onLanguageChange={setLanguage}
            theme={theme}
            onToggleTheme={handleToggleTheme}
            initialMode={authInitialMode}
            onBackHome={() => setUnauthView('landing')}
            onSignIn={handleSignIn}
            onGoogleSignIn={handleGoogleSignIn}
            onResetPassword={handleResetPassword}
            onRegisterDoctor={handleRegisterDoctor}
            onRegisterPatient={handleRegisterPatient}
            onDemoPatientLogin={handleDemoPatientLogin}
            onDemoWorkerLogin={handleDemoWorkerLogin}
          />
        )}
        <ToastStack notices={notices} onDismiss={dismissNotice} />
      </MotionConfig>
    );
  }

  // Page header metadata
  const routeMeta: Record<AppRoute, { title: string; breadcrumb: string }> = {
    dashboard: { title: copy.nav.dashboard, breadcrumb: 'VitalSprings' },
    vault: { title: copy.nav.vault, breadcrumb: copy.nav.dashboard },
    explain: { title: copy.nav.explain, breadcrumb: 'Vitality AI' },
    assistant: { title: 'Vitality', breadcrumb: 'VitalSprings' },
    'qr-card': { title: copy.nav.qrCard, breadcrumb: copy.nav.dashboard },
    centres: { title: copy.nav.centres, breadcrumb: 'Kwara State Hospitals' },
    emergency: { title: copy.nav.emergency, breadcrumb: copy.nav.dashboard },
    profile: { title: copy.nav.profile, breadcrumb: copy.nav.dashboard },
    'worker-overview': {
      title: copy.nav.workerOverview,
      breadcrumb: currentWorker?.isDemoAccount ? 'VitalSprings (Demo)' : 'VitalSprings Clinician Portal',
    },
    'worker-scanner': {
      title: copy.nav.workerScanner,
      breadcrumb: copy.nav.workerOverview,
    },
    'worker-patients': {
      title: workerSelectedPatient ? workerSelectedPatient.fullName : copy.nav.workerPatients,
      breadcrumb: copy.nav.workerOverview,
    },
    'worker-logs': { title: copy.nav.workerLogs, breadcrumb: copy.nav.workerOverview },
    'worker-centres': { title: copy.nav.centres, breadcrumb: 'Kwara State Hospitals' },
  };

  const currentMeta = routeMeta[route];

  const headerAction =
    session.role === 'patient' ? (
      <button
        type="button"
        onClick={() => setRoute('vault')}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
      >
        <Upload className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{copy.nav.uploadReportBtn}</span>
      </button>
    ) : (
      <button
        type="button"
        onClick={() => {
          setWorkerSelectedPatientId(null);
          setRoute('worker-scanner');
        }}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
      >
        <ScanLine className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{copy.nav.scanQrBtn}</span>
      </button>
    );

  return (
    <MotionConfig reducedMotion="user">
      <AppShell
        role={session.role}
        activeRoute={route}
        onNavigate={(nextRoute) => {
          if (nextRoute !== 'worker-patients') {
            setWorkerSelectedPatientId(null);
          }
          setRoute(nextRoute);
        }}
        currentPatient={currentPatient}
        currentWorker={currentWorker}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onSwitchRoleDemo={handleSwitchRoleDemo}
        onSignOut={handleSignOut}
        pageTitle={currentMeta.title}
        pageBreadcrumb={currentMeta.breadcrumb}
        headerAction={headerAction}
      >
        {session.authProvider === 'firebase' && firebaseUser && !firebaseUser.emailVerified && (
          <EmailVerificationBanner
            email={firebaseUser.email || session.email}
            onResend={resendVerificationEmail}
            onRefresh={handleRefreshVerification}
          />
        )}

        {session.role === 'patient' && currentPatient ? (
          <>
            {route === 'dashboard' && (
              <PatientDashboard
                patient={currentPatient}
                records={patientRecords}
                appointments={patientAppointments}
                language={language}
                reminderCount={patientReminders.filter((r) => r.enabled).length}
                onExportSummaryPdf={() => handleExportPatientSummaryPdf(currentPatient)}
                onNavigate={setRoute}
                onOpenRecord={(rec, tab = 'original') =>
                  setActiveRecordModal({ recordId: rec.id, tab })
                }
                onAddAppointment={handleAddAppointment}
                onNotify={notify}
              />
            )}

            {route === 'vault' && (
              <HealthVaultPage
                patientId={currentPatient.id}
                records={patientRecords}
                language={language}
                onAddRecord={handleAddRecord}
                onOpenRecord={(rec, tab = 'original') =>
                  setActiveRecordModal({ recordId: rec.id, tab })
                }
                onDeleteRecord={handleDeleteRecord}
                onNotify={notify}
              />
            )}

            {route === 'explain' && (
              <ReportExplainerPage
                patientId={currentPatient.id}
                records={patientRecords}
                language={language}
                onAddAndUpdateRecord={handleAddRecord}
                onOpenRecord={(rec, tab = 'ai') =>
                  setActiveRecordModal({ recordId: rec.id, tab })
                }
                onNotify={notify}
              />
            )}

            {route === 'assistant' && (
              <AiAssistantPage
                patient={currentPatient}
                records={patientRecords}
                appointments={patientAppointments}
                reminders={reminders}
                language={language}
                onSaveReminders={setReminders}
                onNavigate={setRoute}
                onNotify={notify}
              />
            )}

            {route === 'qr-card' && (
              <QrHealthCardPage
                patient={currentPatient}
                language={language}
                onSimulateOpenLink={(qrIdentifier) => setLinkedQrToken(qrIdentifier)}
                onNotify={notify}
              />
            )}

            {route === 'centres' && <FindCentresPage language={language} />}

            {route === 'emergency' && (
              <EmergencyAssistancePage
                patient={currentPatient}
                records={patientRecords}
                language={language}
                onNavigate={setRoute}
                onOpenRecord={(rec, tab = 'original') =>
                  setActiveRecordModal({ recordId: rec.id, tab })
                }
              />
            )}

            {route === 'profile' && (
              <PatientProfilePage
                patient={currentPatient}
                language={language}
                onLanguageChange={setLanguage}
                theme={theme}
                onToggleTheme={handleToggleTheme}
                authProvider={session.authProvider}
                emailVerified={session.emailVerified}
                onSignOut={handleSignOut}
                onSaveProfile={handleSaveProfile}
                onExportSummaryPdf={() => handleExportPatientSummaryPdf(currentPatient)}
              />
            )}
          </>
        ) : currentWorker ? (
          <>
            {route === 'worker-scanner' && (
              <QrScannerPage
                patients={allPatientsForLookup}
                language={language}
                onAuthorizePatient={handleWorkerAuthorizePatient}
              />
            )}

            {route === 'worker-centres' && <FindCentresPage language={language} />}

            {(route === 'worker-overview' ||
              route === 'worker-patients' ||
              route === 'worker-logs') && (
              <WorkerDashboardPage
                section={route as WorkerRoute}
                worker={currentWorker}
                patients={allPatientsForLookup}
                records={records}
                accessLogs={effectiveAccessLogs}
                selectedPatient={workerSelectedPatient}
                language={language}
                onSelectPatient={handleWorkerSelectPatient}
                onNavigate={(next) => setRoute(next)}
                onOpenRecord={(rec, tab = 'original') =>
                  setActiveRecordModal({ recordId: rec.id, tab })
                }
                onExportPatientPdf={handleExportPatientSummaryPdf}
                onSaveWorkerProfile={
                  session.authProvider === 'firebase' ? handleSaveWorkerProfile : undefined
                }
              />
            )}
          </>
        ) : null}
      </AppShell>

      {modalRecord && (
        <RecordDetailModal
          record={modalRecord}
          patient={session.role === 'patient' ? currentPatient : (workerSelectedPatient ?? undefined)}
          mode={session.role}
          language={language}
          initialTab={activeRecordModal?.tab ?? 'original'}
          onClose={() => setActiveRecordModal(null)}
          onUpdateRecord={handleUpdateRecord}
          onApproveExtracted={handleApproveExtracted}
          onDeleteRecord={handleDeleteRecord}
          onNotify={notify}
        />
      )}

      <ToastStack notices={notices} onDismiss={dismissNotice} />
      <Analytics />
    </MotionConfig>
  );
}
