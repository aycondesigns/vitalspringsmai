import { useState } from 'react';
import {
  ScanLine,
  Search,
  AlertTriangle,
  PhoneCall,
  FileText,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  Save,
  MailCheck,
  Pencil,
  X,
  FileDown,
} from 'lucide-react';
import {
  AccessLog,
  AppLanguage,
  HealthcareWorker,
  MedicalRecord,
  Patient,
  WorkerRoute,
} from '../types/models';
import { UI_COPY } from '../data/i18n';
import { Avatar } from '../components/Avatar';
import { calculateAge, formatDate, formatDateTime } from '../utils/format';

interface WorkerDashboardPageProps {
  section: WorkerRoute;
  worker: HealthcareWorker;
  patients: Patient[];
  records: MedicalRecord[];
  accessLogs: AccessLog[];
  selectedPatient: Patient | null;
  language: AppLanguage;
  onSelectPatient: (patient: Patient | null, reason?: string) => void;
  onNavigate: (route: WorkerRoute) => void;
  onOpenRecord: (record: MedicalRecord, tab?: 'original' | 'ai') => void;
  onExportPatientPdf?: (patient: Patient) => void;
  onSaveWorkerProfile?: (draft: {
    fullName: string;
    specialty: string;
    organisation: string;
    licenseLabel: string;
    phone: string;
    state: string;
    lga: string;
  }) => Promise<void>;
}

const WORKER_TEXT: Record<
  AppLanguage,
  {
    logIntro: string;
    dateTime: string;
    clinician: string;
    patient: string;
    method: string;
    reason: string;
    noLogs: string;
    idBlood: string;
    allergyFlag: string;
    location: string;
    action: string;
    noPatientsMatch: string;
    qrScan: string;
    manualId: string;
    searchMethod: string;
    missingBlood: string;
    missingAllergy: string;
    missingPhone: string;
    missingRecords: string;
    authProfileTag: string;
    loggedFor: string;
    originalsPreserved: string;
    noRecordsYet: string;
    searchReason: string;
  }
