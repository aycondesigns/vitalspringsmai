import { FormEvent, useState } from 'react';
import {
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Globe,
  User,
  Mail,
  Sun,
  Moon,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { Avatar } from '../components/Avatar';
import { BLOOD_GROUPS, NIGERIAN_STATES, formatNigerianPhone } from '../data/ngLocations';
import { LANGUAGE_OPTIONS, UI_COPY } from '../data/i18n';
import { AppLanguage, Patient, ThemeMode } from '../types/models';
import { DoctorRegistrationInput } from '../services/firebaseAuth';
import authHeroImg from '../assets/images/auth_hero_nigeria_1797669886282.jpg';

interface AuthPageProps {
  demoPatients: Patient[];
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  initialMode?: 'login' | 'register';
  onBackHome?: () => void;
  onSignIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onGoogleSignIn: () => Promise<{ ok: boolean; error?: string }>;
  onResetPassword: (email: string) => Promise<{ ok: boolean; error?: string }>;
  onRegisterDoctor: (
    data: DoctorRegistrationInput,
  ) => Promise<{ ok: boolean; error?: string; verificationSent?: boolean }>;
  onRegisterPatient: (data: {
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
  }) => Promise<{ ok: boolean; error?: string; patient?: Patient; verificationSent?: boolean }>;
  onDemoPatientLogin: (patientId: string) => void;
  onDemoWorkerLogin: () => void;
}

const DOCTOR_SPECIALTIES = [
  'Medical Officer',
  'Emergency Physician',
  'Family Physician',
  'Internal Medicine',
  'Paediatrician',
  'Obstetrics & Gynaecology',
  'Surgeon',
  'Registered Nurse',
  'Pharmacist',
  'Medical Laboratory Scientist',
];

export function AuthPage({
  demoPatients,
  language,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  initialMode = 'login',
  onBackHome,
  onSignIn,
  onGoogleSignIn,
  onResetPassword,
  onRegisterDoctor,
  onRegisterPatient,
  onDemoPatientLogin,
  onDemoWorkerLogin,
}: AuthPageProps) {
  const copy = UI_COPY[language];
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [registerRole, setRegisterRole] = useState<'patient' | 'doctor'>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Forgot password state
  const [resetEmail, setResetEmail] = useState('');

  // Shared / Patient register state
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Patient['gender']>('Female');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [stateName, setStateName] = useState('Kwara');
  const [lga, setLga] = useState('Ilorin South');
  const [bloodGroup, setBloodGroup] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactRelationship, setEmergencyContactRelationship] = useState('Family member');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [allergies, setAllergies] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');
  const [currentMedications, setCurrentMedications] = useState('');

  // Doctor register state
  const [docFullName, setDocFullName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState(DOCTOR_SPECIALTIES[0]);
  const [docOrganisation, setDocOrganisation] = useState('');
  const [docLicense, setDocLicense] = useState('');
  const [docPhone, setDocPhone] = useState('');
  const [docState, setDocState] = useState('Kwara');
  const [docLga, setDocLga] = useState('Ilorin South');
  const [docEmail, setDocEmail] = useState('');
  const [docPassword, setDocPassword] = useState('');

  const lgasForState = NIGERIAN_STATES[stateName] ?? ['Other LGA'];
  const docLgasForState = NIGERIAN_STATES[docState] ?? ['Other LGA'];

  const handleStateChange = (nextState: string) => {
    setStateName(nextState);
    const nextLgas = NIGERIAN_STATES[nextState] ?? ['Other LGA'];
    setLga(nextLgas[0]);
  };

  const handleDocStateChange = (nextState: string) => {
    setDocState(nextState);
    const nextLgas = NIGERIAN_STATES[nextState] ?? ['Other LGA'];
    setDocLga(nextLgas[0]);
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!loginEmail.trim() || !loginPassword) {
      setError('Please enter both your email address and password.');
      return;
    }
    setBusy(true);
    const result = await onSignIn(loginEmail.trim(), loginPassword);
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? 'Could not sign in. Please check your details.');
    }
  };

  const handleGoogleClick = async () => {
    setError('');
    setSuccess('');
    setBusy(true);
    const result = await onGoogleSignIn();
    setBusy(false);
    if (!result.ok && result.error) {
      setError(result.error);
    }
  };

  const handleForgotSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setBusy(true);
    const result = await onResetPassword(resetEmail.trim());
    setBusy(false);
    if (!result.ok) {
      setError(result.error ?? 'Could not send reset email. Please try again.');
      return;
    }
    setSuccess(
      `Password reset link sent to ${resetEmail.trim()}. Check your inbox (and spam folder) to choose a new password.`,
    );
  };

  const handleDoctorRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!docFullName.trim()) return setError('Please enter your full name.');
    if (!docOrganisation.trim()) return setError('Please enter your hospital or clinic name.');
    if (!docLicense.trim()) return setError('Please enter your MDCN or professional license ID.');
    if (!docPhone.trim() || docPhone.replace(/\D/g, '').length < 10) {
      return setError('Please enter a valid Nigerian phone number (e.g. 0803 123 4567).');
    }
    if (!docEmail.trim() || !docEmail.includes('@')) {
      return setError('Please enter a valid work or personal email address.');
    }
    if (docPassword.length < 6) {
      return setError('Please choose a password of at least 6 characters.');
    }

    setBusy(true);
    const result = await onRegisterDoctor({
      fullName: docFullName.trim(),
      specialty: docSpecialty,
      organisation: docOrganisation.trim(),
      licenseLabel: docLicense.trim(),
      phone: formatNigerianPhone(docPhone.trim()),
      state: docState,
      lga: docLga,
      email: docEmail.trim().toLowerCase(),
      password: docPassword,
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.error ?? 'Could not create your doctor account.');
      return;
    }
    setSuccess(
      result.verificationSent
        ? `Doctor account created! A confirmation email has been sent to ${docEmail.trim()}.`
        : 'Doctor account created! You can resend your confirmation email inside the portal.',
    );
  };

  const handleRegisterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!fullName.trim()) return setError('Please enter your full name.');
    if (!dateOfBirth) return setError('Please select your date of birth.');
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      return setError('Please enter a valid Nigerian phone number (e.g. 0803 123 4567).');
    }
    if (!email.trim() || !email.includes('@')) {
      return setError('Please enter a valid email address.');
    }
    if (password.length < 6) {
      return setError('Please choose a password of at least 6 characters.');
    }
    if (!emergencyContactName.trim() || !emergencyContactPhone.trim()) {
      return setError('Please provide an emergency contact name and phone number.');
    }

    setBusy(true);
    const result = await onRegisterPatient({
      fullName: fullName.trim(),
      dateOfBirth,
      gender,
      phone: formatNigerianPhone(phone.trim()),
      email: email.trim().toLowerCase(),
      password,
      address: address.trim() || `${lga}, ${stateName} State`,
      state: stateName,
      lga,
      bloodGroup: bloodGroup || 'Unknown',
      emergencyContactName: emergencyContactName.trim(),
      emergencyContactRelationship: emergencyContactRelationship.trim() || 'Family member',
      emergencyContactPhone: formatNigerianPhone(emergencyContactPhone.trim()),
      allergies,
      medicalConditions,
      currentMedications,
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.error ?? 'Could not complete registration.');
      return;
    }
    setSuccess(
      result.verificationSent
        ? `Welcome! Your VitalSprings ID (${result.patient?.id}) is ready and a confirmation email was sent to ${email.trim()}.`
        : `Welcome! Your VitalSprings ID (${result.patient?.id}) has been created.`,
    );
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#F8FAF7] dark:bg-[#0B1210]">
      {/* Left editorial panel */}
      <div className="hidden lg:flex lg:col-span-5 relative overflow-hidden bg-[#083B2B] text-white">
        <img
          src={authHeroImg}
          alt="Modern sunlit clinic interior in Nigeria with forest green wall tiles"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#062118] via-[#083B2B]/72 to-[#083B2B]/42" />

        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-12 w-full">
          <button
            type="button"
            onClick={onBackHome}
            className="w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40BFA0] rounded-lg"
          >
            <BrandMark inverted />
          </button>

          <div className="max-w-md space-y-5">
            <h1 className="font-display text-3xl xl:text-[38px] font-extrabold leading-[1.12] tracking-tight text-balance">
              {copy.auth.heroTitle}
            </h1>
            <p className="text-[15px] text-[#DDF4E8]/90 leading-relaxed">{copy.auth.heroBody}</p>
            <div className="pt-2 space-y-2.5 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#40BFA0] shrink-0 mt-0.5" />
                <span>{copy.modal.preservedNotice}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#40BFA0] shrink-0 mt-0.5" />
                <span>
                  Verified accounts for both patients and doctors with email confirmation &amp;
                  password reset.
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-white/65">
            Secured with Firebase Authentication &amp; Cloud Firestore
          </p>
        </div>
      </div>

      {/* Right auth workspace */}
      <div className="lg:col-span-7 flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-14 xl:px-20 overflow-y-auto">
        <div className="w-full max-w-xl mx-auto">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <BrandMark size="sm" />
              </div>
              {onBackHome && (
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#556660] hover:text-[#087F5B] dark:text-[#9EB5AA] dark:hover:text-[#6CE0BC] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to home</span>
                </button>
              )}
            </div>
            <div className="ml-auto flex items-center gap-2">
              {onToggleTheme && (
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                  title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                  className="p-2 rounded-lg bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] text-[#087F5B] dark:text-[#6CE0BC] hover:border-[#087F5B] transition-colors"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
              <div className="flex items-center gap-1.5 text-xs text-[#556660] bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-lg px-2.5 py-1.5">
                <Globe className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" aria-hidden="true" />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
                  aria-label={copy.labels.language}
                  className="bg-transparent text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] focus-visible:outline-none cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {mode !== 'forgot' && (
            <div className="flex items-center gap-1 p-1 bg-[#E9EEEC] rounded-lg w-fit mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccess('');
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white text-[#087F5B] shadow-xs'
                    : 'text-[#556660] hover:text-[#202B27]'
                }`}
              >
                {copy.auth.signInTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                  setSuccess('');
                }}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white text-[#087F5B] shadow-xs'
                    : 'text-[#556660] hover:text-[#202B27]'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] text-sm text-[#8F2424]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-[#EEF8F2] border border-[#BFE8D4] text-sm text-[#087F5B]">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {mode === 'forgot' ? (
            <div className="space-y-5">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccess('');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#087F5B] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Sign In</span>
              </button>

              <div>
                <h2 className="font-display text-2xl font-bold text-[#202B27]">
                  Reset your password
                </h2>
                <p className="text-sm text-[#556660] mt-1">
                  Enter the email address for your doctor or patient account. We will send you a
                  secure password reset link.
                </p>
              </div>

              <form
                onSubmit={handleForgotSubmit}
                className="bg-white border border-[#E0E7E3] rounded-2xl p-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="reset-email"
                    className="block text-sm font-medium text-[#202B27] mb-1.5"
                  >
                    {copy.auth.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="h-4 w-4 text-[#556660] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reset-email"
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="doctor@hospital.ng or you@example.com"
                      autoComplete="email"
                      className="w-full h-11 pl-10 pr-3.5 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{busy ? 'Sending link...' : 'Send Password Reset Email'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          ) : mode === 'login' ? (
            /* SIGN IN VIEW */
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#202B27]">
                  {copy.auth.signInHeading}
                </h2>
                <p className="text-sm text-[#556660] mt-1">
                  Sign in as a doctor or patient, or explore with a demo profile below.
                </p>
              </div>

              <div className="bg-white border border-[#E0E7E3] rounded-2xl p-6 space-y-4">
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-sm font-medium text-[#202B27] mb-1.5"
                    >
                      {copy.auth.emailLabel}
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:border-[#087F5B]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="login-password"
                        className="block text-sm font-medium text-[#202B27]"
                      >
                        {copy.auth.passwordLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetEmail(loginEmail);
                          setError('');
                          setSuccess('');
                          setMode('forgot');
                        }}
                        className="text-xs font-semibold text-[#087F5B] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••"
                        autoComplete="current-password"
                        className="w-full h-11 pl-3.5 pr-11 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B] focus-visible:border-[#087F5B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#556660] hover:text-[#202B27]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{busy ? '...' : copy.auth.signInBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="flex items-center gap-3 py-1">
                  <div className="flex-1 h-px bg-[#EDF2EE]" />
                  <span className="text-xs text-[#556660]">or</span>
                  <div className="flex-1 h-px bg-[#EDF2EE]" />
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleGoogleClick}
                  className="w-full h-11 rounded-lg border border-[#CFD9D4] bg-white hover:bg-[#F9FBFA] disabled:opacity-60 text-sm font-semibold text-[#202B27] flex items-center justify-center gap-2.5 transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1A12 12 0 0 0 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.26a12 12 0 0 0 0 10.78l4.01-3.1Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0 12 12 0 0 0 1.26 6.61l4.01 3.1C6.22 6.86 8.87 4.75 12 4.75Z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <p className="text-xs text-[#556660] flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#087F5B] shrink-0" />
                  <span>Real accounts store profiles in Cloud Firestore with email verification.</span>
                </p>
              </div>

              {/* Quick Demo Access */}
              <div className="space-y-3 pt-1">
                <p className="text-xs font-medium text-[#556660]">{copy.auth.quickDemoLabel}</p>

                <div className="grid sm:grid-cols-2 gap-2.5">
                  {demoPatients.slice(0, 2).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onDemoPatientLogin(p.id)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[#E0E7E3] hover:border-[#087F5B] text-left transition-colors"
                    >
                      <Avatar name={p.fullName} src={p.avatarUrl} size="md" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#202B27] truncate">{p.fullName}</p>
                        <p className="text-xs text-[#556660] font-mono tabular-nums truncate">
                          {p.id} · {p.lga}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onDemoWorkerLogin}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl bg-[#EEF8F2] border border-[#BFE8D4] hover:border-[#087F5B] text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#087F5B] text-white flex items-center justify-center shrink-0">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#087F5B]">
                        {copy.auth.workerDemoTitle}
                      </p>
                      <p className="text-xs text-[#556660]">{copy.auth.workerDemoSub}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#087F5B] shrink-0" />
                </button>
              </div>
            </div>
          ) : (
            /* CREATE ACCOUNT VIEW (PATIENT OR DOCTOR) */
            <div className="space-y-5">
              {/* Role switcher */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setRegisterRole('patient');
                    setError('');
                    setSuccess('');
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-colors flex items-center gap-2.5 ${
                    registerRole === 'patient'
                      ? 'bg-white border-[#087F5B] ring-1 ring-[#087F5B] text-[#087F5B]'
                      : 'bg-white border-[#E0E7E3] text-[#556660] hover:text-[#202B27]'
                  }`}
                >
                  <User className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold leading-tight">Patient</p>
                    <p className="text-[11px] opacity-80">Health Vault &amp; QR card</p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRegisterRole('doctor');
                    setError('');
                    setSuccess('');
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-colors flex items-center gap-2.5 ${
                    registerRole === 'doctor'
                      ? 'bg-white border-[#087F5B] ring-1 ring-[#087F5B] text-[#087F5B]'
                      : 'bg-white border-[#E0E7E3] text-[#556660] hover:text-[#202B27]'
                  }`}
                >
                  <Stethoscope className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold leading-tight">Doctor / Clinician</p>
                    <p className="text-[11px] opacity-80">Hospital &amp; QR scanner</p>
                  </div>
                </button>
              </div>

              {registerRole === 'doctor' ? (
                <>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#202B27]">
                      Create your Doctor account
                    </h2>
                    <p className="text-sm text-[#556660] mt-1">
                      Your credentials and hospital details are stored securely. We will send a
                      confirmation email to verify your address.
                    </p>
                  </div>

                  <form
                    onSubmit={handleDoctorRegisterSubmit}
                    className="bg-white border border-[#E0E7E3] rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          Full name &amp; title *
                        </label>
                        <input
                          type="text"
                          required
                          value={docFullName}
                          onChange={(e) => setDocFullName(e.target.value)}
                          placeholder="Dr. Aisha Mohammed"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          Specialty / Role *
                        </label>
                        <select
                          value={docSpecialty}
                          onChange={(e) => setDocSpecialty(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          {DOCTOR_SPECIALTIES.map((sp) => (
                            <option key={sp} value={sp}>
                              {sp}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          MDCN / License ID *
                        </label>
                        <input
                          type="text"
                          required
                          value={docLicense}
                          onChange={(e) => setDocLicense(e.target.value)}
                          placeholder="MDCN/R/48219"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          Hospital / Clinic / Organisation *
                        </label>
                        <input
                          type="text"
                          required
                          value={docOrganisation}
                          onChange={(e) => setDocOrganisation(e.target.value)}
                          placeholder="University of Ilorin Teaching Hospital"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.phone} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={docPhone}
                          onChange={(e) => setDocPhone(e.target.value)}
                          placeholder="0803 123 4567"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.auth.emailLabel} *
                        </label>
                        <input
                          type="email"
                          required
                          value={docEmail}
                          onChange={(e) => setDocEmail(e.target.value)}
                          placeholder="doctor@hospital.ng"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.state} *
                        </label>
                        <select
                          value={docState}
                          onChange={(e) => handleDocStateChange(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          {Object.keys(NIGERIAN_STATES).map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.lga} *
                        </label>
                        <select
                          value={docLga}
                          onChange={(e) => setDocLga(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          {docLgasForState.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.auth.passwordLabel} *
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={docPassword}
                            onChange={(e) => setDocPassword(e.target.value)}
                            placeholder="At least 6 characters"
                            className="w-full h-10 pl-3 pr-10 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#556660]"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-[#556660] flex items-start gap-2 pt-1">
                      <Mail className="h-4 w-4 text-[#087F5B] shrink-0 mt-0.5" />
                      <span>
                        A confirmation email will be sent to verify your account before syncing your
                        clinician profile to Firestore.
                      </span>
                    </p>

                    <button
                      type="submit"
                      disabled={busy}
                      className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>
                        {busy ? 'Creating account...' : 'Create Doctor Account & Send Verification'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#202B27]">
                      {copy.auth.registerHeading}
                    </h2>
                    <p className="text-sm text-[#556660] mt-1">{copy.auth.registerSub}</p>
                  </div>

                  <form
                    onSubmit={handleRegisterSubmit}
                    className="bg-white border border-[#E0E7E3] rounded-2xl p-5 sm:p-6 space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.fullName} *
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Aisha Abdullahi"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.dob} *
                        </label>
                        <input
                          type="date"
                          required
                          value={dateOfBirth}
                          onChange={(e) => setDateOfBirth(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.gender} *
                        </label>
                        <select
                          value={gender}
                          onChange={(e) => setGender(e.target.value as Patient['gender'])}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          <option value="Female">
                            {
                              {
                                en: 'Female',
                                yo: 'Obinrin',
                                ha: 'Mace',
                                nup: 'Nyizagi',
                                bba: 'Kɔ̃kuro',
                                bqc: 'Nɔ́gba',
                                ff: 'Debbo',
                              }[language]
                            }
                          </option>
                          <option value="Male">
                            {
                              {
                                en: 'Male',
                                yo: 'Okunrin',
                                ha: 'Namiji',
                                nup: 'Bagi',
                                bba: 'Tɔ̃ɔ',
                                bqc: 'Gbɛ̃',
                                ff: 'Gorko',
                              }[language]
                            }
                          </option>
                          <option value="Other">
                            {
                              {
                                en: 'Other',
                                yo: 'Mìíràn',
                                ha: 'Wani',
                                nup: 'Mìíràn',
                                bba: 'Tɔnɑ',
                                bqc: 'Gɛ̀',
                                ff: 'Goɗɗo',
                              }[language]
                            }
                          </option>
                          <option value="Prefer not to say">
                            {
                              {
                                en: 'Prefer not to say',
                                yo: 'Mi ò fẹ́ sọ',
                                ha: 'Ba na son fada',
                                nup: 'Mì ò fẹ́ sọ',
                                bba: 'Nɛ̃ ǹ sɔ̃',
                                bqc: 'Mà kò sɔ̃',
                                ff: 'Mi yidii haalde',
                              }[language]
                            }
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.phone} *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0803 123 4567"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.auth.emailLabel} *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.auth.passwordLabel} *
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••"
                            className="w-full h-10 pl-3 pr-10 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#556660]"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.state} *
                        </label>
                        <select
                          value={stateName}
                          onChange={(e) => handleStateChange(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          {Object.keys(NIGERIAN_STATES).map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.lga} *
                        </label>
                        <select
                          value={lga}
                          onChange={(e) => setLga(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          {lgasForState.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.address}
                        </label>
                        <input
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="12 Unity Road, Ilorin"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#202B27] mb-1">
                          {copy.profile.bloodGroup}
                        </label>
                        <select
                          value={bloodGroup}
                          onChange={(e) => setBloodGroup(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        >
                          <option value="">{copy.statuses.notSet}</option>
                          {BLOOD_GROUPS.map((bg) => (
                            <option key={bg} value={bg}>
                              {bg}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#EDF2EE] space-y-3">
                      <p className="text-sm font-semibold text-[#087F5B]">
                        {copy.profile.emergencyContact}
                      </p>
                      <div className="grid sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          required
                          value={emergencyContactName}
                          onChange={(e) => setEmergencyContactName(e.target.value)}
                          placeholder={`${copy.profile.fullName} *`}
                          className="h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                        <input
                          type="text"
                          value={emergencyContactRelationship}
                          onChange={(e) => setEmergencyContactRelationship(e.target.value)}
                          placeholder={
                            {
                              en: 'Relationship',
                              yo: 'Ìbátan',
                              ha: 'Alaƙa',
                              nup: 'Ìbátan',
                              bba: 'Ìbátan',
                              bqc: 'Ìbátan',
                              ff: 'Jokkondiral',
                            }[language]
                          }
                          className="h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                        <input
                          type="tel"
                          required
                          value={emergencyContactPhone}
                          onChange={(e) => setEmergencyContactPhone(e.target.value)}
                          placeholder="0805 000 0000 *"
                          className="h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#EDF2EE] space-y-3">
                      <p className="text-sm font-semibold text-[#087F5B]">
                        {copy.profile.clinicalSummary}
                      </p>
                      <div>
                        <label className="block text-xs font-medium text-[#556660] mb-1">
                          {copy.profile.allergiesLabel}
                        </label>
                        <input
                          type="text"
                          value={allergies}
                          onChange={(e) => setAllergies(e.target.value)}
                          placeholder="Penicillin, Peanuts"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#556660] mb-1">
                          {copy.profile.conditionsLabel}
                        </label>
                        <input
                          type="text"
                          value={medicalConditions}
                          onChange={(e) => setMedicalConditions(e.target.value)}
                          placeholder="Asthma, Hypertension"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#556660] mb-1">
                          {copy.profile.medicationsLabel}
                        </label>
                        <input
                          type="text"
                          value={currentMedications}
                          onChange={(e) => setCurrentMedications(e.target.value)}
                          placeholder="Salbutamol inhaler, Metformin 500mg"
                          className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                        />
                      </div>
                    </div>

                    <p className="text-xs text-[#556660] flex items-start gap-2">
                      <Mail className="h-4 w-4 text-[#087F5B] shrink-0 mt-0.5" />
                      <span>
                        A confirmation email will be sent to verify your address and sync your
                        profile securely.
                      </span>
                    </p>

                    <button
                      type="submit"
                      disabled={busy}
                      className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>{busy ? '...' : copy.auth.registerBtn}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
