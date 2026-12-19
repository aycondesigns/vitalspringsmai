import {
  PhoneCall,
  QrCode,
  Building2,
  AlertTriangle,
  ArrowRight,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { AppLanguage, AppRoute, MedicalRecord, Patient } from '../types/models';
import { UI_COPY } from '../data/i18n';
import { formatDate } from '../utils/format';
import { SectionReveal } from '../components/MotionPrimitives';
import emergencyTeamImg from '../assets/images/ng_emergency_team_1797677200759.jpg';

interface EmergencyAssistancePageProps {
  patient: Patient;
  records?: MedicalRecord[];
  language: AppLanguage;
  onNavigate: (route: AppRoute) => void;
  onOpenRecord?: (record: MedicalRecord, tab?: 'original' | 'ai') => void;
}

export function EmergencyAssistancePage({
  patient,
  records = [],
  language,
  onNavigate,
  onOpenRecord,
}: EmergencyAssistancePageProps) {
  const copy = UI_COPY[language];
  const recentRecords = [...records]
    .sort((a, b) => b.reportDate.localeCompare(a.reportDate))
    .slice(0, 3);

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Urgent prominent banner — subtle ring emphasis without flashing */}
      <SectionReveal y={8}>
        <section className="bg-[#7A1E1E] text-white rounded-2xl p-6 sm:p-7 space-y-5 shadow-md">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 shrink-0 mt-0.5 text-[#FCD6D6]" />
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                {copy.emergency.heading}
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">{copy.disclaimers.emergency}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            <a
              href="tel:112"
              className="emergency-cta-ring flex items-center justify-between p-4 rounded-xl bg-white text-[#7A1E1E] hover:bg-[#FDF2F2] transition-colors active:scale-[0.99]"
            >
              <div>
                <p className="text-xs font-semibold text-[#8F2424]">
                  {copy.emergency.nationalEmergency}
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums">112</p>
              </div>
              <PhoneCall className="h-6 w-6 shrink-0" />
            </a>
            <a
              href="tel:199"
              className="flex items-center justify-between p-4 rounded-xl bg-white/15 border border-white/25 text-white hover:bg-white/22 transition-colors active:scale-[0.99]"
            >
              <div>
                <p className="text-xs text-white/85">{copy.emergency.policeFire}</p>
                <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums">199</p>
              </div>
              <PhoneCall className="h-6 w-6 shrink-0" />
            </a>
          </div>

          <p className="text-xs text-white/80">{copy.emergency.noDispatchNote}</p>
        </section>
      </SectionReveal>

      {/* Emergency Health Profile Summary */}
      <SectionReveal delay={0.05}>
        <section className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                Emergency Health Profile
              </h3>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5 font-mono tabular-nums">
                {patient.fullName} · {patient.id}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('qr-card')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold transition-colors"
            >
              <QrCode className="h-4 w-4" />
              <span>{copy.actions.viewQrCard}</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-[#EDF2EE] dark:border-[#1E3129]">
            <div>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                {copy.dashboard.bloodGroup}
              </p>
              <p className="font-display text-lg font-extrabold text-[#202B27] dark:text-[#ECF4F0] mt-0.5">
                {patient.bloodGroup || copy.statuses.notSet}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">Genotype</p>
              <p className="font-display text-lg font-extrabold text-[#202B27] dark:text-[#ECF4F0] mt-0.5">
                {patient.genotype || copy.statuses.notSet}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                {copy.dashboard.allergies}
              </p>
              <p className="text-sm font-bold text-[#8F2424] dark:text-[#FCA5A5] mt-1">
                {patient.allergies.length > 0
                  ? patient.allergies.join(', ')
                  : copy.statuses.noneRecorded}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                {copy.dashboard.conditions}
              </p>
              <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0] mt-1">
                {patient.medicalConditions.length > 0
                  ? patient.medicalConditions.join(', ')
                  : copy.statuses.noneRecorded}
              </p>
            </div>
          </div>

          {patient.currentMedications.length > 0 && (
            <div className="pt-3 border-t border-[#EDF2EE] dark:border-[#1E3129]">
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mb-1">
                {copy.dashboard.medications}
              </p>
              <p className="text-sm font-medium text-[#202B27] dark:text-[#ECF4F0]">
                {patient.currentMedications.join(' · ')}
              </p>
            </div>
          )}
        </section>
      </SectionReveal>

      {/* Personal Emergency Contact & Hospital Finder */}
      <div className="grid md:grid-cols-2 gap-4">
        <SectionReveal
          delay={0.08}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-3"
        >
          <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.emergency.contactTitle}
          </h3>
          <div>
            <p className="text-lg font-bold text-[#087F5B] dark:text-[#6CE0BC]">
              {patient.emergencyContact.name}
            </p>
            <p className="text-sm text-[#556660] dark:text-[#9EB5AA]">
              {patient.emergencyContact.relationship}
            </p>
          </div>
          <a
            href={`tel:${patient.emergencyContact.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold transition-colors"
          >
            <PhoneCall className="h-4 w-4" />
            <span className="font-mono tabular-nums">{patient.emergencyContact.phone}</span>
          </a>
        </SectionReveal>

        <SectionReveal
          delay={0.11}
          className="relative overflow-hidden bg-[#083B2B] text-white border border-[#0E4A36] rounded-2xl p-6 flex flex-col justify-between gap-4"
        >
          <img
            src={emergencyTeamImg}
            alt="Nigerian doctors and nurse ready outside a teaching hospital with an ambulance"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#062118]/92 via-[#083B2B]/80 to-[#083B2B]/65" />
          <div className="relative z-10 space-y-1.5">
            <h3 className="font-display text-base font-bold text-white">
              Nearest 24/7 Emergency Hospitals
            </h3>
            <p className="text-sm text-[#DDF4E8]/90">
              Find real Kwara State teaching hospitals, emergency units, phone lines, and map
              directions immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('centres')}
            className="relative z-10 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#DDF4E8] text-[#083B2B] text-sm font-semibold transition-colors"
          >
            <Building2 className="h-4 w-4 text-[#087F5B]" />
            <span>{copy.emergency.findCentresBtn}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </SectionReveal>
      </div>

      {/* Relevant Medical Records Quick Access */}
      {recentRecords.length > 0 && (
        <SectionReveal
          delay={0.13}
          className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-[#EDF2EE] dark:border-[#1E3129] flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
              Recent Health Records for Clinicians
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
            >
              Open Vault
            </button>
          </div>
          <div className="divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
            {recentRecords.map((rec) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onOpenRecord?.(rec, 'original')}
                className="w-full px-6 py-3.5 text-left hover:bg-[#EEF8F2]/50 dark:hover:bg-[#182722] flex items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0] truncate">
                      {rec.title}
                    </p>
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                      {copy.categories[rec.category]} · {formatDate(rec.reportDate)}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#87978F] shrink-0" />
              </button>
            ))}
          </div>
        </SectionReveal>
      )}

      {/* Calm Numbered Guidance */}
      <SectionReveal
        delay={0.15}
        className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0]" />
          <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.emergency.guidanceTitle}
          </h3>
        </div>
        <ol className="space-y-2.5 text-sm text-[#202B27] dark:text-[#ECF4F0] leading-relaxed">
          {copy.emergency.guidanceItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] pt-0.5 tabular-nums">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </SectionReveal>
    </div>
  );
}
