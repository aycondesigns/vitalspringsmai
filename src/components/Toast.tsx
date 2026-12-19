import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastNotice {
  id: string;
  tone: 'success' | 'error' | 'info';
  message: string;
}

interface ToastStackProps {
  notices: ToastNotice[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ notices, onDismiss }: ToastStackProps) {
  if (notices.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]"
      role="status"
      aria-live="polite"
    >
      {notices.map((notice) => {
        const toneClasses =
          notice.tone === 'success'
            ? 'bg-[#087F5B] text-white border-[#075941]'
            : notice.tone === 'error'
              ? 'bg-[#7A1E1E] text-white border-[#A33030]'
              : 'bg-white text-[#202B27] border-[#E0E7E3]';

        const Icon =
          notice.tone === 'success'
            ? CheckCircle2
            : notice.tone === 'error'
              ? AlertCircle
              : Info;

        return (
          <div
            key={notice.id}
            className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-sm transition-all duration-150 ${toneClasses}`}
          >
            <Icon className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="flex-1 leading-snug">{notice.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(notice.id)}
              className="opacity-70 hover:opacity-100 p-0.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