> = {
  en: {
    logIntro:
      'Chronological audit log of emergency QR scans and patient lookups performed during this demo clinician session.',
    dateTime: 'Date & Time',
    clinician: 'Clinician',
    patient: 'Patient',
    method: 'Method',
    reason: 'Reason',
    noLogs: 'No access events logged yet.',
    idBlood: 'ID / Blood',
    allergyFlag: 'Allergy Flag',
    location: 'Location',
    action: 'Action',
    noPatientsMatch: 'No demo patients match your search.',
    qrScan: 'QR scan',
    manualId: 'Manual ID',
    searchMethod: 'Search',
    missingBlood: 'Blood group is not recorded.',
    missingAllergy:
      'No drug allergies recorded — confirm verbally with patient or relative when possible.',
    missingPhone: 'Emergency contact telephone number is missing.',
    missingRecords: 'No medical reports uploaded to this patient’s Health Vault yet.',
    authProfileTag: 'Authorised Emergency Profile',
    loggedFor: 'Authorised Demo Access · Logged for',
    originalsPreserved: 'Originals preserved · Verification clearly indicated',
    noRecordsYet: 'No uploaded medical reports available for this patient.',
    searchReason: 'Clinical registry review (demo)',
  },
  yo: {
    logIntro:
      'Àkọsílẹ̀ gbogbo àyẹ̀wò QR pàjáwìrì àti ìwọlé àkọsílẹ̀ aláìsàn ní àkókò iṣẹ́ dókítà yìí.',
    dateTime: 'Ọjọ́ & Àkókò',
    clinician: 'Dókítà',
    patient: 'Aláìsàn',
    method: 'Ọ̀nà',
    reason: 'Ìdí',
    noLogs: 'Kò sí àkọsílẹ̀ ìwọlé síbẹ̀.',
    idBlood: 'ID / Irú Ẹ̀jẹ̀',
    allergyFlag: 'Àléjì',
    location: 'Ibùgbé',
    action: 'Ìgbésẹ̀',
    noPatientsMatch: 'Kò sí aláìsàn tó bá ìwá rẹ mu.',
    qrScan: 'Àyẹ̀wò QR',
    manualId: 'Nọ́mbà ID',
    searchMethod: 'Ìwá',
    missingBlood: 'A kò tíì kọ irú ẹ̀jẹ̀ sílẹ̀.',
    missingAllergy: 'Kò sí àkọsílẹ̀ àléjì oògùn — béèrè lọ́wọ́ aláìsàn tàbí mọ̀lẹ́bí.',
    missingPhone: 'Nọ́mbà fóònù olùbáṣepọ̀ pàjáwìrì kò sí.',
    missingRecords: 'Kò sí àbájáde ìlera tó wà nínú Àpò Ìlera aláìsàn yìí síbẹ̀.',
    authProfileTag: 'Àkọsílẹ̀ Pàjáwìrì Tí A Fọwọ́ sí',
    loggedFor: 'Ìwọlé Demo · A kọ ọ́ sílẹ̀ fún',
    originalsPreserved: 'Ìwé gidi wà ní àìyípadà · Ìfọwọ́sí hàn kedere',
    noRecordsYet: 'Kò sí àbájáde ìlera fún aláìsàn yìí síbẹ̀.',
    searchReason: 'Àyẹ̀wò àkójọ aláìsàn (demo)',
  },
  ha: {
    logIntro:
      'Tarihin duk duba katin QR na gaggawa da neman marasa lafiya da aka yi a lokacin wannan zaman likita.',
    dateTime: 'Kwanan Wata & Lokaci',
    clinician: 'Likita',
    patient: 'Maras Lafiya',
    method: 'Hanya',
    reason: 'Dalili',
    noLogs: 'Babu tarihin shiga tukuna.',
    idBlood: 'ID / Rukunin Jini',
    allergyFlag: 'Allergy',
    location: 'Wuri',
    action: 'Aiki',
    noPatientsMatch: 'Babu maras lafiya da ya dace da neman.',
    qrScan: 'Duba QR',
    manualId: 'Lambar ID',
    searchMethod: 'Bincike',
    missingBlood: 'Ba a rubuta rukunin jini ba.',
    missingAllergy:
      'Babu rubutaccen allergy na magani — tabbatar da baki tare da maras lafiya ko dangi.',
    missingPhone: 'Babu lambar wayar gaggawa.',
    missingRecords: 'Babu rahotannin lafiya da aka loda a ma’ajiyar wannan maras lafiya.',
    authProfileTag: 'Bayanan Gaggawa da Aka Amince',
    loggedFor: 'Shigar Demo · An rubuta don',
    originalsPreserved: 'An kiyaye ainihin takardu · Ana nuna matsayin tabbaci',
    noRecordsYet: 'Babu rahotannin lafiya da aka loda ga wannan maras lafiya.',
    searchReason: 'Binciken rajistar asibiti (demo)',
  },
  nup: {
    logIntro: 'Àkọsílẹ̀ gbogbo duba QR gaggawa be ìwọlé ezà batan e etun dokita nana.',
    dateTime: 'Ọjọ́ & Àkókò',
    clinician: 'Dokita',
    patient: 'Ezà Batan',
    method: 'Ọ̀nà',
    reason: 'Ìdí',
    noLogs: 'Kò sí àkọsílẹ̀ ìwọlé síbẹ̀.',
    idBlood: 'ID / Blood',
    allergyFlag: 'Allergy',
    location: 'Ibùgbé',
    action: 'Etun',
    noPatientsMatch: 'Kò sí ezà batan tò bá ìwá mu.',
    qrScan: 'Duba QR',
    manualId: 'ID',
    searchMethod: 'Wá',
    missingBlood: 'A kò kà blood group sílẹ̀.',
    missingAllergy: 'Kò sí allergy — béèrè lọ́wọ́ ezà batan.',
    missingPhone: 'Nọ́mbà fóònù gaggawa kò sí.',
    missingRecords: 'Kò sí rahoto lafia e Kata Lafia ezà nana síbẹ̀.',
    authProfileTag: 'Àkọsílẹ̀ Gaggawa Tò A Gà Yè',
    loggedFor: 'Ìwọlé Demo · A kà fún',
    originalsPreserved: 'Takarda ganci àìyípadà',
    noRecordsYet: 'Kò sí rahoto lafia síbẹ̀.',
    searchReason: 'Duba àkójọ ezà batan (demo)',
  },
  bba: {
    logIntro: 'QR gaggawa kɑ bɔrɔri wɔrɔru gari kpuro dɔkitaa diru wi sɔɔ.',
    dateTime: 'Sɑɑ',
    clinician: 'Dɔkitaa',
    patient: 'Bɔrɔri',
    method: 'Swɑɑ',
    reason: 'Sɑɑ',
    noLogs: 'Wɔrɔru gari kɑɑ.',
    idBlood: 'ID / Yɛm',
    allergyFlag: 'Allergy',
    location: 'Yeru',
    action: 'Sɔ̃ru',
    noPatientsMatch: 'Bɔrɔri kɑɑ wun wɑ sɔɔ.',
    qrScan: 'Duba QR',
    manualId: 'ID',
    searchMethod: 'Wɑ',
    missingBlood: 'Bɑ ǹ blood group kɔ̃.',
    missingAllergy: 'Allergy kɑɑ — bikiɑ bɔrɔri.',
    missingPhone: 'Gaggawa fonu kɑɑ.',
    missingRecords: 'Gbararɔ kɑɑ Wãa Sɑɑ sɔɔ.',
    authProfileTag: 'Gaggawa Diru Gɛ̀rɛ',
    loggedFor: 'Demo · A kɔ̃',
    originalsPreserved: 'Takɑrɑ gãa u ǹ kpɛ̃rɛ',
    noRecordsYet: 'Gbararɔ kɑɑ.',
    searchReason: 'Bɔrɔri diru duba (demo)',
  },
  bqc: {
    logIntro: 'QR gaggawa ko gyàɛ lò yã̀ kpàkàtà dokita gã́.',
    dateTime: 'Sɑɑ',
    clinician: 'Dokita',
    patient: 'Gyàɛ',
    method: 'Ọ̀nà',
    reason: 'Sɑɑ',
    noLogs: 'Lò yã̀ sàa.',
    idBlood: 'ID / Àrù',
    allergyFlag: 'Allergy',
    location: 'Yeru',
    action: 'Kɛ̀n',
    noPatientsMatch: 'Gyàɛ sàa ò wá.',
    qrScan: 'Gɔ̃̀sĩ̀ QR',
    manualId: 'ID',
    searchMethod: 'Wá',
    missingBlood: 'À kò blood group kà.',
    missingAllergy: 'Allergy sàa — bí gyàɛ.',
    missingPhone: 'Gaggawa fonu sàa.',
    missingRecords: 'Rahoto sàa Lafia Kpɛ́.',
    authProfileTag: 'Gaggawa Kpɛ́ Gɛ̀rɛ',
    loggedFor: 'Demo · A kà',
    originalsPreserved: 'Takada gãa kò kpɛ̃rɛ',
    noRecordsYet: 'Rahoto sàa.',
    searchReason: 'Gyàɛ diru gɔ̃̀sĩ̀ (demo)',
  },
  ff: {
    logIntro: 'Asli ƴeewndo QR caɗeele e yiylagol ñawɓe e oo sahaa doktoor.',
    dateTime: 'Ñalngu & Sahaa',
    clinician: 'Doktoor',
    patient: 'Ñawɗo',
    method: 'Laawol',
    reason: 'Sabaabu',
    noLogs: 'Alaa asli naatgol tawo.',
    idBlood: 'ID / Ƴiiƴam',
    allergyFlag: 'Allergy',
    location: 'Nokku',
    action: 'Golle',
    noPatientsMatch: 'Alaa ñawɗo jahdugol e njiylawu maa.',
    qrScan: 'Ƴeew QR',
    manualId: 'ID',
    searchMethod: 'Yiylo',
    missingBlood: 'Fedde ƴiiƴam winndaaka.',
    missingAllergy: 'Allergy winndaaka — naamno ñawɗo oo.',
    missingPhone: 'Tonngoode caɗeele alaa.',
    missingRecords: 'Alaa ciimtol e Suudu Cellal oo ñawɗo.',
    authProfileTag: 'Profile Caɗeele Jaɓaaɗo',
    loggedFor: 'Demo · Winndaa ngam',
    originalsPreserved: 'Winndande asliije ina reenaa',
    noRecordsYet: 'Alaa ciimtol cellal tawo.',
    searchReason: 'Ƴeewndo doggol ñawɓe (demo)',
  },
};

