import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import {
  Camera,
  CameraOff,
  Upload,
  Search,
  AlertCircle,
  ShieldCheck,
  QrCode,
  ArrowRight,
} from 'lucide-react';
import { AppLanguage, Patient } from '../types/models';
import { UI_COPY } from '../data/i18n';
import { decodeQrPayload } from '../utils/format';
import { Avatar } from '../components/Avatar';

interface QrScannerPageProps {
  patients: Patient[];
  language: AppLanguage;
  onAuthorizePatient: (
    patient: Patient,
    method: 'qr_scan' | 'manual_token',
    reason: string,
  ) => void;
}

const ACCESS_REASONS_BY_LANG: Record<AppLanguage, string[]> = {
  en: [
    'Emergency triage / unconscious patient',
    'Allergy & medication verification',
    'Acute hospital admission review',
    'Authorised outpatient handover (demo)',
  ],
  yo: [
    'Ìtọ́jú pàjáwìrì / aláìsàn tí kò mọ ara rẹ̀',
    'Ìfìdí àléjì & oògùn múlẹ̀',
    'Àyẹ̀wò ìgba aláìsàn sí ilé-ìwòsàn',
    'Ìgbékalẹ̀ fún dókítà mìíràn (demo)',
  ],
  ha: [
    'Taimakon gaggawa / maras lafiya a sume',
    'Tabbatar da allergy & magunguna',
    'Binciken shigar da maras lafiya asibiti',
    'Mika bayanai ga likita (demo)',
  ],
  nup: [
    'Gwa gaggawa / ezà batan tò kò mọ ara',
    'Duba allergy & egùn',
    'Àyẹ̀wò gbà ezà batan e asibiti',
    'Fi fún dokita mìíràn (demo)',
  ],
  bba: [
    'Gaggawa sɔ̃ru / bɔrɔri u ǹ gɛ̀rɛ',
    'Allergy & wɔrɔru duba',
    'Dɔkitaa yeru wɔrɔru duba',
    'Gɔ̃ dɔkitaa tɔnɑ (demo)',
  ],
  bqc: [
    'Gaggawa gwà / gyàɛ kò mọ ara',
    'Allergy & ògùn gɔ̃̀sĩ̀',
    'Asibiti wɔrɔru gɔ̃̀sĩ̀',
    'Gɔ̃ dokita gɛ̀ (demo)',
  ],
  ff: [
    'Ballal caɗeele / ñawɗo mo anndaa hoore mum',
    'Ƴeewndo allergy & lekɗe',
    'Ƴeewndo naatgol opitaal',
    'Neldude doktoor goɗɗo (demo)',
  ],
};

const SCANNER_ERRORS: Record<
  AppLanguage,
  { invalid: string; notFound: string; cameraDenied: string; imageFail: string; sessionLabel: string }
