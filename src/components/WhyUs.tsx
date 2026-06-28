import { useCallback, useState } from 'react';
import { useOnceVisible } from '../hooks/useOnceVisible';

type WhyUsProps = {
  t: {
    whyTag: string;
    whyTitle: string;
    why1Title: string;
    why1Desc: string;
    why2Title: string;
    why2Desc: string;
    why3Title: string;
    why3Desc: string;
    why4Title: string;
    why4Desc: string;
    skillsTitle: string;
    skill1Name: string;
    skill2Name: string;
    skill3Name: string;
    skill4Name: string;
    skillsFooter: string;
  };
};

const ADVANTAGES = [
  { roman: 'I', titleKey: 'why1Title' as const, descKey: 'why1Desc' as const },
  { roman: 'II', titleKey: 'why2Title' as const, descKey: 'why2Desc' as const },
  { roman: 'III', titleKey: 'why3Title' as const, descKey: 'why3Desc' as const },
  { roman: 'IV', titleKey: 'why4Title' as const, descKey: 'why4Desc' as const },
];

const TARGETS = [
  { nameKey: 'skill1Name' as const, target: 95 },
  { nameKey: 'skill2Name' as const, target: 90 },
  { nameKey: 'skill3Name' as const, target: 100 },
  { nameKey: 'skill4Name' as const, target: 85 },
];

export function WhyUs({ t }: WhyUsProps) {
  const [values, setValues] = useState([0, 0, 0, 0]);
  const [done, setDone] = useState(false);

  const animate = useCallback(() => {
    if (done) return;
    setDone(true);
    const duration = 1500;
    const stepMs = 30;
    const steps = duration / stepMs;
    let n = 0;
    const id = window.setInterval(() => {
      n++;
      setValues(TARGETS.map((s) => Math.min(Math.round((s.target / steps) * n), s.target)));
      if (n >= steps) {
        window.clearInterval(id);
        setValues(TARGETS.map((s) => s.target));
      }
    }, stepMs);
  }, [done]);

  const [ref] = useOnceVisible(animate, 0.2);

  return (
    <section
      id="warum-wir"
      ref={ref}
      className="py-24 bg-gradient-to-b from-bg to-bg/90 border-y border-gold/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="reveal">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.whyTag}</span>
              <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate">{t.whyTitle}</h2>
              <div className="w-20 h-0.5 bg-gold mt-4"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              {ADVANTAGES.map(({ roman, titleKey, descKey }) => (
                <div key={titleKey} className="reveal flex gap-3.5">
                  <div className="w-6 h-6 rounded-full bg-slate text-gold flex items-center justify-center shrink-0 text-xs font-bold font-serif shadow mt-0.5">
                    {roman}
                  </div>
                  <div>
                    <h4 className="text-base font-serif font-bold text-slate">{t[titleKey]}</h4>
                    <p className="text-xs text-ink/85 mt-1 leading-relaxed">{t[descKey]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-card p-7 sm:p-9 rounded-2xl border border-gold/30 shadow-xl reveal">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate mb-6 pb-2 border-b border-black/5">
              {t.skillsTitle}
            </h3>
            <div className="space-y-6">
              {TARGETS.map((s, i) => (
                <div key={s.nameKey}>
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="font-semibold text-slate">{t[s.nameKey]}</span>
                    <span className="font-bold text-gold-dark">{values[i]}%</span>
                  </div>
                  <div className="h-2 bg-bg border border-gold/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-dark to-gold rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${values[i]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed mt-6 text-center italic">{t.skillsFooter}</p>
          </div>
        </div>
      </div>
    </section>
  );
}