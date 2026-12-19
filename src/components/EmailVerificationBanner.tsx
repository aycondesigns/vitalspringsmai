import { useState } from 'react';
import { MailCheck, RefreshCw, Send } from 'lucide-react';

interface EmailVerificationBannerProps {
  email: string;
  onResend: () => Promise<void>;
  onRefresh: () => Promise<void>;
}

export function EmailVerificationBanner({
  email,
  onResend,
  onRefresh,
}: EmailVerificationBannerProps) {
  const [busy, setBusy] = useState<'resend' | 'refresh' | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  const handleResend = async () => {
    setBusy('resend');
    setStatusMsg('');
    try {
      await onResend();
      setStatusMsg('Confirmation email sent again. Check your inbox and spam folder.');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Could not resend email right now.');
    } finally {
      setBusy(null);
    }
  };

  const handleRefresh = async () => {
    setBusy('refresh');
    setStatusMsg('');
    try {
      await onRefresh();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Could not refresh status.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mb-5 p-4 rounded-xl bg-[#FDF6E9] border border-[#EED6A4] text-[#784A07] flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="flex items-start gap-2.5 text-xs leading-relaxed">
        <MailCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#B45309]" />
        <div>
          <p className="font-semibold text-[#5C3704]">Confirm your email address</p>
          <p>
            We sent a confirmation link to <strong>{email}</strong>. Click the link in your inbox,
            then select <strong>Refresh Status</strong> so your profile and audit history sync to
            secure cloud storage.
          </p>
          {statusMsg && <p className="mt-1 font-medium text-[#087F5B]">{statusMsg}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleResend}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D9B675] bg-white hover:bg-[#FFFBF2] text-xs font-semibold text-[#784A07] disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{busy === 'resend' ? 'Sending...' : 'Resend Email'}</span>
        </button>
        <button
          type="button"
          onClick={handleRefresh}
          disabled={busy !== null}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-xs font-semibold text-white disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${busy === 'refresh' ? 'animate-spin' : ''}`} />
          <span>Refresh Status</span>
        </button>
      </div>
    </div>
  );
}