> = {
  en: {
    invalid: 'The scanned code did not contain a valid VitalSprings identifier.',
    notFound: 'No patient matched that code. Verify the QR card or pick a demo patient below.',
    cameraDenied:
      'Camera access was unavailable or denied. You can upload a downloaded QR card image, enter the VitalSprings ID, or test with a demo card below.',
    imageFail:
      'Could not detect a readable VitalSprings QR code in that image. Try uploading the downloaded PNG QR card.',
    sessionLabel: 'Demo Authorised Clinician Session:',
  },
  yo: {
    invalid: 'Àmì QR yìí kò ní nọ́mbà VitalSprings tó tọ́.',
    notFound: 'Kò sí aláìsàn tó bá àmì yìí mu. Ṣàyẹ̀wò káàdì QR náà tàbí yan àpẹẹrẹ ìsàlẹ̀.',
    cameraDenied:
      'Kámẹ́rà kò ṣiṣẹ́ tàbí a kò gba àṣẹ rẹ̀. O lè gbe àwòrán káàdì QR sókè tàbí kọ nọ́mbà VitalSprings.',
    imageFail:
      'A kò rí àmì QR VitalSprings nínú àwòrán yẹn. Gbìyànjú PNG káàdì QR tí a gba kalẹ̀.',
    sessionLabel: 'Ìwọlé Dókítà (Demo):',
  },
  ha: {
    invalid: 'Lambar QR ɗin ba ta ƙunshi ingantacciyar lambar VitalSprings ba.',
    notFound: 'Babu maras lafiya da ya dace da wannan lambar. Duba katin QR ko zaɓi misali a ƙasa.',
    cameraDenied:
      'Ba a sami damar amfani da kyamara ba. Za ka iya loda hoton katin QR ko shigar da lambar VitalSprings.',
    imageFail:
      'Ba a iya gano lambar QR ta VitalSprings a cikin hoton ba. Gwada loda katin QR na PNG.',
    sessionLabel: 'Shigar Likita (Demo):',
  },
  nup: {
    invalid: 'Àmì QR nana kò de nọ́mbà VitalSprings tò tọ́ a.',
    notFound: 'Kò sí ezà batan tò bá àmì nana mu. Duba káàdì QR ko yan misali isàlẹ̀.',
    cameraDenied: 'Kámẹ́rà kò ṣiṣẹ́. Wo lè loda foto káàdì QR ko kọ VitalSprings ID.',
    imageFail: 'A kò le QR VitalSprings e foto nana a. Gbìyànjú káàdì QR PNG.',
    sessionLabel: 'Ìwọlé Dokita (Demo):',
  },
  bba: {
    invalid: 'QR wi u ǹ VitalSprings ID gɛ̀rɛ.',
    notFound: 'Bɔrɔri kɑɑ nɔmbɑ wi sɔɔ. Duba kati QR ǹ kun mɛ wɑ misali.',
    cameraDenied: 'Kɑmerɑ u ǹ sɔ̃. Loda kati QR foto ǹ kun mɛ VitalSprings ID.',
    imageFail: 'A ǹ QR VitalSprings wɑ foto sɔɔ. Kpɛ̃ kati QR PNG.',
    sessionLabel: 'Dɔkitaa Wɔrɔru (Demo):',
  },
  bqc: {
    invalid: 'QR dɔ̃ e gɛ̀ VitalSprings ID gɛ̀rɛ.',
    notFound: 'Gyàɛ sàa nɔmbɑ dɔ̃. Gɔ̃̀sĩ̀ kati QR ko yan misali.',
    cameraDenied: 'Kɑmerɑ kò ṣiṣẹ́. Loda foto kati QR ko VitalSprings ID.',
    imageFail: 'À kò QR VitalSprings wá foto dɔ̃. Tún kati QR PNG.',
    sessionLabel: 'Dokita Wɔlé (Demo):',
  },
  ff: {
    invalid: 'Ndee QR alaa tonngoode VitalSprings moƴƴere.',
    notFound: 'Alaa ñawɗo jahdugol e ndee tonngoode. Ƴeew kayit QR walla suɓo yeru.',
    cameraDenied: 'Kamera gollaani. Aɗa waawi loodude natal kayit QR walla naatnude VitalSprings ID.',
    imageFail: 'QR VitalSprings yiytaaka e natal ngal. Fuɗɗito kayit QR PNG.',
    sessionLabel: 'Naatgol Doktoor (Demo):',
  },
};

