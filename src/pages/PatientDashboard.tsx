import { FormEvent, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FolderHeart,
  FileSearch2,
  QrCode,
  Building2,
  PhoneCall,
  Copy,
  Check,
  ArrowRight,
  CalendarPlus,
  X,
  AlertTriangle,
  FileDown,
  BellRing,
  Phone,
  ArrowUpRight,
  Activity,
} from 'lucide-react';
import {
  AppLanguage,
  AppRoute,
  Appointment,
  MedicalRecord,
  Patient,
} from '../types/models';
import { UI_COPY } from '../data/i18n';
import { HEALTHCARE_CENTRES } from '../data/seedData';
import { computeProfileCompletion } from '../services/storage';
import { encodeQrPayload, formatDate } from '../utils/format';
import { QrCanvas } from '../components/QrCanvas';
import {
  AnimatedCounter,
  EASE_PREMIUM,
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import pharmacyCareImg from '../assets/images/ng_pharmacy_care_1797677199751.jpg';

interface PatientDashboardProps {
  patient: Patient;
  records: MedicalRecord[];
  appointments: Appointment[];
  language: AppLanguage;
  reminderCount?: number;
  onExportSummaryPdf?: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenRecord: (record: MedicalRecord, tab?: 'original' | 'ai') => void;
  onAddAppointment: (apt: Omit<Appointment, 'id' | 'patientId' | 'status'>) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function PatientDashboard({
  patient,
  records,
  appointments,
  language,
  reminderCount = 0,
  onExportSummaryPdf,
  onNavigate,
  onOpenRecord,
  onAddAppointment,
  onNotify,
}: PatientDashboardProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [showAptForm, setShowAptForm] = useState(false);
  const [aptTitle, setAptTitle] = useState('');
  const [aptFacility, setAptFacility] = useState('');
  const [aptDoctor, setAptDoctor] = useState('');
  const [aptDate, setAptDate] = useState('');
  const [aptTime, setAptTime] = useState('10:00');
  const [aptNotes, setAptNotes] = useState('');

  const copy = UI_COPY[language];
  const completion = computeProfileCompletion(patient);
  const firstName = patient.fullName.split(' ')[0] ?? patient.fullName;

  const recentRecords = useMemo(
    () => [...records].sort((a, b) => b.uploadDate.localeCompare(a.uploadDate)).slice(0, 4),
    [records],
  );

  const upcomingAppointments = useMemo(
    () =>
      appointments
        .filter((a) => a.status === 'upcoming')
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)),
    [appointments],
  );

  const pendingApprovals = records.filter((r) => r.approvalStatus === 'awaiting_approval').length;
  const verifiedCount = records.filter((r) => r.approvalStatus === 'verified').length;

  // Match 2 real hospitals prioritizing the patient's LGA
  const nearbyHospitals = useMemo(() => {
    const lgaMatches = HEALTHCARE_CENTRES.filter(
      (c) => c.lga.toLowerCase() === patient.lga.toLowerCase(),
    );
    const others = HEALTHCARE_CENTRES.filter(
      (c) => c.lga.toLowerCase() !== patient.lga.toLowerCase(),
    );
    return [...lgaMatches, ...others].slice(0, 2);
  }, [patient.lga]);

  // Derived real recent activity feed from stored records & appointments
  const recentActivity = useMemo(() => {
    const items: Array<{ id: string; title: string; meta: string; date: string; kind: 'record' | 'verified' | 'visit' }> = [];
    for (const r of records) {
      items.push({
        id: `act-rec-${r.id}`,
        title:
          r.approvalStatus === 'verified'
            ? `Verified ${r.title}`
            : r.approvalStatus === 'awaiting_approval'
              ? `Vitality analysed ${r.title}`
              : `Uploaded ${r.title}`,
        meta: copy.categories[r.category],
        date: r.verifiedAt ?? r.uploadDate,
        kind: r.approvalStatus === 'verified' ? 'verified' : 'record',
      });
    }
    for (const a of upcomingAppointments) {
      items.push({
        id: `act-apt-${a.id}`,
        title: `Scheduled: ${a.title}`,
        meta: a.facility,
        date: a.date,
        kind: 'visit',
      });
    }
    return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  }, [records, upcomingAppointments, copy.categories]);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(patient.id);
      setCopiedId(true);
      onNotify('success', `Copied VitalSprings ID ${patient.id}`);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      onNotify('info', `Your VitalSprings ID is ${patient.id}`);
    }
  };

  const handleCreateApt = (e: FormEvent) => {
    e.preventDefault();
    if (!aptTitle.trim() || !aptFacility.trim() || !aptDate) {
      onNotify('error', 'Please fill in the appointment title, facility, and date.');
      return;
    }
    onAddAppointment({
      title: aptTitle.trim(),
      facility: aptFacility.trim(),
      doctorName: aptDoctor.trim() || undefined,
      date: aptDate,
      time: aptTime || '09:00',
      notes: aptNotes.trim() || undefined,
    });
    setAptTitle('');
    setAptFacility('');
    setAptDoctor('');
    setAptDate('');
    setAptNotes('');
    setShowAptForm(false);
  };

  const quickActions = [
    { label: copy.actions.uploadReport, icon: Upload, route: 'vault' as AppRoute, variant: 'primary' as const },
    { label: copy.actions.viewRecords, icon: FolderHeart, route: 'vault' as AppRoute, variant: 'default' as const },
    { label: copy.actions.explainReport, icon: FileSearch2, route: 'explain' as AppRoute, variant: 'default' as const },
    { label: copy.actions.viewQrCard, icon: QrCode, route: 'qr-card' as AppRoute, variant: 'default' as const },
    { label: copy.actions.findCentres, icon: Building2, route: 'centres' as AppRoute, variant: 'default' as const },
    { label: copy.actions.emergencyHelp, icon: PhoneCall, route: 'emergency' as AppRoute, variant: 'danger' as const },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome & VitalSprings ID Hero Band */}
      <SectionReveal y={10}>
        <section className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                  {patient.lga}, {patient.state} State
                  {patient.isDemoRecord ? ' · Demo profile' : ''}
                </p>
                <h2 className="font-display text-2xl sm:text-[30px] font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] leading-tight">
                  {copy.greeting.welcome}, {firstName}
                </h2>
                <p className="text-sm text-[#556660] dark:text-[#9EB5AA] max-w-xl leading-relaxed">
                  {copy.greeting.subtitle}
                </p>
              </div>
              {onExportSummaryPdf && (
                <button
                  type="button"
                  onClick={onExportSummaryPdf}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#BFE8D4] dark:border-[#2D463D] bg-[#EEF8F2] dark:bg-[#182722] hover:bg-[#DDF4E8] dark:hover:bg-[#1E332B] text-[#087F5B] dark:text-[#6CE0BC] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Export Summary PDF</span>
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-5 pt-4 border-t border-[#EDF2EE] dark:border-[#1E3129]">
              <div>
                <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                  {copy.dashboard.vitalSpringsId}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-base font-semibold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                    {patient.id}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="p-1.5 rounded-lg text-[#556660] hover:text-[#087F5B] hover:bg-[#EEF8F2] dark:hover:bg-[#182722] transition-colors"
                    aria-label={copy.actions.copy}
                  >
                    {copiedId ? (
                      <Check className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-[#556660] dark:text-[#9EB5AA]">
                    {copy.dashboard.profileCompletion}
                  </span>
                  <span className="font-semibold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                    {completion.percent}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#EDF2EE] dark:bg-[#182722] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${completion.percent}%` }}
                    transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                    className="h-full bg-[#087F5B] dark:bg-[#40BFA0] rounded-full"
                  />
                </div>
                {completion.missing.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('profile')}
                    className="text-xs font-medium text-[#087F5B] dark:text-[#6CE0BC] hover:underline mt-1.5"
                  >
                    Complete profile ({completion.missing.length} remaining)
                  </button>
                ) : (
                  <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-1.5">
                    {copy.dashboard.allDetailsRecorded}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Compact Deep Forest QR Preview Card */}
          <div className="lg:col-span-4 bg-[#083B2B] text-white rounded-2xl p-5 flex items-center justify-between gap-4 shadow-sm">
            <div className="space-y-2.5 min-w-0">
              <p className="text-xs text-[#DDF4E8]/80">{copy.dashboard.qrCardHeading}</p>
              <p className="font-display text-base font-bold leading-snug">
                {copy.dashboard.qrReadyTitle}
              </p>
              <p className="text-xs text-[#DDF4E8]/80 tabular-nums">
                {copy.dashboard.bloodGroup}:{' '}
                <strong className="text-white">{patient.bloodGroup || copy.statuses.notSet}</strong>
              </p>
              <button
                type="button"
                onClick={() => onNavigate('qr-card')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#087F5B] hover:bg-[#0A956B] text-xs font-semibold text-white transition-colors whitespace-nowrap active:scale-[0.98]"
              >
                <span>{copy.dashboard.openFullCard}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('qr-card')}
              className="shrink-0 p-1.5 rounded-xl bg-white qr-keep-white transition-transform hover:scale-[1.03]"
              aria-label={copy.dashboard.openFullCard}
            >
              <QrCanvas value={encodeQrPayload(patient.qrIdentifier)} size={96} />
            </button>
          </div>
        </section>
      </SectionReveal>

      {/* Animated Summary Metrics */}
      <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StaggerItem className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.storedRecords}</p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202B27] dark:text-[#ECF4F0] mt-1 tabular-nums">
            <AnimatedCounter value={records.length} />
          </p>
        </StaggerItem>
        <StaggerItem className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.verifiedByYou}</p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#087F5B] dark:text-[#40BFA0] mt-1 tabular-nums">
            <AnimatedCounter value={verifiedCount} />
          </p>
        </StaggerItem>
        <StaggerItem className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.awaitingReview}</p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#B45309] dark:text-[#FBBF24] mt-1 tabular-nums">
            <AnimatedCounter value={pendingApprovals} />
          </p>
        </StaggerItem>
        <StaggerItem className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-4 sm:p-5">
          <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.upcomingVisits}</p>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#202B27] dark:text-[#ECF4F0] mt-1 tabular-nums">
            <AnimatedCounter value={upcomingAppointments.length} />
          </p>
        </StaggerItem>
      </StaggerGrid>

      {/* Quick Actions */}
      <SectionReveal delay={0.05} className="space-y-3">
        <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
          {copy.dashboard.quickActions}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.label}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16 }}
                onClick={() => onNavigate(action.route)}
                className={`p-4 rounded-2xl border text-left flex flex-col justify-between gap-3 transition-colors ${
                  action.variant === 'primary'
                    ? 'bg-[#087F5B] border-[#087F5B] text-white hover:bg-[#075941]'
                    : action.variant === 'danger'
                      ? 'bg-[#FDF2F2] border-[#F2C9C9] text-[#8F2424] hover:border-[#DC2626] dark:bg-red-950/30 dark:border-red-900/50 dark:text-[#FCA5A5]'
                      : 'bg-white dark:bg-[#121E1A] border-[#E0E7E3] dark:border-[#22362F] text-[#202B27] dark:text-[#ECF4F0] hover:border-[#087F5B]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    action.variant === 'primary'
                      ? 'text-[#DDF4E8]'
                      : action.variant === 'danger'
                        ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
                        : 'text-[#087F5B] dark:text-[#40BFA0]'
                  }`}
                />
                <span className="text-xs font-semibold leading-snug">{action.label}</span>
              </motion.button>
            );
          })}
        </div>
      </SectionReveal>

      {/* Main 2-column content */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-5">
          {/* Recent medical reports */}
          <SectionReveal
            delay={0.08}
            className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#EDF2EE] dark:border-[#1E3129] flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.dashboard.recentReports}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('vault')}
                className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline whitespace-nowrap"
              >
                {copy.dashboard.openVault}
              </button>
            </div>

            {recentRecords.length === 0 ? (
              <div className="p-8 text-center space-y-2.5">
                <p className="text-sm font-medium text-[#202B27] dark:text-[#ECF4F0]">
                  {copy.dashboard.noReportsYet}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('vault')}
                  className="mt-1 px-4 py-2 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
                >
                  {copy.actions.uploadReport}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
                {recentRecords.map((rec) => {
                  const localizedTitle =
                    language !== 'en' && rec.translations?.[language]?.title
                      ? rec.translations[language]!.title
                      : rec.title;
                  return (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() => onOpenRecord(rec, 'original')}
                      className="w-full px-5 py-3.5 text-left hover:bg-[#EEF8F2]/60 dark:hover:bg-[#182722] transition-colors flex items-center justify-between gap-4 group"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0] truncate">
                          {localizedTitle}
                        </p>
                        <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5 tabular-nums truncate">
                          {copy.categories[rec.category]} · {formatDate(rec.reportDate)} ·{' '}
                          <span
                            className={
                              rec.approvalStatus === 'verified'
                                ? 'text-[#087F5B] dark:text-[#40BFA0] font-medium'
                                : rec.approvalStatus === 'awaiting_approval'
                                  ? 'text-[#B45309] dark:text-[#FBBF24] font-medium'
                                  : ''
                            }
                          >
                            {rec.approvalStatus === 'verified'
                              ? copy.statuses.verified
                              : rec.approvalStatus === 'awaiting_approval'
                                ? copy.statuses.awaitingApproval
                                : copy.statuses.unanalysed}
                          </span>
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#87978F] group-hover:text-[#087F5B] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}
          </SectionReveal>

          {/* Nearby Hospitals Discovery Preview */}
          <SectionReveal
            delay={0.12}
            className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#EDF2EE] dark:border-[#1E3129] flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  Nearby Kwara State Hospitals
                </h3>
                <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5">
                  Prioritising centres in or near {patient.lga}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('centres')}
                className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline whitespace-nowrap"
              >
                View all {HEALTHCARE_CENTRES.length}
              </button>
            </div>
            <div className="divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
              {nearbyHospitals.map((centre) => (
                <div
                  key={centre.id}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs font-medium text-[#087F5B] dark:text-[#6CE0BC]">
                      {centre.type} · {centre.lga}
                    </p>
                    <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                      {centre.name}
                    </p>
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA] truncate">
                      {centre.services.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={`tel:${centre.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] hover:text-[#087F5B]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                      <span>Call</span>
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${centre.name}, ${centre.address}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
                    >
                      <span>Directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>

        {/* Right Column: Emergency Snapshot, Appointments, Recent Activity */}
        <div className="lg:col-span-5 space-y-5">
          {/* Emergency Snapshot */}
          <SectionReveal
            delay={0.09}
            className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.dashboard.emergencyInfo}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
              >
                {copy.actions.edit}
              </button>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.allergies}</dt>
                <dd className="text-right font-medium text-[#202B27] dark:text-[#ECF4F0] max-w-[60%]">
                  {patient.allergies.length > 0 ? (
                    <span className="inline-flex items-center gap-1 text-[#8F2424] dark:text-[#FCA5A5]">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      {patient.allergies.join(', ')}
                    </span>
                  ) : (
                    copy.statuses.noneRecorded
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-3 pt-2 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                <dt className="text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.conditions}</dt>
                <dd className="text-right font-medium text-[#202B27] dark:text-[#ECF4F0] max-w-[60%]">
                  {patient.medicalConditions.length > 0
                    ? patient.medicalConditions.join(', ')
                    : copy.statuses.noneRecorded}
                </dd>
              </div>
              <div className="flex justify-between gap-3 pt-2 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                <dt className="text-[#556660] dark:text-[#9EB5AA]">{copy.dashboard.medications}</dt>
                <dd className="text-right font-medium text-[#202B27] dark:text-[#ECF4F0] max-w-[60%]">
                  {patient.currentMedications.length > 0
                    ? patient.currentMedications.join(', ')
                    : copy.statuses.noneRecorded}
                </dd>
              </div>
              <div className="flex justify-between gap-3 pt-2 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                <dt className="text-[#556660] dark:text-[#9EB5AA]">
                  {copy.dashboard.emergencyContact}
                </dt>
                <dd className="text-right text-[#202B27] dark:text-[#ECF4F0]">
                  <span className="font-semibold block">{patient.emergencyContact.name}</span>
                  <span className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                    {patient.emergencyContact.relationship} · {patient.emergencyContact.phone}
                  </span>
                </dd>
              </div>
            </dl>
          </SectionReveal>

          {/* Upcoming Appointments */}
          <SectionReveal
            delay={0.13}
            className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.dashboard.upcomingAppointments}
              </h3>
              <button
                type="button"
                onClick={() => setShowAptForm((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
              >
                {showAptForm ? <X className="h-3.5 w-3.5" /> : <CalendarPlus className="h-3.5 w-3.5" />}
                <span>{showAptForm ? copy.actions.cancel : copy.actions.add}</span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {showAptForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                  onSubmit={handleCreateApt}
                  className="space-y-2.5 pb-3 border-b border-[#EDF2EE] dark:border-[#1E3129] overflow-hidden"
                >
                  <input
                    type="text"
                    required
                    value={aptTitle}
                    onChange={(e) => setAptTitle(e.target.value)}
                    placeholder="Visit reason"
                    className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                  <input
                    type="text"
                    required
                    value={aptFacility}
                    onChange={(e) => setAptFacility(e.target.value)}
                    placeholder={copy.vault.facilityName}
                    className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      value={aptDate}
                      onChange={(e) => setAptDate(e.target.value)}
                      className="h-9 px-2.5 rounded-lg border border-[#CFD9D4] text-xs"
                    />
                    <input
                      type="time"
                      value={aptTime}
                      onChange={(e) => setAptTime(e.target.value)}
                      className="h-9 px-2.5 rounded-lg border border-[#CFD9D4] text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    value={aptDoctor}
                    onChange={(e) => setAptDoctor(e.target.value)}
                    placeholder="Doctor"
                    className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs"
                  />
                  <input
                    type="text"
                    value={aptNotes}
                    onChange={(e) => setAptNotes(e.target.value)}
                    placeholder="Notes"
                    className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full h-9 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold transition-colors"
                  >
                    {copy.actions.save}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {upcomingAppointments.length === 0 ? (
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] py-2">
                {copy.dashboard.noAppointments}
              </p>
            ) : (
              <ul className="divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
                {upcomingAppointments.slice(0, 3).map((apt) => (
                  <li key={apt.id} className="py-2.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                      {apt.title}
                    </p>
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5 tabular-nums">
                      {formatDate(apt.date)} · {apt.time} · {apt.facility}
                    </p>
                    {apt.notes && (
                      <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-1">{apt.notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </SectionReveal>

          {/* Recent Activity */}
          {recentActivity.length > 0 && (
            <SectionReveal
              delay={0.16}
              className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0]" />
                <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  Recent Activity
                </h3>
              </div>
              <ul className="space-y-3">
                {recentActivity.map((item) => (
                  <li key={item.id} className="flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <p className="font-medium text-[#202B27] dark:text-[#ECF4F0] truncate">
                        {item.title}
                      </p>
                      <p className="text-[#556660] dark:text-[#9EB5AA] truncate">{item.meta}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#556660] dark:text-[#9EB5AA] tabular-nums shrink-0">
                      {formatDate(item.date)}
                    </span>
                  </li>
                ))}
              </ul>
            </SectionReveal>
          )}
        </div>
      </div>

      {/* Vitality AI Assistant Callout */}
      <SectionReveal delay={0.16}>
        <section className="bg-[#EEF8F2] dark:bg-[#14251E] border border-[#BFE8D4] dark:border-[#22362F] rounded-2xl overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-5 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
            <div className="h-20 w-full sm:w-28 rounded-xl overflow-hidden border border-[#BFE8D4] dark:border-[#22362F] bg-[#DDF4E8] shrink-0">
              <img
                src={pharmacyCareImg}
                alt="Nigerian pharmacist counselling a smiling patient on medication dosage"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-base font-bold text-[#083B2B] dark:text-[#ECF4F0]">
                  {copy.dashboard.assistantPromptTitle}
                </h3>
                {reminderCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                    <BellRing className="h-3.5 w-3.5" />
                    <span>
                      {reminderCount} active reminder{reminderCount === 1 ? '' : 's'}
                    </span>
                  </span>
                )}
              </div>
              <p className="text-sm text-[#355245] dark:text-[#9EB5AA] max-w-xl">
                {copy.dashboard.assistantPromptBody}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('assistant')}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
          >
            <span>{copy.dashboard.openAssistant}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </SectionReveal>
    </div>
  );
}
