import { FormEvent, useState } from 'react';
import {
  Save,
  CheckCircle2,
  FileDown,
  ShieldCheck,
  Bell,
  Moon,
  Sun,
  Globe,
  LogOut,
  UserRound,
} from 'lucide-react';
import { AppLanguage, Patient, ThemeMode } from '../types/models';
import { BLOOD_GROUPS, NIGERIAN_STATES, formatNigerianPhone } from '../data/ngLocations';
import { LANGUAGE_OPTIONS, UI_COPY } from '../data/i18n';
import { splitCommaItems } from '../utils/format';
import { SectionReveal } from '../components/MotionPrimitives';

interface PatientProfilePageProps {
  patient: Patient;
  language: AppLanguage;
  onLanguageChange?: (lang: AppLanguage) => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
  authProvider?: 'firebase' | 'demo';
  emailVerified?: boolean;
  onSignOut?: () => void;
  onSaveProfile: (updated: Patient) => void;
  onExportSummaryPdf?: () => void;
}

const PREFS_KEY = 'vitalsprings_local_prefs_v1';

interface LocalPrefs {
  medicationAlerts: boolean;
  appointmentAlerts: boolean;
  qrAccessSummary: boolean;
}

function loadLocalPrefs(): LocalPrefs {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalPrefs>;
      return {
        medicationAlerts: parsed.medicationAlerts ?? true,
        appointmentAlerts: parsed.appointmentAlerts ?? true,
        qrAccessSummary: parsed.qrAccessSummary ?? true,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { medicationAlerts: true, appointmentAlerts: true, qrAccessSummary: true };
}

const GENDER_LABELS: Record<AppLanguage, Record<Patient['gender'], string>> = {
  en: { Female: 'Female', Male: 'Male', Other: 'Other', 'Prefer not to say': 'Prefer not to say' },
  yo: { Female: 'Obinrin', Male: 'Okunrin', Other: 'Mìíràn', 'Prefer not to say': 'Mi ò fẹ́ sọ' },
  ha: { Female: 'Mace', Male: 'Namiji', Other: 'Wani', 'Prefer not to say': 'Ba na son fada' },
  nup: { Female: 'Nyizagi', Male: 'Bagi', Other: 'Mìíràn', 'Prefer not to say': 'Mì ò fẹ́ sọ' },
  bba: { Female: 'Kɔ̃kuro', Male: 'Tɔ̃ɔ', Other: 'Tɔnɑ', 'Prefer not to say': 'Nɛ̃ ǹ sɔ̃' },
  bqc: { Female: 'Nɔ́gba', Male: 'Gbɛ̃', Other: 'Gɛ̀', 'Prefer not to say': 'Mà kò sɔ̃' },
  ff: { Female: 'Debbo', Male: 'Gorko', Other: 'Goɗɗo', 'Prefer not to say': 'Mi yidii haalde' },
};

const EC_PLACEHOLDERS: Record<AppLanguage, { name: string; rel: string }> = {
  en: { name: 'Full name', rel: 'Relationship' },
  yo: { name: 'Orúkọ kíkún', rel: 'Ìbátan' },
  ha: { name: 'Cikakken suna', rel: 'Alaƙa' },
  nup: { name: 'Sunan kpàkàtà', rel: 'Ìbátan' },
  bba: { name: 'Yĩsiru kpuro', rel: 'Ìbátan' },
  bqc: { name: 'Tó kpàkàtà', rel: 'Ìbátan' },
  ff: { name: 'Innde timmunde', rel: 'Jokkondiral' },
};

export function PatientProfilePage({
  patient,
  language,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  authProvider = 'demo',
  emailVerified,
  onSignOut,
  onSaveProfile,
  onExportSummaryPdf,
}: PatientProfilePageProps) {
  const copy = UI_COPY[language];
  const genderLabels = GENDER_LABELS[language];
  const ecPlaceholder = EC_PLACEHOLDERS[language];

  const [fullName, setFullName] = useState(patient.fullName);
  const [dateOfBirth, setDateOfBirth] = useState(patient.dateOfBirth);
  const [gender, setGender] = useState<Patient['gender']>(patient.gender);
  const [phone, setPhone] = useState(patient.phone);
  const [address, setAddress] = useState(patient.address);
  const [stateName, setStateName] = useState(patient.state);
  const [lga, setLga] = useState(patient.lga);
  const [bloodGroup, setBloodGroup] = useState(patient.bloodGroup ?? 'Unknown');
  const [genotype, setGenotype] = useState(patient.genotype ?? '');
  const [allergies, setAllergies] = useState(patient.allergies.join(', '));
  const [conditions, setConditions] = useState(patient.medicalConditions.join(', '));
  const [medications, setMedications] = useState(patient.currentMedications.join(', '));
  const [ecName, setEcName] = useState(patient.emergencyContact.name);
  const [ecRel, setEcRel] = useState(patient.emergencyContact.relationship);
  const [ecPhone, setEcPhone] = useState(patient.emergencyContact.phone);
  const [savedBanner, setSavedBanner] = useState(false);
  const [prefs, setPrefs] = useState<LocalPrefs>(() => loadLocalPrefs());

  const togglePref = (key: keyof LocalPrefs) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const lgas = NIGERIAN_STATES[stateName] ?? [lga];

  const handleStateChange = (nextState: string) => {
    setStateName(nextState);
    const list = NIGERIAN_STATES[nextState];
    if (list && list.length > 0) setLga(list[0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const updated: Patient = {
      ...patient,
      fullName: fullName.trim() || patient.fullName,
      dateOfBirth,
      gender,
      phone: formatNigerianPhone(phone.trim()),
      address: address.trim(),
      state: stateName,
      lga,
      bloodGroup,
      genotype: genotype.trim() || undefined,
      allergies: splitCommaItems(allergies),
      medicalConditions: splitCommaItems(conditions),
      currentMedications: splitCommaItems(medications),
      emergencyContact: {
        name: ecName.trim(),
        relationship: ecRel.trim() || copy.profile.emergencyContact,
        phone: formatNigerianPhone(ecPhone.trim()),
      },
    };
    onSaveProfile(updated);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2600);
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Account & Summary Header */}
      <SectionReveal y={8}>
        <section className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-11 w-11 rounded-xl bg-[#DDF4E8] dark:bg-[#182722] text-[#087F5B] dark:text-[#40BFA0] flex items-center justify-center shrink-0">
              <UserRound className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#202B27] dark:text-[#ECF4F0]">
                {patient.fullName}
              </h2>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5 font-mono tabular-nums">
                {patient.id} · {patient.email}
              </p>
              <p className="text-xs text-[#087F5B] dark:text-[#6CE0BC] font-medium mt-1">
                {authProvider === 'firebase'
                  ? emailVerified
                    ? 'Verified cloud account · Synced to Firestore'
                    : 'Cloud account · Email verification pending'
                  : 'Local demo profile · Saved in this browser'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onExportSummaryPdf && (
              <button
                type="button"
                onClick={onExportSummaryPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#BFE8D4] dark:border-[#2D463D] bg-[#EEF8F2] dark:bg-[#182722] hover:bg-[#DDF4E8] text-[#087F5B] dark:text-[#6CE0BC] text-xs font-semibold transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Export Summary PDF</span>
              </button>
            )}
            {onSignOut && (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E0E7E3] dark:border-[#22362F] text-xs font-semibold text-[#556660] hover:text-[#8F2424] hover:border-[#F2C9C9] transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{copy.nav.signOut}</span>
              </button>
            )}
          </div>
        </section>
      </SectionReveal>

      <form onSubmit={handleSubmit} className="space-y-6">
        {savedBanner && (
          <div className="p-3.5 rounded-xl bg-[#EEF8F2] dark:bg-[#14251E] border border-[#BFE8D4] dark:border-[#22362F] text-sm text-[#083B2B] dark:text-[#DDF4E8] flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0]" />
            <span>{copy.profile.savedMessage}</span>
          </div>
        )}

        <SectionReveal
          delay={0.04}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.profile.personalDetails}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.fullName}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.dob}
              </label>
              <input
                type="date"
                required
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.gender}
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Patient['gender'])}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm"
              >
                <option value="Female">{genderLabels.Female}</option>
                <option value="Male">{genderLabels.Male}</option>
                <option value="Other">{genderLabels.Other}</option>
                <option value="Prefer not to say">{genderLabels['Prefer not to say']}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.phone}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.email}
              </label>
              <input
                type="email"
                disabled
                value={patient.email}
                className="w-full h-10 px-3 rounded-xl border border-[#E0E7E3] bg-[#F8FAF7] text-sm text-[#556660]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.state}
              </label>
              <select
                value={stateName}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm"
              >
                {Object.keys(NIGERIAN_STATES).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.lga}
              </label>
              <select
                value={lga}
                onChange={(e) => setLga(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm"
              >
                {lgas.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.address}
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal
          delay={0.07}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.profile.clinicalSummary}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.bloodGroup}
              </label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm"
              >
                {BLOOD_GROUPS.map((bg) => (
                  <option key={bg} value={bg}>
                    {bg}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.genotype}
              </label>
              <input
                type="text"
                value={genotype}
                onChange={(e) => setGenotype(e.target.value)}
                placeholder="AA, AS, SS"
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.allergiesLabel}
              </label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                placeholder="Penicillin, Sulfa drugs"
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.conditionsLabel}
              </label>
              <input
                type="text"
                value={conditions}
                onChange={(e) => setConditions(e.target.value)}
                placeholder="Mild asthma, Hypertension"
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.profile.medicationsLabel}
              </label>
              <input
                type="text"
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
                placeholder="Salbutamol inhaler, Amlodipine 5mg daily"
                className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
              />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal
          delay={0.1}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4"
        >
          <h2 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.profile.emergencyContact}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              type="text"
              required
              value={ecName}
              onChange={(e) => setEcName(e.target.value)}
              placeholder={ecPlaceholder.name}
              className="h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
            />
            <input
              type="text"
              value={ecRel}
              onChange={(e) => setEcRel(e.target.value)}
              placeholder={ecPlaceholder.rel}
              className="h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
            />
            <input
              type="tel"
              required
              value={ecPhone}
              onChange={(e) => setEcPhone(e.target.value)}
              placeholder="+234 805 000 0000"
              className="h-10 px-3 rounded-xl border border-[#CFD9D4] text-sm"
            />
          </div>
        </SectionReveal>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold transition-colors active:scale-[0.98]"
          >
            <Save className="h-4 w-4" />
            <span>{copy.profile.saveChanges}</span>
          </button>
        </div>
      </form>

      {/* Preferences, Privacy & Security */}
      <div className="grid md:grid-cols-2 gap-4">
        <SectionReveal
          delay={0.12}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0]" />
            <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
              Preferences &amp; Reminders
            </h3>
          </div>

          <div className="space-y-3 text-sm">
            {onToggleTheme && (
              <div className="flex items-center justify-between gap-3">
                <span className="text-[#202B27] dark:text-[#ECF4F0]">Appearance</span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] hover:bg-[#EEF8F2] dark:hover:bg-[#182722]"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                      <span>Dark Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 text-[#087F5B]" />
                      <span>Light Mode</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {onLanguageChange && (
              <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                <span className="inline-flex items-center gap-1.5 text-[#202B27] dark:text-[#ECF4F0]">
                  <Globe className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                  <span>Language</span>
                </span>
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
                  aria-label="Language"
                  className="h-8 px-2.5 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] text-xs font-medium bg-white"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(
              [
                ['medicationAlerts', 'Show Vitality medication reminders'],
                ['appointmentAlerts', 'Highlight upcoming appointments'],
                ['qrAccessSummary', 'Include QR privacy reminder on card'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#EDF2EE] dark:border-[#1E3129] cursor-pointer"
              >
                <span className="text-xs text-[#202B27] dark:text-[#ECF4F0]">{label}</span>
                <input
                  type="checkbox"
                  checked={prefs[key]}
                  onChange={() => togglePref(key)}
                  className="h-4 w-4 rounded border-[#CFD9D4] text-[#087F5B] focus:ring-[#087F5B]"
                />
              </label>
            ))}
          </div>
          <p className="text-[11px] text-[#556660] dark:text-[#9EB5AA]">
            Notification preferences are saved locally in this browser.
          </p>
        </SectionReveal>

        <SectionReveal
          delay={0.15}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-3"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0]" />
            <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
              Privacy &amp; Security
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
            <li>
              <strong className="text-[#202B27] dark:text-[#ECF4F0]">Original files stay intact.</strong>{' '}
              AI explanations are stored separately and never alter uploaded lab reports.
            </li>
            <li>
              <strong className="text-[#202B27] dark:text-[#ECF4F0]">You approve health updates.</strong>{' '}
              Extracted allergies, conditions, and medications only sync to your profile when you
              approve them.
            </li>
            <li>
              <strong className="text-[#202B27] dark:text-[#ECF4F0]">QR privacy link.</strong> Your
              card encodes a VitalSprings identifier token rather than raw medical records inside
              the QR matrix.
            </li>
            <li>
              <strong className="text-[#202B27] dark:text-[#ECF4F0]">Audited clinician access.</strong>{' '}
              Signed-in doctors log every emergency lookup inside the portal access log.
            </li>
          </ul>
        </SectionReveal>
      </div>
    </div>
  );
}
