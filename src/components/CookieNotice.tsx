import { ShieldCheck } from 'lucide-react';
import { useLocalStorageState } from '../hooks/useLocalStorageState';

type Props = {
  cookieNoticeText: string;
  cookieDismiss: string;
};

/**
 * Simple privacy notice. NOT a consent dialog — this site loads no
 * third-party trackers, so there's nothing to consent to. We just inform the
 * user that we store technical preferences in their browser.
 */
export function CookieNotice({ cookieNoticeText, cookieDismiss }: Props) {
  const [dismissed, setDismissed] = useLocalStorageState<boolean>('lj_cookie_notice_dismissed', false);
  if (dismissed) return null;
  return (
    <div
      role="region"
      aria-label="Privacy notice"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-3xl w-[calc(100%-2rem)] bg-slate/95 backdrop-blur-md text-white border border-gold/30 rounded-xl shadow-2xl px-4 py-3 flex items-center gap-3"
    >
      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
      <p className="text-xs text-gray-300 leading-relaxed flex-1">{cookieNoticeText}</p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="px-3 py-1.5 bg-gradient-to-r from-gold to-gold-dark text-obsidian text-[10px] font-bold uppercase tracking-wider rounded shadow cursor-pointer"
      >
        {cookieDismiss}
      </button>
    </div>
  );
}