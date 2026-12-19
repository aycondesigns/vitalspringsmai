import { ChangeEvent, DragEvent, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Upload,
  FileText,
  ShieldAlert,
  Loader2,
  AlertCircle,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  AppLanguage,
  MedicalRecord,
  RECORD_CATEGORIES,
  RecordCategory,
} from '../types/models';
import { UI_COPY } from '../data/i18n';
import { saveOriginalFileBlob } from '../services/fileStore';
import { requestReportAnalysis } from '../services/api';
import { formatDate, formatFileSize } from '../utils/format';
import { EASE_PREMIUM } from '../components/MotionPrimitives';
import diagnosticLabImg from '../assets/images/ng_diagnostic_lab_1797677200710.jpg';

interface ReportExplainerPageProps {
  patientId: string;
  records: MedicalRecord[];
  language: AppLanguage;
  onAddAndUpdateRecord: (record: MedicalRecord) => void;
  onOpenRecord: (record: MedicalRecord, tab?: 'original' | 'ai') => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

const PROCESSING_STEPS = [
  'Reading original document safely...',
  'Identifying medical terms and lab values...',
  'Writing a clear plain-language explanation with Vitality...',
];

export function ReportExplainerPage({
  patientId,
  records,
  language,
  onAddAndUpdateRecord,
  onOpenRecord,
  onNotify,
}: ReportExplainerPageProps) {
  const copy = UI_COPY[language];
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [category, setCategory] = useState<RecordCategory>('Laboratory Results');
  const [analysing, setAnalysing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!analysing) {
      setProcessingStep(0);
      return;
    }
    const timer = window.setInterval(() => {
      setProcessingStep((prev) => Math.min(prev + 1, PROCESSING_STEPS.length - 1));
    }, 1800);
    return () => window.clearInterval(timer);
  }, [analysing]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    setSelectedFile(e.target.files?.[0] ?? null);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    setError('');
    const dropped = e.dataTransfer.files?.[0] ?? null;
    if (dropped) setSelectedFile(dropped);
  };

  const handleAnalyseUpload = async () => {
    if (!selectedFile) {
      setError('Please choose a PDF, image, or text medical report first.');
      return;
    }
    setError('');
    setAnalysing(true);
    try {
      const mimeType =
        selectedFile.type || (selectedFile.name.endsWith('.txt') ? 'text/plain' : 'application/pdf');
      const isText = mimeType === 'text/plain' || selectedFile.name.toLowerCase().endsWith('.txt');

      let base64Data: string | undefined;
      let textContent: string | undefined;
      let storageKey = `file_exp_${Date.now()}`;

      if (isText) {
        textContent = await selectedFile.text();
        storageKey = 'inline';
      } else {
        base64Data = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error('Could not read uploaded file.'));
          reader.readAsDataURL(selectedFile);
        });
        await saveOriginalFileBlob(storageKey, base64Data);
      }

      const reportTitle = selectedFile.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      const analysis = await requestReportAnalysis({
        fileName: selectedFile.name,
        mimeType,
        base64Data,
        textContent,
        reportTitle,
        category,
        language,
      });

      const newRecord: MedicalRecord = {
        id: `rec-${Date.now()}`,
        patientId,
        title: reportTitle,
        category,
        reportDate: new Date().toISOString().slice(0, 10),
        uploadDate: new Date().toISOString(),
        originalFile: {
          fileName: selectedFile.name,
          mimeType,
          sizeBytes: selectedFile.size,
          storageKey,
          inlineText: isText ? textContent : undefined,
          uploadedAt: new Date().toISOString(),
        },
        extractedInformation: analysis.extractedProfileHints,
        aiSummary: analysis,
        approvalStatus: 'awaiting_approval',
      };

      onAddAndUpdateRecord(newRecord);
      setSelectedFile(null);
      if (inputRef.current) inputRef.current.value = '';
      onNotify('success', 'Report saved and explained. Please review before approving.');
      onOpenRecord(newRecord, 'ai');
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not connect to Vitality. Please retry.',
      );
    } finally {
      setAnalysing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="relative rounded-2xl overflow-hidden bg-[#083B2B] text-white border border-[#0E4A36]">
        <img
          src={diagnosticLabImg}
          alt="Nigerian female medical laboratory scientist analysing a sample under a microscope"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062118]/92 via-[#083B2B]/84 to-[#083B2B]/55" />
        <div className="relative z-10 p-5 sm:p-6 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#40BFA0]" />
          <div className="space-y-1 max-w-2xl">
            <h2 className="font-display text-lg font-extrabold tracking-tight">
              Clear lab explanations with Vitality
            </h2>
            <p className="text-xs sm:text-sm text-[#DDF4E8]/90 leading-relaxed">
              {copy.disclaimers.medical}
            </p>
          </div>
        </div>
      </div>

      {/* Upload directly */}
      <section className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.explainer.uploadHeading}
          </h2>
          <p className="text-sm text-[#556660] dark:text-[#9EB5AA] mt-1">
            {copy.explainer.uploadBody}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3.5 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8F2424]"
          >
            <span className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </span>
            <button
              type="button"
              onClick={handleAnalyseUpload}
              disabled={analysing || !selectedFile}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8F2424] text-white font-semibold shrink-0 self-start sm:self-auto"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{copy.actions.retry}</span>
            </button>
          </div>
        )}

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`cursor-pointer rounded-2xl border-2 border-dashed p-7 text-center transition-all ${
            dragging
              ? 'border-[#087F5B] bg-[#DDF4E8]/60 dark:bg-[#183328] scale-[1.005]'
              : 'border-[#CFD9D4] dark:border-[#2D463D] bg-[#F8FAF7] dark:bg-[#16241F] hover:border-[#087F5B]'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp,.txt"
            onChange={handleFileChange}
            className="hidden"
          />
          <Sparkles className="h-6 w-6 text-[#087F5B] dark:text-[#40BFA0] mx-auto mb-2" />
          {selectedFile ? (
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                {selectedFile.name}
              </p>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                {formatFileSize(selectedFile.size)} · Ready for Vitality analysis
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.explainer.selectLabel}
              </p>
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                Drop a PDF, photo, or text report here, or click to browse
              </p>
            </div>
          )}
        </div>

        <AnimatePresence>
          {analysing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="rounded-xl bg-[#EEF8F2] dark:bg-[#14251E] border border-[#BFE8D4] dark:border-[#22362F] p-4 space-y-2.5 overflow-hidden"
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#083B2B] dark:text-[#ECF4F0]">
                <Loader2 className="h-4 w-4 animate-spin text-[#087F5B] dark:text-[#40BFA0]" />
                <span>{PROCESSING_STEPS[processingStep]}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/80 dark:bg-[#0F1A16] overflow-hidden">
                <motion.div
                  initial={{ width: '15%' }}
                  animate={{
                    width: processingStep === 0 ? '32%' : processingStep === 1 ? '68%' : '92%',
                  }}
                  transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                  className="h-full rounded-full bg-[#087F5B] dark:bg-[#40BFA0]"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <div className="sm:w-64">
            <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1.5">
              {copy.vault.category}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as RecordCategory)}
              className="w-full h-11 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            >
              {RECORD_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {copy.categories[c]}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={handleAnalyseUpload}
            disabled={analysing || !selectedFile}
            className="h-11 px-6 rounded-xl bg-[#087F5B] hover:bg-[#075941] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98]"
          >
            {analysing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            <span>{analysing ? copy.modal.analysingText : copy.actions.explainReport}</span>
          </button>
        </div>
      </section>

      {/* Pick an existing vault record */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.explainer.pickExisting}
          </h2>
          <span className="text-xs font-mono text-[#556660] dark:text-[#9EB5AA] tabular-nums">
            {records.length}
          </span>
        </div>

        {records.length === 0 ? (
          <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-10 text-center text-sm text-[#556660] dark:text-[#9EB5AA]">
            <Upload className="h-6 w-6 mx-auto mb-2 text-[#087F5B] dark:text-[#40BFA0]" />
            {copy.explainer.noSavedRecords}
          </div>
        ) : (
          <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
            {records.map((rec) => {
              const localizedTitle =
                language !== 'en' && rec.translations?.[language]?.title
                  ? rec.translations[language]!.title
                  : rec.title;
              return (
                <div
                  key={rec.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#EEF8F2]/40 dark:hover:bg-[#182722] transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <FileText className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0] truncate">
                        {localizedTitle}
                      </p>
                      <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5 tabular-nums">
                        {copy.categories[rec.category]} · {formatDate(rec.reportDate)} ·{' '}
                        {rec.approvalStatus === 'verified' ? (
                          <span className="text-[#087F5B] dark:text-[#40BFA0] inline-flex items-center gap-1 font-medium">
                            <CheckCircle2 className="h-3 w-3" /> {copy.statuses.verified}
                          </span>
                        ) : rec.aiSummary ? (
                          <span className="text-[#B45309] dark:text-[#FBBF24] font-medium">
                            {copy.statuses.awaitingApproval}
                          </span>
                        ) : (
                          copy.explainer.readyToAnalyse
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenRecord(rec, 'ai')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CFD9D4] dark:border-[#2D463D] hover:border-[#087F5B] text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] whitespace-nowrap shrink-0 transition-colors"
                  >
                    <span>
                      {rec.aiSummary
                        ? copy.explainer.openExplanation
                        : copy.explainer.analyseAndExplain}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
