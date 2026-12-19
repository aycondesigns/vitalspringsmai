import { ChangeEvent, DragEvent, FormEvent, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  Search,
  FileText,
  Sparkles,
  Trash2,
  List,
  CalendarClock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { AppLanguage, MedicalRecord, RECORD_CATEGORIES, RecordCategory } from '../types/models';
import { UI_COPY } from '../data/i18n';
import { saveOriginalFileBlob } from '../services/fileStore';
import { formatDate, formatFileSize } from '../utils/format';
import { EASE_PREMIUM, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import maternalCheckupImg from '../assets/images/ng_maternal_checkup_1797677200390.jpg';

interface HealthVaultPageProps {
  patientId: string;
  records: MedicalRecord[];
  language: AppLanguage;
  onAddRecord: (record: MedicalRecord) => void;
  onOpenRecord: (record: MedicalRecord, tab?: 'original' | 'ai') => void;
  onDeleteRecord: (recordId: string) => void;
  onNotify: (tone: 'success' | 'error' | 'info', message: string) => void;
}

const ACCEPTED_TYPES = '.pdf,.jpg,.jpeg,.png,.webp,.txt';
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read text file.'));
    reader.readAsText(file);
  });
}

export function HealthVaultPage({
  patientId,
  records,
  language,
  onAddRecord,
  onOpenRecord,
  onDeleteRecord,
  onNotify,
}: HealthVaultPageProps) {
  const copy = UI_COPY[language];
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | RecordCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [showUpload, setShowUpload] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MedicalRecord | null>(null);

  // Upload form state
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<RecordCategory>('Laboratory Results');
  const [facilityName, setFacilityName] = useState('');
  const [reportDate, setReportDate] = useState(new Date().toISOString().slice(0, 10));
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelection = (selected: File | null) => {
    setUploadError('');
    if (!selected) return;
    if (selected.size > MAX_UPLOAD_BYTES) {
      setUploadError('Maximum file size is 10 MB.');
      return;
    }
    setFile(selected);
    if (!title.trim()) {
      const cleanName = selected.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      setTitle(cleanName);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0] ?? null;
    handleFileSelection(dropped);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileSelection(e.target.files?.[0] ?? null);
  };

  const handleUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setUploadError('');
    if (!file) {
      setUploadError('Please select a PDF, image, or text medical report first.');
      return;
    }
    if (!title.trim()) {
      setUploadError('Please enter a title for this medical record.');
      return;
    }

    setUploading(true);
    setUploadProgress(22);
    try {
      const recordId = `rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const mimeType =
        file.type || (file.name.endsWith('.txt') ? 'text/plain' : 'application/octet-stream');
      const isText = mimeType === 'text/plain' || file.name.toLowerCase().endsWith('.txt');

      let storageKey = `file_${recordId}`;
      let inlineText: string | undefined;

      setUploadProgress(50);
      if (isText) {
        inlineText = await readFileAsText(file);
        storageKey = 'inline';
      } else {
        const dataUrl = await readFileAsDataUrl(file);
        setUploadProgress(78);
        await saveOriginalFileBlob(storageKey, dataUrl);
      }

      setUploadProgress(100);
      const newRecord: MedicalRecord = {
        id: recordId,
        patientId,
        title: title.trim(),
        category,
        facilityName: facilityName.trim() || undefined,
        reportDate: reportDate || new Date().toISOString().slice(0, 10),
        uploadDate: new Date().toISOString(),
        originalFile: {
          fileName: file.name,
          mimeType,
          sizeBytes: file.size,
          storageKey,
          inlineText,
          uploadedAt: new Date().toISOString(),
        },
        approvalStatus: 'unanalysed',
      };

      onAddRecord(newRecord);
      onNotify(
        'success',
        `"${newRecord.title}" saved to your Health Vault. Original file preserved.`,
      );

      setFile(null);
      setTitle('');
      setFacilityName('');
      setShowUpload(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not store this document. Please try again.',
      );
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const filtered = [...records]
    .filter((r) => selectedCategory === 'All' || r.category === selectedCategory)
    .filter((r) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        (r.facilityName ?? '').toLowerCase().includes(q) ||
        r.originalFile.fileName.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.reportDate.localeCompare(a.reportDate));

  return (
    <div className="space-y-6">
      {/* Editorial Intro Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-[#083B2B] text-white border border-[#0E4A36]">
        <img
          src={maternalCheckupImg}
          alt="Nigerian nurse checking blood pressure of a smiling expectant mother in a sunlit clinic"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[center_25%] opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062118]/92 via-[#083B2B]/84 to-[#083B2B]/55" />
        <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
              Your personal medical record vault
            </h2>
            <p className="text-xs sm:text-sm text-[#DDF4E8]/90">{copy.vault.intro}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowUpload((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#DDF4E8] text-[#083B2B] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors active:scale-[0.98]"
          >
            {showUpload ? <X className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
            <span>{showUpload ? copy.vault.closeUploader : copy.actions.uploadReport}</span>
          </button>
        </div>
      </div>

      {/* Animated Upload Drawer Card */}
      <AnimatePresence initial={false}>
        {showUpload && (
          <motion.form
            initial={{ opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: EASE_PREMIUM }}
            onSubmit={handleUploadSubmit}
            className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.vault.uploadHeading}
              </h2>
              <span className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                PDF, JPG, PNG, WebP, TXT · Max 10 MB
              </span>
            </div>

            {uploadError && (
              <div className="p-3 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] text-xs text-[#8F2424] flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`cursor-pointer rounded-2xl border-2 border-dashed p-7 text-center transition-all ${
                dragging
                  ? 'border-[#087F5B] bg-[#DDF4E8]/60 dark:bg-[#183328] scale-[1.01]'
                  : 'border-[#CFD9D4] dark:border-[#2D463D] bg-[#F8FAF7] dark:bg-[#16241F] hover:border-[#087F5B]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPTED_TYPES}
                onChange={handleFileInput}
                className="hidden"
              />
              <Upload
                className={`h-6 w-6 mx-auto mb-2.5 transition-transform ${
                  dragging ? 'text-[#087F5B] -translate-y-1' : 'text-[#087F5B] dark:text-[#40BFA0]'
                }`}
              />
              {file ? (
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                    {file.name}
                  </p>
                  <p className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                    {formatFileSize(file.size)} · Click to choose a different file
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                    {copy.vault.dropHint}
                  </p>
                  <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                    {copy.vault.storedHint}
                  </p>
                </div>
              )}
            </div>

            {uploading && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-[#087F5B] dark:text-[#6CE0BC] font-medium">
                  <span>Preserving original document securely...</span>
                  <span className="font-mono tabular-nums">{uploadProgress}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EDF2EE] dark:bg-[#182722] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                    transition={{ duration: 0.25 }}
                    className="h-full bg-[#087F5B] dark:bg-[#40BFA0] rounded-full"
                  />
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                  {copy.vault.reportTitle}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Malaria & Full Blood Count Test"
                  className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                  {copy.vault.category}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as RecordCategory)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                >
                  {RECORD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {copy.categories[cat]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                  {copy.vault.reportDate}
                </label>
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#556660] dark:text-[#9EB5AA] mb-1">
                  {copy.vault.facilityName}
                </label>
                <input
                  type="text"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  placeholder="e.g. University of Ilorin Teaching Hospital"
                  className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex items-end justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUpload(false)}
                  className="h-10 px-4 rounded-xl border border-[#CFD9D4] text-sm font-medium text-[#202B27] dark:text-[#ECF4F0] hover:bg-[#EDF2EE] dark:hover:bg-[#1C2E27]"
                >
                  {copy.actions.cancel}
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="h-10 px-5 rounded-xl bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  <span>{uploading ? copy.vault.saving : copy.vault.saveToVault}</span>
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Search & Filter Controls */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#556660] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={copy.vault.searchPlaceholder}
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#E0E7E3] dark:border-[#22362F] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            />
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#E9EEEC] dark:bg-[#182722] rounded-xl self-start">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#121E1A] text-[#087F5B] dark:text-[#6CE0BC] shadow-xs'
                  : 'text-[#556660] dark:text-[#9EB5AA]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>{copy.vault.cardsView}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'timeline'
                  ? 'bg-white dark:bg-[#121E1A] text-[#087F5B] dark:text-[#6CE0BC] shadow-xs'
                  : 'text-[#556660] dark:text-[#9EB5AA]'
              }`}
            >
              <CalendarClock className="h-3.5 w-3.5" />
              <span>{copy.vault.timelineView}</span>
            </button>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['All', ...RECORD_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#087F5B] text-white'
                  : 'bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] text-[#556660] dark:text-[#9EB5AA] hover:text-[#087F5B]'
              }`}
            >
              {cat === 'All' ? copy.statuses.all : copy.categories[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-12 text-center space-y-3">
          <div className="h-12 w-12 rounded-2xl bg-[#EEF8F2] dark:bg-[#182722] text-[#087F5B] dark:text-[#40BFA0] flex items-center justify-center mx-auto">
            <FileText className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.vault.noMatches}
          </p>
          {records.length === 0 && (
            <button
              type="button"
              onClick={() => setShowUpload(true)}
              className="px-4 py-2 rounded-xl bg-[#087F5B] text-white text-xs font-semibold"
            >
              {copy.actions.uploadReport}
            </button>
          )}
        </div>
      ) : viewMode === 'grid' ? (
        <StaggerGrid className="grid md:grid-cols-2 gap-4">
          {filtered.map((rec) => {
            const localizedTitle =
              language !== 'en' && rec.translations?.[language]?.title
                ? rec.translations[language]!.title
                : rec.title;
            return (
              <StaggerItem key={rec.id}>
                <article className="h-full bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#087F5B] transition-colors">
                  <div className="space-y-2">
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                      {copy.categories[rec.category]} · {formatDate(rec.reportDate)}
                      {rec.isDemoRecord ? ` · ${copy.labels.sample}` : ''}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0] leading-snug">
                      {localizedTitle}
                    </h3>
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA]">
                      {rec.facilityName || rec.originalFile.fileName} ·{' '}
                      {formatFileSize(rec.originalFile.sizeBytes)}
                    </p>
                    <p className="text-xs flex items-center gap-1.5 pt-1">
                      {rec.approvalStatus === 'verified' ? (
                        <span className="inline-flex items-center gap-1 text-[#087F5B] dark:text-[#40BFA0] font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {copy.statuses.verified}
                        </span>
                      ) : rec.approvalStatus === 'awaiting_approval' ? (
                        <span className="text-[#B45309] dark:text-[#FBBF24] font-semibold">
                          {copy.statuses.awaitingApproval}
                        </span>
                      ) : (
                        <span className="text-[#556660] dark:text-[#9EB5AA]">
                          {copy.statuses.unanalysed}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenRecord(rec, 'original')}
                        className="px-3 py-1.5 rounded-lg border border-[#CFD9D4] dark:border-[#2D463D] text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] hover:bg-[#F8FAF7] dark:hover:bg-[#1C2E27] whitespace-nowrap transition-colors"
                      >
                        {copy.actions.openOriginal}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenRecord(rec, 'ai')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EEF8F2] dark:bg-[#182722] text-[#087F5B] dark:text-[#6CE0BC] hover:bg-[#DDF4E8] dark:hover:bg-[#1E332B] text-xs font-semibold whitespace-nowrap transition-colors"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{rec.aiSummary ? copy.actions.readAiSummary : copy.actions.explain}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(rec)}
                      aria-label={copy.actions.delete}
                      className="p-1.5 rounded-lg text-[#556660] hover:text-[#8F2424] hover:bg-[#FDF2F2] dark:hover:bg-red-950/30 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      ) : (
        <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl divide-y divide-[#EDF2EE] dark:divide-[#1E3129]">
          {filtered.map((rec) => {
            const localizedTitle =
              language !== 'en' && rec.translations?.[language]?.title
                ? rec.translations[language]!.title
                : rec.title;
            return (
              <div
                key={rec.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-24 shrink-0 text-xs font-mono text-[#556660] dark:text-[#9EB5AA] pt-0.5 tabular-nums">
                    {formatDate(rec.reportDate)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
                      {localizedTitle}
                    </h3>
                    <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-0.5">
                      {copy.categories[rec.category]}
                      {rec.facilityName ? ` · ${rec.facilityName}` : ''} ·{' '}
                      {rec.approvalStatus === 'verified'
                        ? copy.statuses.verified
                        : rec.approvalStatus === 'awaiting_approval'
                          ? copy.statuses.awaitingApproval
                          : copy.statuses.unanalysed}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 sm:ml-4 pl-28 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => onOpenRecord(rec, 'original')}
                    className="px-3 py-1.5 rounded-lg border border-[#CFD9D4] dark:border-[#2D463D] text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0]"
                  >
                    {copy.actions.openOriginal}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenRecord(rec, 'ai')}
                    className="px-3 py-1.5 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
                  >
                    {copy.actions.readAiSummary}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Animated Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_PREMIUM }}
              className="bg-white dark:bg-[#121E1A] rounded-2xl border border-[#E0E7E3] dark:border-[#22362F] p-6 max-w-sm w-full space-y-4 shadow-2xl"
            >
              <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                {copy.vault.deleteConfirmTitle}
              </h3>
              <p className="text-sm text-[#556660] dark:text-[#9EB5AA]">
                {copy.vault.deleteConfirmBody}
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2 rounded-xl border border-[#CFD9D4] text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0]"
                >
                  {copy.actions.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteRecord(deleteTarget.id);
                    setDeleteTarget(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs font-semibold"
                >
                  {copy.actions.delete}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
