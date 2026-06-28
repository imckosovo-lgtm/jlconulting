import { useState } from 'react';
import { useAccessibility } from '../hooks/useAccessibility';
import type { Lang } from '../hooks/useLang';

type Props = {
  lang: Lang;
  t: {
    accessibilityTitle: string;
    closeBtn: string;
    accessibilityOpenBtn: string;
    textScaleLabel: string;
    scaleNormal: string;
    scaleLarge: string;
    scaleXLarge: string;
    contrastLabel: string;
    contrastDesc: string;
    spacingLabel: string;
    spacingDesc: string;
  };
};

export function AccessibilityWidget({ lang, t }: Props) {
  const [open, setOpen] = useState(false);
  const a11y = useAccessibility();

  return (
    <div id="accessibility-compliance-widget" className="fixed bottom-6 left-6 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-12 h-12 bg-gradient-to-r from-gold to-gold-dark text-obsidian rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
          aria-label={t.accessibilityOpenBtn}
          title={t.accessibilityOpenBtn}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
            <path d="M12 12V8" />
            <path d="m9 16 3-4 3 4" />
            <path d="M9 10h6" />
          </svg>
        </button>
      ) : (
        <div className="bg-slate text-white border border-gold/30 rounded-2xl shadow-2xl p-5 w-72 max-w-xs" role="dialog" aria-label={t.accessibilityTitle}>
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
            <h4 className="text-xs uppercase tracking-widest text-gold-light font-bold">{t.accessibilityTitle}</h4>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/5 transition cursor-pointer"
              aria-label={t.closeBtn}
            >
              ✕
            </button>
          </div>
          <div className="space-y-4">
            <fieldset>
              <legend className="block text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-medium">
                {t.textScaleLabel}
              </legend>
              <div className="grid grid-cols-3 gap-1.5" role="radiogroup">
                {(['normal', 'large', 'xlarge'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={a11y.fontSize === size}
                    onClick={() => a11y.setFontSize(size)}
                    className={`py-1.5 text-[10px] font-bold rounded transition cursor-pointer ${
                      a11y.fontSize === size ? 'bg-gold text-obsidian' : 'bg-white/5 hover:bg-white/10 text-white'
                    }`}
                  >
                    {size === 'normal' ? t.scaleNormal : size === 'large' ? t.scaleLarge : t.scaleXLarge}
                  </button>
                ))}
              </div>
            </fieldset>
            <Toggle
              label={t.contrastLabel}
              desc={t.contrastDesc}
              on={a11y.highContrast}
              onToggle={a11y.toggleHighContrast}
            />
            <Toggle
              label={t.spacingLabel}
              desc={t.spacingDesc}
              on={a11y.dyslexicFont}
              onToggle={a11y.toggleDyslexicFont}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Toggle({
  label,
  desc,
  on,
  onToggle,
}: {
  label: string;
  desc: string;
  on: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-1 border-t border-white/5 pt-3">
      <div>
        <span className="block text-xs font-bold text-white">{label}</span>
        <span className="block text-[10px] text-gray-400 mt-0.5">{desc}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={onToggle}
        className={`w-10 h-6 flex items-center rounded-full p-0.5 transition duration-300 cursor-pointer ${
          on ? 'bg-emerald-500' : 'bg-gray-600'
        }`}
        aria-label={label}
      >
        <span className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-300 ${on ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
    </div>
  );
}