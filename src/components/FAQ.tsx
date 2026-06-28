import { useState } from 'react';

type FAQProps = {
  t: {
    faqTag: string;
    faqTitle: string;
    faqSubtitle: string;
    faq1Q: string;
    faq1A: string;
    faq2Q: string;
    faq2A: string;
    faq3Q: string;
    faq3A: string;
    faq4Q: string;
    faq4A: string;
    faq5Q: string;
    faq5A: string;
  };
};

const ITEMS = [
  { qKey: 'faq1Q' as const, aKey: 'faq1A' as const },
  { qKey: 'faq2Q' as const, aKey: 'faq2A' as const },
  { qKey: 'faq3Q' as const, aKey: 'faq3A' as const },
  { qKey: 'faq4Q' as const, aKey: 'faq4A' as const },
  { qKey: 'faq5Q' as const, aKey: 'faq5A' as const },
];

export function FAQ({ t }: FAQProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="reveal text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.faqTag}</span>
        <h2 className="text-3xl sm:text-4xl font-semibold mt-2 text-slate">{t.faqTitle}</h2>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4"></div>
        <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.faqSubtitle}</p>
      </div>
      <div className="space-y-3">
        {ITEMS.map(({ qKey, aKey }, i) => {
          const isOpen = open === i;
          return (
            <div
              key={qKey}
              className={`reveal border rounded-xl overflow-hidden bg-card transition-colors ${
                isOpen ? 'border-gold/50 shadow-md' : 'border-gold/15 hover:border-gold/30'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left px-5 py-4 flex items-start justify-between gap-4 cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
              >
                <span className="font-serif font-semibold text-slate text-base sm:text-lg">{t[qKey]}</span>
                <span
                  className={`shrink-0 w-6 h-6 rounded-full border border-gold/50 flex items-center justify-center text-gold-dark text-lg leading-none transition-transform ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              {isOpen && (
                <div id={`faq-panel-${i}`} className="px-5 pb-5 text-sm text-ink/85 leading-relaxed border-t border-black/5 pt-3">
                  {t[aKey]}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}