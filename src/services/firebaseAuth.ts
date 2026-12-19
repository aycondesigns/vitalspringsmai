import {
  User,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { AccessLog, HealthcareWorker, Patient } from '../types/models';
import { OperationType, auth, db, googleProvider, handleFirestoreError } from './firebase';

export interface DoctorRegistrationInput {
  fullName: string;
  specialty: string;
  organisation: string;
  licenseLabel: string;
  phone: string;
  state: string;
  lga: string;
  email: string;
  password: string;
}

export interface DoctorProfileDraft {
  fullName: string;
  email: string;
  specialty: string;
  organisation: string;
  licenseLabel: string;
  phone: string;
  state: string;
  lga: string;
}

export interface PatientProfileDraft {
  vitalSpringsId: string;
  qrIdentifier: string;
  fullName: string;
  email: string;
  dateOfBirth: string;
  gender: Patient['gender'];
  phone: string;
  address: string;
  state: string;
  lga: string;
  bloodGroup: string;
  genotype?: string;
  allergies: string[];
  medicalConditions: string[];
  currentMedications: string[];
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
}

const PENDING_DOCTOR_KEY = (uid: string) => `vs_pending_doctor_${uid}`;
const PENDING_PATIENT_KEY = (uid: string) => `vs_pending_patient_${uid}`;
const PENDING_ROLE_KEY = (uid: string) => `vs_pending_role_${uid}`;

function clip(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

function clipList(items: string[], maxItems = 20, maxLen = 80): string[] {
  return items
    .map((i) => i.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function mapFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/operation-not-allowed':
      return 'Email/Password sign-in is not yet enabled in Firebase Console. Open Firebase Console -> Authentication -> Sign-in method -> enable Email/Password, or use Continue with Google.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email address. Please sign in or use Forgot password.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Please choose a stronger password (at least 6 characters).';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password. Double-check your details or click Forgot password.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection and try again.';
    default:
      if (error instanceof Error && error.message) return error.message;
      return 'Authentication failed. Please try again.';
  }
}

export function savePendingRole(uid: string, role: 'doctor' | 'patient'): void {
  try {
    localStorage.setItem(PENDING_ROLE_KEY(uid), role);
  } catch {
    // ignore storage errors
  }
}

export function loadPendingRole(uid: string): 'doctor' | 'patient' | null {
  try {
    const val = localStorage.getItem(PENDING_ROLE_KEY(uid));
    return val === 'doctor' || val === 'patient' ? val : null;
  } catch {
    return null;
  }
}

export function clearPendingRole(uid: string): void {
  try {
    localStorage.removeItem(PENDING_ROLE_KEY(uid));
  } catch {
    // ignore storage errors
  }
}

export function savePendingDoctorDraft(uid: string, draft: DoctorProfileDraft): void {
  try {
    localStorage.setItem(PENDING_DOCTOR_KEY(uid), JSON.stringify(draft));
    savePendingRole(uid, 'doctor');
  } catch {
    // ignore storage errors
  }
}

export function loadPendingDoctorDraft(uid: string): DoctorProfileDraft | null {
  try {
    const raw = localStorage.getItem(PENDING_DOCTOR_KEY(uid));
    return raw ? (JSON.parse(raw) as DoctorProfileDraft) : null;
  } catch {
    return null;
  }
}

export function clearPendingDoctorDraft(uid: string): void {
  try {
    localStorage.removeItem(PENDING_DOCTOR_KEY(uid));
  } catch {
    // ignore storage errors
  }
}

export function savePendingPatientDraft(uid: string, draft: PatientProfileDraft): void {
  try {
    localStorage.setItem(PENDING_PATIENT_KEY(uid), JSON.stringify(draft));
    savePendingRole(uid, 'patient');
  } catch {
    // ignore storage errors
  }
}

export function loadPendingPatientDraft(uid: string): PatientProfileDraft | null {
  try {
    const raw = localStorage.getItem(PENDING_PATIENT_KEY(uid));
    return raw ? (JSON.parse(raw) as PatientProfileDraft) : null;
  } catch {
    return null;
  }
}

export function clearPendingPatientDraft(uid: string): void {
  try {
    localStorage.removeItem(PENDING_PATIENT_KEY(uid));
  } catch {
    // ignore storage errors
  }
}

export async function signUpDoctorWithEmail(
  input: DoctorRegistrationInput,
): Promise<{ user: User; verificationSent: boolean }> {
  const cleanEmail = input.email.trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
  const user = cred.user;

  const draft: DoctorProfileDraft = {
    fullName: clip(input.fullName, 120),
    email: clip(user.email || cleanEmail, 160),
    specialty: clip(input.specialty || 'Medical Officer', 100),
    organisation: clip(input.organisation, 140),
    licenseLabel: clip(input.licenseLabel, 80),
    phone: clip(input.phone, 30),
    state: clip(input.state || 'Kwara', 60),
    lga: clip(input.lga || 'Ilorin South', 80),
  };
  savePendingDoctorDraft(user.uid, draft);

  try {
    await updateProfile(user, { displayName: clip(input.fullName, 120) });
  } catch {
    // displayName update is non-fatal
  }

  let verificationSent = false;
  try {
    await sendEmailVerification(user);
    verificationSent = true;
  } catch (err) {
    console.warn('Could not send verification email:', err);
  }

  return { user, verificationSent };
}

export async function signUpPatientWithEmail(
  email: string,
  password: string,
  draft: PatientProfileDraft,
): Promise<{ user: User; verificationSent: boolean }> {
  const cleanEmail = email.trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  const user = cred.user;

  savePendingPatientDraft(user.uid, {
    ...draft,
    email: clip(user.email || cleanEmail, 160),
  });

  try {
    await updateProfile(user, { displayName: clip(draft.fullName, 120) });
  } catch {
    // displayName update is non-fatal
  }

  let verificationSent = false;
  try {
    await sendEmailVerification(user);
    verificationSent = true;
  } catch (err) {
    console.warn('Could not send verification email:', err);
  }

  return { user, verificationSent };
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
  return cred.user;
}

export async function signInWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

export async function resendVerificationEmail(): Promise<void> {
  if (!auth.currentUser) {
    throw new Error('Please sign in first to resend your verification email.');
  }
  await sendEmailVerification(auth.currentUser);
}

export async function refreshCurrentUser(): Promise<User | null> {
  if (!auth.currentUser) return null;
  await auth.currentUser.reload();
  await auth.currentUser.getIdToken(true);
  return auth.currentUser;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

// Firestore read/write helpers (all use handleFirestoreError + explicit bounds)

export async function getUserRole(uid: string): Promise<'doctor' | 'patient' | null> {
  const path = `userRoles/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'userRoles', uid));
    if (!snap.exists()) return null;
    const role = snap.data().role;
    return role === 'doctor' || role === 'patient' ? role : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveUserRole(uid: string, role: 'doctor' | 'patient'): Promise<void> {
  const path = `userRoles/${uid}`;
  try {
    await setDoc(doc(db, 'userRoles', uid), {
      uid,
      role,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function loadDoctorProfile(uid: string): Promise<HealthcareWorker | null> {
  const path = `doctors/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'doctors', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      id: uid,
      name: String(d.fullName || 'Doctor'),
      role: String(d.specialty || 'Medical Officer'),
      specialty: String(d.specialty || 'Medical Officer'),
      organisation: String(d.organisation || ''),
      licenseLabel: String(d.licenseLabel || ''),
      email: String(d.email || ''),
      phone: String(d.phone || ''),
      state: String(d.state || ''),
      lga: String(d.lga || ''),
      emailVerified: Boolean(auth.currentUser?.emailVerified),
      accessPermissions: ['qr_scan', 'patient_search', 'emergency_summary', 'original_documents'],
      isDemoAccount: false,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function saveDoctorProfile(
  uid: string,
  draft: DoctorProfileDraft,
  isCreate: boolean,
): Promise<HealthcareWorker> {
  const path = `doctors/${uid}`;
  const cleanFullName = clip(draft.fullName, 120);
  const cleanSpecialty = clip(draft.specialty || 'Medical Officer', 100);
  const cleanOrg = clip(draft.organisation || 'Independent Practice', 140);
  const cleanLicense = clip(draft.licenseLabel || 'Pending Verification', 80);
  const cleanPhone = clip(draft.phone || '+234 000 000 0000', 30);
  const cleanState = clip(draft.state || 'Kwara', 60);
  const cleanLga = clip(draft.lga || 'Ilorin South', 80);
  const cleanEmail = clip(auth.currentUser?.email || draft.email, 160);

  try {
    if (isCreate) {
      await setDoc(doc(db, 'doctors', uid), {
        ownerId: uid,
        fullName: cleanFullName,
        email: cleanEmail,
        specialty: cleanSpecialty,
        organisation: cleanOrg,
        licenseLabel: cleanLicense,
        phone: cleanPhone,
        state: cleanState,
        lga: cleanLga,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'doctors', uid), {
        fullName: cleanFullName,
        specialty: cleanSpecialty,
        organisation: cleanOrg,
        licenseLabel: cleanLicense,
        phone: cleanPhone,
        state: cleanState,
        lga: cleanLga,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, isCreate ? OperationType.CREATE : OperationType.UPDATE, path);
  }

  return {
    id: uid,
    name: cleanFullName,
    role: cleanSpecialty,
    specialty: cleanSpecialty,
    organisation: cleanOrg,
    licenseLabel: cleanLicense,
    email: cleanEmail,
    phone: cleanPhone,
    state: cleanState,
    lga: cleanLga,
    emailVerified: Boolean(auth.currentUser?.emailVerified),
    accessPermissions: ['qr_scan', 'patient_search', 'emergency_summary', 'original_documents'],
    isDemoAccount: false,
  };
}

export async function loadDoctorAccessLogs(uid: string): Promise<AccessLog[]> {
  const path = `doctors/${uid}/accessLogs`;
  try {
    const q = query(
      collection(db, 'doctors', uid, 'accessLogs'),
      where('workerId', '==', uid),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        const ts = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
        return {
          id: d.id,
          workerId: String(data.workerId || uid),
          workerName: String(data.workerName || ''),
          patientId: String(data.patientId || ''),
          patientName: String(data.patientName || ''),
          accessTime: ts,
          accessMethod: data.accessMethod as AccessLog['accessMethod'],
          accessReason: String(data.accessReason || ''),
        };
      })
      .sort((a, b) => b.accessTime.localeCompare(a.accessTime));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function appendDoctorAccessLog(
  uid: string,
  entry: Omit<AccessLog, 'id' | 'accessTime'>,
): Promise<void> {
  const logId = `log_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `doctors/${uid}/accessLogs/${logId}`;
  try {
    await setDoc(doc(db, 'doctors', uid, 'accessLogs', logId), {
      workerId: uid,
      workerName: clip(entry.workerName, 120),
      patientId: clip(entry.patientId.replace(/[^a-zA-Z0-9_-]/g, '-'), 64),
      patientName: clip(entry.patientName, 120),
      accessMethod: entry.accessMethod,
      accessReason: clip(entry.accessReason, 200),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function loadPatientProfileFromCloud(uid: string): Promise<Patient | null> {
  const path = `patients/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'patients', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      id: String(d.vitalSpringsId || uid),
      fullName: String(d.fullName || 'Patient'),
      dateOfBirth: String(d.dateOfBirth || '1995-01-01'),
      gender: (d.gender as Patient['gender']) || 'Prefer not to say',
      phone: String(d.phone || ''),
      email: String(d.email || ''),
      address: String(d.address || ''),
      state: String(d.state || 'Kwara'),
      lga: String(d.lga || 'Ilorin South'),
      bloodGroup: String(d.bloodGroup || 'Unknown'),
      genotype: d.genotype ? String(d.genotype) : undefined,
      allergies: Array.isArray(d.allergies) ? d.allergies.map(String) : [],
      medicalConditions: Array.isArray(d.medicalConditions) ? d.medicalConditions.map(String) : [],
      currentMedications: Array.isArray(d.currentMedications) ? d.currentMedications.map(String) : [],
      emergencyContact: {
        name: String(d.emergencyContactName || ''),
        relationship: String(d.emergencyContactRelationship || 'Family member'),
        phone: String(d.emergencyContactPhone || ''),
      },
      qrIdentifier: String(d.qrIdentifier || uid),
      isDemoRecord: false,
      createdAt: d.createdAt?.toDate ? d.createdAt.toDate().toISOString() : new Date().toISOString(),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function savePatientProfileToCloud(
  uid: string,
  draft: PatientProfileDraft,
  isCreate: boolean,
): Promise<Patient> {
  const path = `patients/${uid}`;
  const cleanEmail = clip(auth.currentUser?.email || draft.email, 160);
  const payloadBase = {
    fullName: clip(draft.fullName, 120),
    dateOfBirth: clip(draft.dateOfBirth || '', 20),
    gender: draft.gender,
    phone: clip(draft.phone || '+234 000 000 0000', 30),
    address: clip(draft.address || '', 200),
    state: clip(draft.state || 'Kwara', 60),
    lga: clip(draft.lga || 'Ilorin South', 80),
    bloodGroup: clip(draft.bloodGroup || 'Unknown', 20),
    genotype: clip(draft.genotype || '', 10),
    allergies: clipList(draft.allergies, 20, 80),
    medicalConditions: clipList(draft.medicalConditions, 20, 80),
    currentMedications: clipList(draft.currentMedications, 20, 100),
    emergencyContactName: clip(draft.emergencyContactName || '', 120),
    emergencyContactRelationship: clip(draft.emergencyContactRelationship || '', 60),
    emergencyContactPhone: clip(draft.emergencyContactPhone || '', 30),
  };

  try {
    if (isCreate) {
      await setDoc(doc(db, 'patients', uid), {
        ownerId: uid,
        vitalSpringsId: clip(draft.vitalSpringsId, 40),
        qrIdentifier: clip(draft.qrIdentifier, 80),
        email: cleanEmail,
        ...payloadBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'patients', uid), {
        ...payloadBase,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, isCreate ? OperationType.CREATE : OperationType.UPDATE, path);
  }

  return {
    id: draft.vitalSpringsId,
    fullName: payloadBase.fullName,
    dateOfBirth: payloadBase.dateOfBirth || '1995-01-01',
    gender: payloadBase.gender,
    phone: payloadBase.phone,
    email: cleanEmail,
    address: payloadBase.address,
    state: payloadBase.state,
    lga: payloadBase.lga,
    bloodGroup: payloadBase.bloodGroup,
    genotype: payloadBase.genotype || undefined,
    allergies: payloadBase.allergies,
    medicalConditions: payloadBase.medicalConditions,
    currentMedications: payloadBase.currentMedications,
    emergencyContact: {
      name: payloadBase.emergencyContactName,
      relationship: payloadBase.emergencyContactRelationship || 'Family member',
      phone: payloadBase.emergencyContactPhone,
    },
    qrIdentifier: draft.qrIdentifier,
    isDemoRecord: false,
    createdAt: new Date().toISOString(),
  };
}
