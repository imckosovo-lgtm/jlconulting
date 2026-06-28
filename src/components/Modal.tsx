import { X } from 'lucide-react';
import { useEffect } from 'react';

type Props = {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
};

/**
 * Accessible modal. Closes on Escape, traps focus is out of scope here but
 * we at least restore scroll lock and provide a labelled close button.
 */
export function Modal({ title, onClose, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="bg-bg text-ink rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto border border-gold/30 shadow-2xl p-6 sm:p-10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-black hover:bg-black/5 p-2 rounded-full transition cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">L.J. Consulting</span>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate mt-1 mb-6 pb-2 border-b border-black/10">
          {title}
        </h2>
        <div className="space-y-5 text-xs text-ink/85 leading-relaxed">{children}</div>
        <div className="mt-8 pt-4 border-t border-black/10 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate text-white hover:bg-black font-bold text-xs uppercase tracking-wider rounded transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}