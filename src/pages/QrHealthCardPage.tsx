import { useState } from 'react';
import { Printer, Download, Copy, Check, ShieldCheck, PhoneCall, ExternalLink } from 'lucide-react';
import QRCode from 'qrcode';
import { AppLanguage, Patient } from '../types/models';
import { UI_COPY } from '../data/i18n';
import { QrCanvas } from '../components/QrCanvas';
import { BrandMark } from '../components/BrandMark';
import { encodeQrPayload, formatDate } from '../utils/format';
import { SectionReveal } from '../components/MotionPrimitives';

interface QrHealthCardPageProps {
  patient: Patient;
  language: AppLanguage;
  onSimulateOpenLink: (qrIdentifier: string) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function QrHealthCardPage({
  patient,
  language,
  onSimulateOpenLink,
  onNotify,
}: QrHealthCardPageProps) {
  const copy = UI_COPY[language];
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const qrPayloadUrl = encodeQrPayload(patient.qrIdentifier);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(qrPayloadUrl);
      setCopied(true);
      onNotify('success', copy.actions.copied);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('info', qrPayloadUrl);
    }
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 760;
      canvas.height = 1040;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas not supported');

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#083B2B';
      ctx.fillRect(0, 0, canvas.width, 190);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px system-ui, -apple-system, sans-serif';
      ctx.fillText('VitalSprings', 48, 86);
      ctx.fillStyle = '#DDF4E8';
      ctx.font = '500 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(copy.qrCard.cardSubtitle, 48, 128);
      ctx.fillStyle = '#40BFA0';
      ctx.font = '600 20px monospace';
      ctx.fillText(patient.id, 48, 162);

      const qrDataUrl = await QRCode.toDataURL(qrPayloadUrl, {
        width: 440,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: { dark: '#083B2B', light: '#FFFFFF' },
      });
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load QR image'));
        img.src = qrDataUrl;
      });

      ctx.strokeStyle = '#E0E7E3';
      ctx.lineWidth = 2;
      ctx.strokeRect(150, 232, 460, 460);
      ctx.drawImage(img, 160, 242, 440, 440);

      ctx.fillStyle = '#202B27';
      ctx.textAlign = 'center';
      ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
      ctx.fillText(patient.fullName, canvas.width / 2, 748);

      ctx.fillStyle = '#556660';
      ctx.font = '500 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `${copy.dashboard.bloodGroup}: ${patient.bloodGroup || copy.statuses.notSet}  ·  ${patient.lga}, ${patient.state}`,
        canvas.width / 2,
        790,
      );

      ctx.fillStyle = '#087F5B';
      ctx.font = '600 22px system-ui, -apple-system, sans-serif';
      ctx.fillText(copy.dashboard.emergencyContact, canvas.width / 2, 855);
      ctx.fillStyle = '#202B27';
      ctx.font = '500 24px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `${patient.emergencyContact.name} (${patient.emergencyContact.relationship})`,
        canvas.width / 2,
        892,
      );
      ctx.font = '600 24px monospace';
      ctx.fillText(patient.emergencyContact.phone, canvas.width / 2, 926);

      ctx.fillStyle = '#DDF4E8';
      ctx.fillRect(0, 962, canvas.width, 78);
      ctx.fillStyle = '#083B2B';
      ctx.font = '500 18px system-ui, -apple-system, sans-serif';
      ctx.fillText(copy.qrCard.scanInstruction.slice(0, 72), canvas.width / 2, 1008);

      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `VitalSprings-QR-${patient.id}.png`;
      a.click();
      onNotify('success', copy.actions.downloadPng);
    } catch {
      onNotify('error', 'Could not generate downloadable card image.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Crisp Printable QR Card */}
        <SectionReveal y={10} className="lg:col-span-6 flex justify-center">
          <div className="printable-qr-card w-full max-w-[396px] bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden shadow-md shadow-[#083B2B]/8">
            <div className="bg-[#083B2B] text-white px-6 py-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <BrandMark inverted size="sm" />
                <span className="font-mono text-xs text-[#40BFA0] font-semibold tabular-nums">
                  {patient.id}
                </span>
              </div>
              <p className="text-xs text-[#DDF4E8]/80">
                {copy.qrCard.cardSubtitle} · {patient.state}
              </p>
            </div>

            <div className="p-6 flex flex-col items-center text-center space-y-4">
              <div className="p-3 rounded-xl border border-[#E0E7E3] bg-white">
                <QrCanvas value={qrPayloadUrl} size={208} />
              </div>

              <div>
                <h2 className="font-display text-xl font-extrabold text-[#202B27]">
                  {patient.fullName}
                </h2>
                <p className="text-xs text-[#556660] mt-1 tabular-nums">
                  {formatDate(patient.dateOfBirth)} · {copy.dashboard.bloodGroup}:{' '}
                  <strong className="text-[#087F5B]">
                    {patient.bloodGroup || copy.statuses.notSet}
                  </strong>
                  {patient.genotype ? ` · ${patient.genotype}` : ''}
                </p>
              </div>

              <div className="w-full pt-4 border-t border-[#EDF2EE] text-left space-y-1">
                <p className="text-xs font-medium text-[#556660]">
                  {copy.dashboard.emergencyContact}
                </p>
                <p className="text-sm font-bold text-[#202B27]">
                  {patient.emergencyContact.name}{' '}
                  <span className="font-normal text-[#556660]">
                    ({patient.emergencyContact.relationship})
                  </span>
                </p>
                <a
                  href={`tel:${patient.emergencyContact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold text-[#087F5B] hover:underline tabular-nums"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{patient.emergencyContact.phone}</span>
                </a>
              </div>

              <div className="w-full p-3 rounded-xl bg-[#DDF4E8]/70 text-xs text-[#083B2B] leading-relaxed">
                {copy.qrCard.scanInstruction}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Controls & Direct Profile Link */}
        <SectionReveal delay={0.08} className="lg:col-span-6 space-y-5">
          <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
              {copy.qrCard.heading}
            </h2>
            <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
              {copy.qrCard.body}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadPng}
                disabled={downloading}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold transition-colors active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>{downloading ? '...' : copy.actions.downloadPng}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CFD9D4] dark:border-[#2D463D] bg-white dark:bg-[#182722] hover:bg-[#EEF8F2] dark:hover:bg-[#1C2E27] text-[#202B27] dark:text-[#ECF4F0] text-sm font-semibold transition-colors"
              >
                <Printer className="h-4 w-4" />
                <span>{copy.actions.printCard}</span>
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#087F5B] dark:text-[#6CE0BC]">
              <ShieldCheck className="h-4 w-4" />
              <span>{copy.qrCard.privacyTitle}</span>
            </div>
            <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
              {copy.qrCard.privacyBody}
            </p>
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#556660] dark:text-[#9EB5AA]">
                {copy.qrCard.linkTitle}
              </p>
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAF7] dark:bg-[#182722] border border-[#E0E7E3] dark:border-[#22362F]">
                <code className="text-xs font-mono text-[#087F5B] dark:text-[#6CE0BC] truncate">
                  {qrPayloadUrl}
                </code>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline shrink-0"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? copy.actions.copied : copy.actions.copy}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => onSimulateOpenLink(patient.qrIdentifier)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline pt-1"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{copy.qrCard.openLinkBtn}</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-[#556660] dark:text-[#9EB5AA] leading-relaxed px-1">
            {copy.disclaimers.emergency}
          </p>
        </SectionReveal>
      </div>
    </div>
  );
}