export function WorkerDashboardPage({
  section,
  worker,
  patients,
  records,
  accessLogs,
  selectedPatient,
  language,
  onSelectPatient,
  onNavigate,
  onOpenRecord,
  onExportPatientPdf,
  onSaveWorkerProfile,
}: WorkerDashboardPageProps) {
  const copy = UI_COPY[language];
  const txt = WORKER_TEXT[language];
  const [search, setSearch] = useState('');
  const [editingProfile, setEditingProfile] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [editName, setEditName] = useState(worker.name);
  const [editSpecialty, setEditSpecialty] = useState(worker.specialty || worker.role);
  const [editOrg, setEditOrg] = useState(worker.organisation);
  const [editLicense, setEditLicense] = useState(worker.licenseLabel);
  const [editPhone, setEditPhone] = useState(worker.phone || '');
  const [editState, setEditState] = useState(worker.state || 'Kwara');
  const [editLga, setEditLga] = useState(worker.lga || 'Ilorin South');

  const handleProfileSave = async () => {
    if (!onSaveWorkerProfile) return;
    setSavingProfile(true);
    try {
      await onSaveWorkerProfile({
        fullName: editName.trim() || worker.name,
        specialty: editSpecialty.trim() || worker.role,
        organisation: editOrg.trim() || worker.organisation,
        licenseLabel: editLicense.trim() || worker.licenseLabel,
        phone: editPhone.trim() || worker.phone || '',
        state: editState.trim() || worker.state || 'Kwara',
        lga: editLga.trim() || worker.lga || 'Ilorin South',
      });
      setEditingProfile(false);
    } finally {
      setSavingProfile(false);
    }
  };

  const filteredPatients = patients.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.fullName.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.lga.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q)
    );
  });

  // Authorised Emergency / Clinical Profile Detail View
  if (selectedPatient) {
    const patientRecords = records
      .filter((r) => r.patientId === selectedPatient.id)
      .sort((a, b) => b.reportDate.localeCompare(a.reportDate));

    const missingWarnings: string[] = [];
    if (!selectedPatient.bloodGroup || selectedPatient.bloodGroup === 'Unknown') {
      missingWarnings.push(txt.missingBlood);
    }
    if (selectedPatient.allergies.length === 0) {
      missingWarnings.push(txt.missingAllergy);
    }
    if (!selectedPatient.emergencyContact?.phone) {
      missingWarnings.push(txt.missingPhone);
    }
    if (patientRecords.length === 0) {
      missingWarnings.push(txt.missingRecords);
    }

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectPatient(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#087F5B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{copy.worker.backToWorkspace}</span>
          </button>
          <div className="flex flex-wrap items-center gap-3">
            {onExportPatientPdf && (
              <button
                type="button"
                onClick={() => onExportPatientPdf(selectedPatient)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#BFE8D4] bg-[#EEF8F2] hover:bg-[#DDF4E8] text-[#087F5B] text-xs font-semibold whitespace-nowrap transition-colors"
              >
                <FileDown className="h-3.5 w-3.5 text-[#087F5B]" />
                <span>Export Summary PDF</span>
              </button>
            )}
            <span className="text-xs text-[#556660]">
              {txt.loggedFor} {worker.id}
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#FDF6E9] border border-[#EED6A4] text-xs text-[#784A07]">
          {copy.disclaimers.emergency}
        </div>

        {/* Identity Banner */}
        <section className="bg-[#087F5B] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar
              name={selectedPatient.fullName}
              src={selectedPatient.avatarUrl}
              size="xl"
              className="border-white/25"
            />
            <div>
              <p className="text-xs font-mono text-[#40BFA0] tabular-nums">
                {selectedPatient.id} · {txt.authProfileTag}
              </p>
              <h2 className="font-display text-2xl font-bold mt-0.5">
                {selectedPatient.fullName}
              </h2>
              <p className="text-xs text-white/80 mt-1 tabular-nums">
                {selectedPatient.gender} · {calculateAge(selectedPatient.dateOfBirth)} (
                {formatDate(selectedPatient.dateOfBirth)}) · {copy.dashboard.bloodGroup}{' '}
                <strong className="text-white">
                  {selectedPatient.bloodGroup || copy.statuses.notSet}
                </strong>
                {selectedPatient.genotype ? ` · ${selectedPatient.genotype}` : ''}
              </p>
            </div>
          </div>

          <div className="sm:text-right text-xs text-white/85 space-y-1">
            <p className="text-white/65">{copy.dashboard.emergencyContact}</p>
            <p className="text-sm font-semibold text-white">
              {selectedPatient.emergencyContact.name} ({selectedPatient.emergencyContact.relationship})
            </p>
            <a
              href={`tel:${selectedPatient.emergencyContact.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 font-mono text-[#40BFA0] hover:underline"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>{selectedPatient.emergencyContact.phone}</span>
            </a>
          </div>
        </section>

        {/* Critical Clinical Cards */}
        <section className="grid md:grid-cols-3 gap-4">
          <div className="bg-[#FDF2F2] border border-[#F2C9C9] rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#8F2424]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <h3>{copy.dashboard.allergies}</h3>
            </div>
            {selectedPatient.allergies.length > 0 ? (
              <ul className="space-y-1 text-sm font-medium text-[#6B1818] list-disc pl-4">
                {selectedPatient.allergies.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#8F2424]/80">{copy.statuses.noneRecorded}</p>
            )}
          </div>

          <div className="bg-white border border-[#E0E7E3] rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#087F5B]">{copy.dashboard.conditions}</h3>
            {selectedPatient.medicalConditions.length > 0 ? (
              <ul className="space-y-1 text-sm text-[#202B27] list-disc pl-4">
                {selectedPatient.medicalConditions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#556660]">{copy.statuses.noneRecorded}</p>
            )}
          </div>

          <div className="bg-white border border-[#E0E7E3] rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#087F5B]">{copy.dashboard.medications}</h3>
            {selectedPatient.currentMedications.length > 0 ? (
              <ul className="space-y-1 text-sm text-[#202B27] list-disc pl-4">
                {selectedPatient.currentMedications.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#556660]">{copy.statuses.noneRecorded}</p>
            )}
          </div>
        </section>

        {/* Missing-information warnings */}
        {missingWarnings.length > 0 && (
          <section className="p-4 rounded-xl bg-[#FAFCFB] border border-[#E0E7E3] space-y-1.5">
            <p className="text-xs font-semibold text-[#202B27] flex items-center gap-1.5">
              <Info className="h-4 w-4 text-[#B45309]" />
              <span>{copy.worker.missingInfoTitle}</span>
            </p>
            <ul className="text-xs text-[#556660] list-disc pl-6 space-y-0.5">
              {missingWarnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Medical history & verification status */}
        <section className="bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EDF2EE] flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-semibold text-[#202B27]">
              {copy.worker.availableRecords} ({patientRecords.length})
            </h3>
            <span className="text-xs text-[#556660]">{txt.originalsPreserved}</span>
          </div>

          {patientRecords.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#556660]">{txt.noRecordsYet}</div>
          ) : (
            <div className="divide-y divide-[#EDF2EE]">
              {patientRecords.map((rec) => {
                const displayTitle =
                  language !== 'en' && rec.translations?.[language]?.title
                    ? rec.translations[language]!.title
                    : rec.title;
                return (
                  <div
                    key={rec.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-sm font-semibold text-[#202B27]">{displayTitle}</p>
                      <p className="text-xs text-[#556660] tabular-nums">
                        {copy.categories[rec.category]} · {formatDate(rec.reportDate)}
                        {rec.facilityName ? ` · ${rec.facilityName}` : ''}
                      </p>
                      <p className="text-xs flex items-center gap-1.5">
                        {rec.approvalStatus === 'verified' ? (
                          <span className="inline-flex items-center gap-1 text-[#087F5B] font-medium">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {copy.statuses.verified}
                          </span>
                        ) : rec.approvalStatus === 'awaiting_approval' ? (
                          <span className="inline-flex items-center gap-1 text-[#B45309] font-medium">
                            <Clock className="h-3.5 w-3.5" />
                            {copy.statuses.awaitingApproval}
                          </span>
                        ) : (
                          <span className="text-[#556660]">{copy.statuses.unanalysed}</span>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenRecord(rec, 'original')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFD9D4] text-xs font-medium text-[#202B27] hover:bg-[#F8FAF7]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{copy.actions.openOriginal}</span>
                      </button>
                      {rec.aiSummary && (
                        <button
                          type="button"
                          onClick={() => onOpenRecord(rec, 'ai')}
                          className="px-3 py-1.5 rounded-lg bg-[#EEF8F2] text-[#087F5B] text-xs font-semibold"
                        >
                          {copy.actions.readAiSummary}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Dedicated Access Logs tab
  if (section === 'worker-logs') {
    return (
      <div className="space-y-4">
        <p className="text-sm text-[#556660]">{txt.logIntro}</p>

        <div className="bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAF7] text-xs text-[#556660] border-b border-[#E0E7E3]">
                <tr>
                  <th className="py-3 px-4 font-medium">{txt.dateTime}</th>
                  <th className="py-3 px-4 font-medium">{txt.clinician}</th>
                  <th className="py-3 px-4 font-medium">{txt.patient}</th>
                  <th className="py-3 px-4 font-medium">{txt.method}</th>
                  <th className="py-3 px-4 font-medium">{txt.reason}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2EE] tabular-nums">
                {accessLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm text-[#556660]">
                      {txt.noLogs}
                    </td>
                  </tr>
                ) : (
                  accessLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-[#F9FBFA]">
                      <td className="py-3 px-4 text-xs text-[#556660] whitespace-nowrap">
                        {formatDateTime(log.accessTime)}
                      </td>
                      <td className="py-3 px-4 text-xs font-medium text-[#202B27] whitespace-nowrap">
                        {log.workerName}
                      </td>
                      <td className="py-3 px-4 text-xs whitespace-nowrap">
                        <span className="font-medium text-[#202B27]">{log.patientName}</span>
                        <span className="text-[#556660] font-mono ml-1.5">{log.patientId}</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#556660] whitespace-nowrap">
                        {log.accessMethod === 'qr_scan'
                          ? txt.qrScan
                          : log.accessMethod === 'manual_token'
                            ? txt.manualId
                            : txt.searchMethod}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#202B27]">{log.accessReason}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // Clinical Overview or Patient Search
  return (
    <div className="space-y-6">
      {section === 'worker-overview' && (
        <>
          <section className="bg-[#087F5B] text-white rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <Avatar name={worker.name} src={worker.avatarUrl} size="xl" className="border-white/20" />
              <div>
                <p className="text-xs text-[#40BFA0]">{worker.licenseLabel}</p>
                <h2 className="font-display text-2xl font-bold">{worker.name}</h2>
                <p className="text-sm text-white/80">
                  {worker.role} · {worker.organisation}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('worker-scanner')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#087F5B] hover:bg-[#EEF8F2] text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <ScanLine className="h-4 w-4" />
              <span>{copy.actions.scanQr}</span>
            </button>
          </section>

          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E0E7E3] rounded-xl p-4">
              <p className="text-xs text-[#556660]">{copy.worker.demoPatients}</p>
              <p className="font-display text-2xl font-bold text-[#202B27] mt-1 tabular-nums">
                {patients.length}
              </p>
            </div>
            <div className="bg-white border border-[#E0E7E3] rounded-xl p-4">
              <p className="text-xs text-[#556660]">{copy.worker.totalRecords}</p>
              <p className="font-display text-2xl font-bold text-[#202B27] mt-1 tabular-nums">
                {records.length}
              </p>
            </div>
            <div className="bg-white border border-[#E0E7E3] rounded-xl p-4">
              <p className="text-xs text-[#556660]">{copy.worker.allergyAlerts}</p>
              <p className="font-display text-2xl font-bold text-[#8F2424] mt-1 tabular-nums">
                {patients.filter((p) => p.allergies.length > 0).length}
              </p>
            </div>
            <div className="bg-white border border-[#E0E7E3] rounded-xl p-4">
              <p className="text-xs text-[#556660]">{copy.worker.accessEvents}</p>
              <p className="font-display text-2xl font-bold text-[#087F5B] mt-1 tabular-nums">
                {accessLogs.length}
              </p>
            </div>
          </section>

          {!worker.isDemoAccount && (
            <section className="bg-white border border-[#E0E7E3] rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <h3 className="font-display text-base font-semibold text-[#202B27]">
                    My stored clinician profile
                  </h3>
                  <p className="text-xs text-[#556660] flex items-center gap-1.5">
                    <MailCheck
                      className={`h-3.5 w-3.5 ${
                        worker.emailVerified ? 'text-[#087F5B]' : 'text-[#B45309]'
                      }`}
                    />
                    <span>
                      {worker.email} ·{' '}
                      {worker.emailVerified
                        ? 'Email verified · Synced to Firestore'
                        : 'Pending email confirmation'}
                    </span>
                  </p>
                </div>
                {onSaveWorkerProfile && !editingProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditName(worker.name);
                      setEditSpecialty(worker.specialty || worker.role);
                      setEditOrg(worker.organisation);
                      setEditLicense(worker.licenseLabel);
                      setEditPhone(worker.phone || '');
                      setEditState(worker.state || 'Kwara');
                      setEditLga(worker.lga || 'Ilorin South');
                      setEditingProfile(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFD9D4] hover:border-[#087F5B] text-xs font-semibold text-[#087F5B]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>{copy.actions.edit}</span>
                  </button>
                )}
              </div>

              {editingProfile ? (
                <div className="grid sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-medium text-[#556660] mb-1">Full name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#556660] mb-1">Specialty</label>
                    <input
                      type="text"
                      value={editSpecialty}
                      onChange={(e) => setEditSpecialty(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#556660] mb-1">
                      Hospital / Organisation
                    </label>
                    <input
                      type="text"
                      value={editOrg}
                      onChange={(e) => setEditOrg(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#556660] mb-1">
                      License ID
                    </label>
                    <input
                      type="text"
                      value={editLicense}
                      onChange={(e) => setEditLicense(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#556660] mb-1">Phone</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-[#556660] mb-1">State</label>
                      <input
                        type="text"
                        value={editState}
                        onChange={(e) => setEditState(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#556660] mb-1">LGA</label>
                      <input
                        type="text"
                        value={editLga}
                        onChange={(e) => setEditLga(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProfile(false)}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#CFD9D4] text-xs font-medium text-[#202B27]"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{copy.actions.cancel}</span>
                    </button>
                    <button
                      type="button"
                      disabled={savingProfile}
                      onClick={handleProfileSave}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-xs font-semibold"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>{savingProfile ? 'Saving...' : copy.actions.save}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-3 gap-3 text-xs pt-1 border-t border-[#EDF2EE]">
                  <div>
                    <p className="text-[#556660]">License ID</p>
                    <p className="font-mono font-semibold text-[#202B27] mt-0.5">
                      {worker.licenseLabel || '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#556660]">Phone</p>
                    <p className="font-mono font-semibold text-[#202B27] mt-0.5">
                      {worker.phone || '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#556660]">Location</p>
                    <p className="font-semibold text-[#202B27] mt-0.5">
                      {worker.lga ? `${worker.lga}, ${worker.state}` : worker.state || '—'}
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      )}

      {/* Search Demo Patients */}
      <section className="bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#EDF2EE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-[#202B27]">
              {copy.worker.registryTitle}
            </h3>
            <p className="text-xs text-[#556660]">{copy.worker.registrySub}</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-[#556660] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={copy.worker.searchPlaceholder}
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAF7] text-xs text-[#556660] border-b border-[#E0E7E3]">
              <tr>
                <th className="py-3 px-4 font-medium">{txt.patient}</th>
                <th className="py-3 px-4 font-medium">{txt.idBlood}</th>
                <th className="py-3 px-4 font-medium">{txt.allergyFlag}</th>
                <th className="py-3 px-4 font-medium">{txt.location}</th>
                <th className="py-3 px-4 font-medium text-right">{txt.action}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2EE]">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-xs text-[#556660]">
                    {txt.noPatientsMatch}
                  </td>
                </tr>
              ) : (
                filteredPatients.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F9FBFA]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={p.fullName} src={p.avatarUrl} size="sm" />
                        <div>
                          <p className="font-semibold text-[#202B27] text-sm">{p.fullName}</p>
                          <p className="text-xs text-[#556660] tabular-nums">
                            {p.gender} · {calculateAge(p.dateOfBirth)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#202B27] tabular-nums whitespace-nowrap">
                      {p.id} · {p.bloodGroup || copy.statuses.notSet}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {p.allergies.length > 0 ? (
                        <span className="text-[#8F2424] font-medium">{p.allergies.join(', ')}</span>
                      ) : (
                        <span className="text-[#556660]">{copy.statuses.noneRecorded}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs text-[#556660] whitespace-nowrap">
                      {p.lga}, {p.state}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onSelectPatient(p, txt.searchReason)}
                        className="px-3 py-1.5 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
                      >
                        {copy.worker.openProfile}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {section === 'worker-overview' && (
        <section className="bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#EDF2EE] flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-[#202B27]">
              {copy.worker.recentlyAccessed}
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('worker-logs')}
              className="text-xs font-medium text-[#087F5B] hover:underline"
            >
              {copy.worker.viewFullLog}
            </button>
          </div>
          <div className="divide-y divide-[#EDF2EE]">
            {accessLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#202B27]">{log.patientName}</span>
                  <span className="font-mono text-[#556660] ml-2">{log.patientId}</span>
                  <span className="text-[#556660] ml-2">· {log.accessReason}</span>
                </div>
                <span className="text-[#556660] tabular-nums shrink-0">
                  {formatDateTime(log.accessTime)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