export function QrScannerPage({ patients, language, onAuthorizePatient }: QrScannerPageProps) {
  const copy = UI_COPY[language];
  const accessReasons = ACCESS_REASONS_BY_LANG[language];
  const errCopy = SCANNER_ERRORS[language];

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [manualInput, setManualInput] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [pendingPatient, setPendingPatient] = useState<{
    patient: Patient;
    method: 'qr_scan' | 'manual_token';
  } | null>(null);
  const [accessReason, setAccessReason] = useState(accessReasons[0]);

  useEffect(() => {
    setAccessReason(ACCESS_REASONS_BY_LANG[language][0]);
  }, [language]);

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isMountedRef = useRef(true);
  const containerId = 'vs-qr-reader';

  const stopCamera = async () => {
    const activeScanner = scannerRef.current;
    scannerRef.current = null;
    if (activeScanner) {
      try {
        if (activeScanner.isScanning) {
          await activeScanner.stop();
        }
      } catch {
        // Ignore stop errors if stream was already closed
      }
      try {
        activeScanner.clear();
      } catch {
        // Ignore DOM clear errors on unmount
      }
    }
    if (isMountedRef.current) {
      setCameraActive(false);
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      void stopCamera();
    };
  }, []);

  const resolveToken = (rawText: string, method: 'qr_scan' | 'manual_token') => {
    setLookupError('');
    const decoded = decodeQrPayload(rawText);
    if (!decoded) {
      setLookupError(errCopy.invalid);
      return;
    }

    const match = patients.find(
      (p) =>
        p.qrIdentifier.toLowerCase() === decoded.toLowerCase() ||
        p.id.toLowerCase() === decoded.toLowerCase(),
    );

    if (!match) {
      setLookupError(`${errCopy.notFound} ("${decoded}")`);
      return;
    }

    void stopCamera();
    setPendingPatient({ patient: match, method });
  };

  const handleStartCamera = async () => {
    setCameraError('');
    setLookupError('');
    await stopCamera();
    if (!isMountedRef.current) return;

    const qr = new Html5Qrcode(containerId);
    scannerRef.current = qr;
    setCameraActive(true);
    try {
      await qr.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 230, height: 230 } },
        (decodedText) => {
          resolveToken(decodedText, 'qr_scan');
        },
        () => {
          // Continuous scan frame misses are normal
        },
      );
      if (!isMountedRef.current) {
        await stopCamera();
      }
    } catch {
      await stopCamera();
      if (isMountedRef.current) {
        setCameraError(errCopy.cameraDenied);
      }
    }
  };

  const handleImageScan = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLookupError('');
    setCameraError('');
    const fileScanner = new Html5Qrcode('vs-qr-file-temp');
    try {
      const decodedText = await fileScanner.scanFile(file, true);
      resolveToken(decodedText, 'qr_scan');
    } catch {
      setLookupError(errCopy.imageFail);
    } finally {
      try {
        fileScanner.clear();
      } catch {
        // Ignore clear errors
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleManualSubmit = (e: FormEvent) => {
    e.preventDefault();
    resolveToken(manualInput, 'manual_token');
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-[#FDF6E9] border border-[#EED6A4] text-xs text-[#784A07] leading-relaxed">
        <strong>{errCopy.sessionLabel}</strong> {copy.disclaimers.emergency}
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Camera + Upload scanner */}
        <section className="lg:col-span-7 bg-white border border-[#E0E7E3] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-[#202B27]">
                {copy.scanner.heading}
              </h2>
              <p className="text-xs text-[#556660] mt-0.5">{copy.scanner.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={cameraActive ? stopCamera : handleStartCamera}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold ${
                cameraActive
                  ? 'bg-[#8F2424] text-white'
                  : 'bg-[#087F5B] hover:bg-[#075941] text-white'
              }`}
            >
              {cameraActive ? <CameraOff className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
              <span>{cameraActive ? copy.scanner.stopCamera : copy.scanner.startCamera}</span>
            </button>
          </div>

          <div
            className={`relative w-full rounded-xl overflow-hidden bg-[#0F1F18] border border-[#E0E7E3] ${
              cameraActive ? 'min-h-[280px]' : 'h-48'
            }`}
          >
            {/* Owned exclusively by html5-qrcode — never render React children inside */}
            <div id={containerId} className="w-full" />
            {!cameraActive && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white/75 space-y-2 p-6 pointer-events-none">
                <QrCode className="h-10 w-10 mx-auto text-[#40BFA0]" />
                <p className="text-xs">{copy.scanner.cameraInactive}</p>
              </div>
            )}
          </div>
          <div id="vs-qr-file-temp" className="hidden" />

          {cameraError && (
            <div className="p-3 rounded-lg bg-[#FDF2F2] border border-[#F2C9C9] text-xs text-[#8F2424] flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{cameraError}</span>
            </div>
          )}

          {lookupError && (
            <div className="p-3 rounded-lg bg-[#FDF2F2] border border-[#F2C9C9] text-xs text-[#8F2424] flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{lookupError}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[#EDF2EE] flex flex-wrap items-center justify-between gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageScan}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#CFD9D4] hover:border-[#087F5B] text-xs font-semibold text-[#087F5B]"
            >
              <Upload className="h-4 w-4" />
              <span>{copy.scanner.uploadQrImage}</span>
            </button>

            <form onSubmit={handleManualSubmit} className="flex-1 min-w-[220px] flex gap-2">
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder={copy.scanner.manualPlaceholder}
                className="flex-1 h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs font-mono"
              />
              <button
                type="submit"
                className="h-9 px-3.5 rounded-lg bg-[#087F5B] text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <Search className="h-3.5 w-3.5" />
                <span>{copy.scanner.lookupBtn}</span>
              </button>
            </form>
          </div>
        </section>

        {/* Demo quick scan simulator */}
        <section className="lg:col-span-5 bg-white border border-[#E0E7E3] rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#202B27]">
              {copy.scanner.simulateHeading}
            </h3>
            <p className="text-xs text-[#556660] mt-0.5">{copy.scanner.simulateSub}</p>
          </div>

          <div className="space-y-2.5">
            {patients.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => resolveToken(p.qrIdentifier, 'qr_scan')}
                className="w-full p-3.5 rounded-xl border border-[#E0E7E3] hover:border-[#087F5B] hover:bg-[#F9FBFA] transition-colors flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar name={p.fullName} src={p.avatarUrl} size="md" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#202B27] truncate">{p.fullName}</p>
                    <p className="text-xs text-[#556660] font-mono tabular-nums truncate">
                      {p.id} · {copy.dashboard.bloodGroup}: {p.bloodGroup || copy.statuses.notSet}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[#087F5B] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Access Confirmation Modal */}
      {pendingPatient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-[#E0E7E3] p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-[#087F5B]">
              <ShieldCheck className="h-5 w-5 text-[#087F5B]" />
              <h3 className="font-display text-base font-bold">{copy.scanner.confirmTitle}</h3>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8FAF7] border border-[#E0E7E3] flex items-center gap-3">
              <Avatar
                name={pendingPatient.patient.fullName}
                src={pendingPatient.patient.avatarUrl}
                size="md"
              />
              <div>
                <p className="text-sm font-semibold text-[#202B27]">
                  {pendingPatient.patient.fullName}
                </p>
                <p className="text-xs text-[#556660] font-mono tabular-nums">
                  {pendingPatient.patient.id} · {pendingPatient.patient.lga},{' '}
                  {pendingPatient.patient.state}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#556660] mb-1.5">
                {copy.scanner.reasonLabel}
              </label>
              <select
                value={accessReason}
                onChange={(e) => setAccessReason(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-xs"
              >
                {accessReasons.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason}
                  </option>
                ))}
              </select>
            </div>

            <p className="text-xs text-[#556660]">{copy.scanner.confirmBody}</p>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPendingPatient(null)}
                className="px-4 py-2 rounded-lg border border-[#CFD9D4] text-xs font-medium text-[#202B27]"
              >
                {copy.actions.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  onAuthorizePatient(pendingPatient.patient, pendingPatient.method, accessReason);
                  setPendingPatient(null);
                }}
                className="px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
              >
                {copy.scanner.openProfileBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
