import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  FileText,
  Sparkles,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Clock,
  Languages,
  FileDown,
} from 'lucide-react';
import {
  AiReportAnalysis,
  AppLanguage,
  ExtractedInformation,
  MedicalRecord,
  Patient,
} from '../types/models';
import { getOriginalFileBlob } from '../services/fileStore';
import { requestReportAnalysis, requestReportTranslation } from '../services/api';
import { exportLabReportPdf } from '../services/pdfExport';
import { UI_COPY } from '../data/i18n';
import { formatDate, formatDateTime, formatFileSize } from '../utils/format';
import { EASE_PREMIUM, ProgressiveReveal } from './MotionPrimitives';

interface RecordDetailModalProps {
  record: MedicalRecord;
  patient?: Patient;
  mode: 'patient' | 'worker';
  language: AppLanguage;
  initialTab?: 'original' | 'ai';
  onClose: () => void;
  onUpdateRecord?: (updated: MedicalRecord) => void;
  onApproveExtracted?: (recordId: string, approved: ExtractedInformation) => void;
  onDeleteRecord?: (recordId: string) => void;
  onNotify?: (tone: 'success' | 'error' | 'info', message: string) => void;
}

export function RecordDetailModal({
  record,
  patient,
  mode,
  language,
  initialTab = 'original',
  onClose,
  onUpdateRecord,
  onApproveExtracted,
  onDeleteRecord,
  onNotify,
}: RecordDetailModalProps) {
  const copy = UI_COPY[language];
  const [tab, setTab] = useState<'original' | 'ai'>(initialTab);
  const [originalDataUrl, setOriginalDataUrl] = useState<string | null>(null);
  const [loadingFile, setLoadingFile] = useState(false);
  const [analysing, setAnalysing] = useState(false);
  const [analysisError, setAnalysisError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Translation state for original text lab reports
  const [showTranslated, setShowTranslated] = useState(
    language !== 'en' && Boolean(record.translations?.[language]),
  );
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState('');

  // Editable extracted info review state
  const [reviewAllergies, setReviewAllergies] = useState<string>(
    (record.extractedInformation?.allergies ?? record.aiSummary?.extractedProfileHints?.allergies ?? []).join(', '),
  );
  const [reviewConditions, setReviewConditions] = useState<string>(
    (record.extractedInformation?.conditions ?? record.aiSummary?.extractedProfileHints?.conditions ?? []).join(', '),
  );
  const [reviewMedications, setReviewMedications] = useState<string>(
    (record.extractedInformation?.medications ?? record.aiSummary?.extractedProfileHints?.medications ?? []).join(', '),
  );

  useEffect(() => {
    setReviewAllergies(
      (record.extractedInformation?.allergies ?? record.aiSummary?.extractedProfileHints?.allergies ?? []).join(', '),
    );
    setReviewConditions(
      (record.extractedInformation?.conditions ?? record.aiSummary?.extractedProfileHints?.conditions ?? []).join(', '),
    );
    setReviewMedications(
      (record.extractedInformation?.medications ?? record.aiSummary?.extractedProfileHints?.medications ?? []).join(', '),
    );
  }, [record.id, record.extractedInformation, record.aiSummary]);

  useEffect(() => {
    if (language !== 'en' && record.translations?.[language]) {
      setShowTranslated(true);
    } else if (language === 'en') {
      setShowTranslated(false);
    }
  }, [language, record.translations]);

  useEffect(() => {
    let active = true;
    const key = record.originalFile.storageKey;
    if (key && key !== 'inline') {
      setLoadingFile(true);
      getOriginalFileBlob(key)
        .then((blob) => {
          if (active) setOriginalDataUrl(blob);
        })
        .catch(() => {
          if (active) setOriginalDataUrl(null);
        })
        .finally(() => {
          if (active) setLoadingFile(false);
        });
    } else {
      setOriginalDataUrl(null);
    }
    return () => {
      active = false;
    };
  }, [record.originalFile.storageKey]);

  // Automatically offer/fetch translation when user opens a text lab report in Yorùbá or Hausa
  const handleTranslateReport = async () => {
    if (language === 'en') return;
    const textToTranslate = record.originalFile.inlineText;
    if (!textToTranslate) return;

    if (record.translations?.[language]) {
      setShowTranslated(true);
      return;
    }

    setTranslateError('');
    setTranslating(true);
    try {
      const result = await requestReportTranslation({
        title: record.title,
        textContent: textToTranslate,
        language,
      });

      const updated: MedicalRecord = {
        ...record,
        translations: {
          ...(record.translations ?? {}),
          [language]: {
            title: result.translatedTitle,
            text: result.translatedText,
            translatedAt: new Date().toISOString(),
          },
        },
      };
      onUpdateRecord?.(updated);
      setShowTranslated(true);
      onNotify?.('success', copy.modal.translatedBanner);
    } catch (err) {
      setTranslateError(
        err instanceof Error ? err.message : copy.modal.aiUnavailable,
      );
    } finally {
      setTranslating(false);
    }
  };

  const handleDownloadOriginal = () => {
    if (record.originalFile.storageKey === 'inline' && record.originalFile.inlineText) {
      const blob = new Blob([record.originalFile.inlineText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = record.originalFile.fileName;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    if (originalDataUrl) {
      const a = document.createElement('a');
      a.href = originalDataUrl;
      a.download = record.originalFile.fileName;
      a.click();
    }
  };

  const handleExportPdf = () => {
    try {
      exportLabReportPdf(record, patient, language);
      onNotify?.('success', 'Formatted report PDF downloaded.');
    } catch (err) {
      onNotify?.(
        'error',
        err instanceof Error ? err.message : 'Could not export PDF. Please try again.',
      );
    }
  };

  const handleRunAnalysis = async () => {
    setAnalysisError('');
    setAnalysing(true);
    setTab('ai');
    try {
      const mime = record.originalFile.mimeType;
      let base64Data: string | undefined;
      let textContent: string | undefined;

      if (record.originalFile.storageKey === 'inline') {
        textContent = record.originalFile.inlineText ?? '';
      } else {
        const stored = originalDataUrl ?? (await getOriginalFileBlob(record.originalFile.storageKey));
        if (!stored) {
          throw new Error('The original uploaded file could not be read from browser storage.');
        }
        if (mime === 'text/plain' && record.originalFile.inlineText) {
          textContent = record.originalFile.inlineText;
        } else {
          base64Data = stored;
        }
      }

      const analysis: AiReportAnalysis = await requestReportAnalysis({
        fileName: record.originalFile.fileName,
        mimeType: mime,
        base64Data,
        textContent,
        reportTitle: record.title,
        category: record.category,
        language,
      });

      const updated: MedicalRecord = {
        ...record,
        aiSummary: analysis,
        extractedInformation: analysis.extractedProfileHints,
        approvalStatus: record.approvalStatus === 'verified' ? 'verified' : 'awaiting_approval',
      };
      onUpdateRecord?.(updated);
      onNotify?.('success', copy.modal.reviewHeading);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : copy.modal.aiUnavailable;
      setAnalysisError(message);
    } finally {
      setAnalysing(false);
    }
  };

  const handleApprove = () => {
    const parseList = (s: string) =>
      s
        .split(/[,;\n]/)
        .map((x) => x.trim())
        .filter(Boolean);

    const approved: ExtractedInformation = {
      allergies: parseList(reviewAllergies),
      conditions: parseList(reviewConditions),
      medications: parseList(reviewMedications),
      labs: record.extractedInformation?.labs ?? record.aiSummary?.extractedProfileHints?.labs ?? [],
    };
    onApproveExtracted?.(record.id, approved);
  };

  const translatedRecord = language !== 'en' ? record.translations?.[language] : undefined;
  const displayTitle = showTranslated && translatedRecord ? translatedRecord.title : record.title;
  const canTranslateText = language !== 'en' && Boolean(record.originalFile.inlineText);

  const summary = record.aiSummary;
  const summaryLangMismatch =
    summary && language !== 'en' && summary.language !== language;

  const statusText =
    record.approvalStatus === 'verified'
      ? copy.statuses.verified
      : record.approvalStatus === 'awaiting_approval'
        ? copy.statuses.awaitingApproval
        : copy.statuses.unanalysed;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062118]/55 backdrop-blur-[2px] p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.26, ease: EASE_PREMIUM }}
        className="bg-white dark:bg-[#121E1A] rounded-2xl border border-[#E0E7E3] dark:border-[#22362F] w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E0E7E3] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="record-modal-title"
              className="font-display text-lg font-bold text-[#202B27] leading-snug"
            >
              {displayTitle}
            </h2>
            <p className="text-xs text-[#556660] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span>{copy.categories[record.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatDate(record.reportDate)}</span>
              {record.facilityName && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{record.facilityName}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span
                className={
                  record.approvalStatus === 'verified'
                    ? 'text-[#087F5B] font-medium'
                    : record.approvalStatus === 'awaiting_approval'
                      ? 'text-[#B45309] font-medium'
                      : 'text-[#556660]'
                }
              >
                {statusText}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#556660] hover:bg-[#EDF2EE] shrink-0"
            aria-label={copy.actions.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Segmented tabs + toolbar */}
        <div className="px-5 py-3 bg-[#F8FAF7] border-b border-[#E0E7E3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#E5ECE8] rounded-lg">
            <button
              type="button"
              onClick={() => setTab('original')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'original' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#556660]'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{copy.modal.originalDocTab}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('ai')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                tab === 'ai' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#556660]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{copy.modal.aiTab}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canTranslateText && tab === 'original' && (
              <button
                type="button"
                onClick={
                  translatedRecord
                    ? () => setShowTranslated((prev) => !prev)
                    : handleTranslateReport
                }
                disabled={translating}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#BFE8D4] bg-[#EEF8F2] hover:bg-[#DDF4E8] text-[#087F5B] whitespace-nowrap"
              >
                {translating ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Languages className="h-3.5 w-3.5 text-[#087F5B]" />
                )}
                <span>
                  {translating
                    ? copy.modal.translating
                    : translatedRecord
                      ? showTranslated
                        ? copy.modal.showOriginal
                        : copy.modal.showTranslated
                      : copy.modal.translateBtn}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleExportPdf}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#BFE8D4] bg-[#EEF8F2] hover:bg-[#DDF4E8] text-[#087F5B] whitespace-nowrap"
            >
              <FileDown className="h-3.5 w-3.5 text-[#087F5B]" />
              <span>Export PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadOriginal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#CFD9D4] bg-white hover:bg-[#EEF8F2] text-[#087F5B] whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{copy.actions.downloadOriginal}</span>
            </button>

            {mode === 'patient' && (
              <button
                type="button"
                onClick={handleRunAnalysis}
                disabled={analysing}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white whitespace-nowrap"
              >
                {analysing ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>{summary ? copy.modal.reanalyse : copy.modal.explainWithAi}</span>
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {tab === 'original' ? (
            <div className="space-y-3">
              {showTranslated && translatedRecord && (
                <div className="p-3 rounded-xl bg-[#EEF8F2] border border-[#BFE8D4] text-xs text-[#087F5B] flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[#087F5B] shrink-0" />
                  <span>{copy.modal.translatedBanner}</span>
                </div>
              )}

              {translateError && (
                <div className="p-3 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] text-xs text-[#8F2424] flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{translateError}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleTranslateReport}
                    className="px-2.5 py-1 rounded bg-[#8F2424] text-white font-medium shrink-0"
                  >
                    {copy.actions.retry}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#556660]">
                <span className="font-medium text-[#202B27]">{record.originalFile.fileName}</span>
                <span className="tabular-nums">
                  {record.originalFile.mimeType} · {formatFileSize(record.originalFile.sizeBytes)} ·{' '}
                  {formatDateTime(record.uploadDate)}
                </span>
              </div>

              {loadingFile ? (
                <div className="h-64 rounded-xl border border-[#E0E7E3] flex items-center justify-center text-sm text-[#556660] gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Loading...</span>
                </div>
              ) : record.originalFile.storageKey === 'inline' && record.originalFile.inlineText ? (
                <pre className="p-4 sm:p-5 rounded-xl bg-[#FAFCFB] border border-[#E0E7E3] text-xs sm:text-[13px] font-mono text-[#202B27] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {showTranslated && translatedRecord
                    ? translatedRecord.text
                    : record.originalFile.inlineText}
                </pre>
              ) : originalDataUrl && record.originalFile.mimeType.startsWith('image/') ? (
                <div className="space-y-3">
                  <div className="rounded-xl border border-[#E0E7E3] bg-[#FAFCFB] p-3 flex justify-center">
                    <img
                      src={originalDataUrl}
                      alt={record.title}
                      className="max-h-[60vh] w-auto rounded-lg object-contain"
                    />
                  </div>
                  {language !== 'en' && (
                    <p className="text-xs text-[#556660]">{copy.modal.noAiYetBody}</p>
                  )}
                </div>
              ) : originalDataUrl && record.originalFile.mimeType === 'application/pdf' ? (
                <iframe
                  src={originalDataUrl}
                  title={record.title}
                  className="w-full h-[58vh] rounded-xl border border-[#E0E7E3] bg-white"
                />
              ) : (
                <div className="p-8 rounded-xl border border-[#E0E7E3] bg-[#FAFCFB] text-center space-y-2">
                  <FileText className="h-8 w-8 text-[#556660] mx-auto" />
                  <p className="text-sm font-medium text-[#202B27]">{record.originalFile.fileName}</p>
                  <p className="text-xs text-[#556660]">{copy.disclaimers.demoStorage}</p>
                </div>
              )}

              <p className="text-xs text-[#556660]">{copy.modal.preservedNotice}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Disclaimer always visible */}
              <div className="p-3.5 rounded-xl bg-[#EEF8F2] border border-[#BFE8D4] flex items-start gap-2.5 text-xs text-[#087F5B] leading-relaxed">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#087F5B]" />
                <span>{copy.disclaimers.medical}</span>
              </div>

              {summaryLangMismatch && mode === 'patient' && !analysing && (
                <div className="p-3.5 rounded-xl bg-[#FDF6E9] border border-[#EED6A4] flex flex-wrap items-center justify-between gap-3 text-xs text-[#784A07]">
                  <span>{copy.modal.analysingSub}</span>
                  <button
                    type="button"
                    onClick={handleRunAnalysis}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#087F5B] text-white font-semibold"
                  >
                    <Languages className="h-3.5 w-3.5" />
                    <span>{copy.modal.reanalyse}</span>
                  </button>
                </div>
              )}

              {analysing && (
                <div className="py-8 px-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0] animate-spin shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                        {copy.modal.analysingText}
                      </p>
                      <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                        {copy.modal.analysingSub}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5 pt-2">
                    <div className="h-4 w-1/3 rounded-md skeleton-shimmer" />
                    <div className="h-3.5 w-full rounded-md skeleton-shimmer" />
                    <div className="h-3.5 w-5/6 rounded-md skeleton-shimmer" />
                    <div className="h-20 w-full rounded-xl skeleton-shimmer mt-3" />
                  </div>
                </div>
              )}

              {analysisError && !analysing && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-[#8F2424]">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">{copy.modal.aiUnavailable}</p>
                      <p className="text-xs mt-1">{analysisError}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRunAnalysis}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8F2424] text-white text-xs font-medium hover:bg-[#751C1C]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{copy.actions.retry}</span>
                  </button>
                </div>
              )}

              {!analysing && !summary && !analysisError && (
                <div className="py-10 text-center space-y-3 border border-dashed border-[#CFD9D4] rounded-xl bg-[#FAFCFB]">
                  <Sparkles className="h-8 w-8 text-[#087F5B] mx-auto" />
                  <div className="max-w-md mx-auto px-4">
                    <p className="text-sm font-semibold text-[#202B27]">{copy.modal.noAiYet}</p>
                    <p className="text-xs text-[#556660] mt-1">{copy.modal.noAiYetBody}</p>
                  </div>
                  {mode === 'patient' && (
                    <button
                      type="button"
                      onClick={handleRunAnalysis}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{copy.modal.explainWithAi}</span>
                    </button>
                  )}
                </div>
              )}

              {!analysing && summary && (
                <div className="space-y-5">
                  <div className="text-xs text-[#556660] flex flex-wrap items-center gap-2">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{formatDateTime(summary.analysedAt)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{summary.model}</span>
                  </div>

                  <ProgressiveReveal index={0}>
                    <section className="space-y-1.5">
                      <h3 className="text-sm font-display font-bold text-[#087F5B] dark:text-[#6CE0BC]">
                        {copy.modal.sections.about}
                      </h3>
                      <p className="text-sm text-[#202B27] dark:text-[#ECF4F0] leading-relaxed">
                        {summary.about}
                      </p>
                    </section>
                  </ProgressiveReveal>

                  <ProgressiveReveal index={1}>
                    <section className="pt-4 border-t border-[#EDF2EE] dark:border-[#1E3129] space-y-2">
                      <h3 className="text-sm font-display font-bold text-[#087F5B] dark:text-[#6CE0BC]">
                        {copy.modal.sections.keyFindings}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#202B27] dark:text-[#ECF4F0] list-disc pl-5">
                        {summary.keyFindings.map((item, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </ProgressiveReveal>

                  {summary.abnormalValues && summary.abnormalValues.length > 0 && (
                    <section className="pt-4 border-t border-[#EDF2EE] space-y-2.5">
                      <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                        {copy.modal.sections.abnormalValues}
                      </h3>
                      <div className="overflow-x-auto border border-[#E0E7E3] rounded-xl">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-[#F8FAF7] text-xs text-[#556660] border-b border-[#E0E7E3]">
                            <tr>
                              <th className="py-2.5 px-3 font-medium">{copy.modal.table.test}</th>
                              <th className="py-2.5 px-3 font-medium">
                                {copy.modal.table.reportedValue}
                              </th>
                              <th className="py-2.5 px-3 font-medium">
                                {copy.modal.table.refRange}
                              </th>
                              <th className="py-2.5 px-3 font-medium">{copy.modal.table.flag}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#EDF2EE] tabular-nums">
                            {summary.abnormalValues.map((val, idx) => (
                              <tr key={idx}>
                                <td className="py-2.5 px-3 font-medium text-[#202B27]">
                                  {val.name}
                                  <p className="text-xs font-normal text-[#556660] mt-0.5">
                                    {val.note}
                                  </p>
                                </td>
                                <td className="py-2.5 px-3 font-mono text-xs">{val.reportedValue}</td>
                                <td className="py-2.5 px-3 font-mono text-xs text-[#556660]">
                                  {val.referenceRange}
                                </td>
                                <td className="py-2.5 px-3 text-xs font-semibold text-[#B45309]">
                                  {val.flag}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  )}

                  {summary.termsExplained && summary.termsExplained.length > 0 && (
                    <section className="pt-4 border-t border-[#EDF2EE] space-y-2.5">
                      <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                        {copy.modal.sections.termsExplained}
                      </h3>
                      <dl className="grid sm:grid-cols-2 gap-3">
                        {summary.termsExplained.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-[#FAFCFB] border border-[#EDF2EE]"
                          >
                            <dt className="text-xs font-semibold text-[#087F5B]">{item.term}</dt>
                            <dd className="text-xs text-[#556660] mt-1 leading-relaxed">
                              {item.explanation}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}

                  <section className="pt-4 border-t border-[#EDF2EE] space-y-1.5">
                    <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                      {copy.modal.sections.generalMeaning}
                    </h3>
                    <p className="text-sm text-[#202B27] leading-relaxed">{summary.generalMeaning}</p>
                  </section>

                  <div className="pt-4 border-t border-[#EDF2EE] grid sm:grid-cols-2 gap-5">
                    <section className="space-y-2">
                      <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                        {copy.modal.sections.questionsForDoctor}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#202B27] list-disc pl-5">
                        {summary.questionsForDoctor.map((q, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {q}
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section className="space-y-2">
                      <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                        {copy.modal.sections.requiringReview}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#202B27] list-disc pl-5">
                        {summary.requiringProfessionalReview.map((item, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                      {summary.missingOrUnclear.length > 0 && (
                        <div className="pt-2">
                          <p className="text-xs font-semibold text-[#556660]">
                            {copy.modal.sections.missingOrUnclear}
                          </p>
                          <ul className="space-y-1 text-xs text-[#556660] list-disc pl-4 mt-1">
                            {summary.missingOrUnclear.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>
                  </div>
                </div>
              )}

              {/* Patient Review & Approval panel */}
              {mode === 'patient' && (summary || record.extractedInformation) && (
                <section className="pt-5 border-t border-[#E0E7E3] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-display font-semibold text-[#087F5B]">
                        {copy.modal.reviewHeading}
                      </h3>
                      <p className="text-xs text-[#556660] mt-0.5">{copy.modal.reviewSub}</p>
                    </div>
                    {record.approvalStatus === 'verified' && record.verifiedAt && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#087F5B]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {copy.modal.approvedPrefix} {formatDate(record.verifiedAt)}
                      </span>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#556660] mb-1">
                        {copy.profile.allergiesLabel}
                      </label>
                      <input
                        type="text"
                        value={reviewAllergies}
                        onChange={(e) => setReviewAllergies(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#556660] mb-1">
                        {copy.profile.conditionsLabel}
                      </label>
                      <input
                        type="text"
                        value={reviewConditions}
                        onChange={(e) => setReviewConditions(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#556660] mb-1">
                        {copy.profile.medicationsLabel}
                      </label>
                      <input
                        type="text"
                        value={reviewMedications}
                        onChange={(e) => setReviewMedications(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleApprove}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#19744C] text-white text-xs font-semibold transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      {record.approvalStatus === 'verified'
                        ? copy.modal.updateApprovedBtn
                        : copy.modal.approveBtn}
                    </span>
                  </button>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[#E0E7E3] bg-[#F8FAF7] flex items-center justify-between gap-3">
          {mode === 'patient' && onDeleteRecord ? (
            confirmDelete ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#8F2424] font-medium">{copy.vault.deleteConfirmTitle}</span>
                <button
                  type="button"
                  onClick={() => onDeleteRecord(record.id)}
                  className="px-2.5 py-1 rounded-md bg-[#8F2424] text-white font-medium"
                >
                  {copy.actions.delete}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-2.5 py-1 rounded-md border border-[#CFD9D4] bg-white text-[#202B27]"
                >
                  {copy.actions.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8F2424] hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{copy.actions.delete}</span>
              </button>
            )
          ) : (
            <span className="text-xs text-[#556660]">{statusText}</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg border border-[#CFD9D4] bg-white text-xs font-medium text-[#202B27] hover:bg-[#EDF2EE]"
          >
            {copy.actions.close}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
