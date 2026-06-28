import { Droplet, Globe } from 'lucide-react';

type SachwerteProps = {
  t: {
    adgreenTag: string;
    adgreenTitle: string;
    adgreenSubtitle: string;
    adgreenBlockTag: string;
    adgreenBlockTitle: string;
    adgreenBlockSub: string;
    adgreenBlockDesc: string;
    adgreenUsp1: string;
    adgreenUsp2: string;
    adgreenUsp3: string;
    adgreenUsp4: string;
    adgreenUsp5: string;
    adgreenCertTitle: string;
    adgreenCertDesc: string;
    adgreenPhase1_Title: string;
    adgreenPhase1_Desc: string;
    adgreenPhase2_Title: string;
    adgreenPhase2_Desc: string;
    adgreenPhase3_Title: string;
    adgreenPhase3_Desc: string;
    adgreenBlockFooter: string;
    dubaiBlockTag: string;
    dubaiBlockTitle: string;
    dubaiBlockSub: string;
    dubaiBlockDesc: string;
    dubaiStep1Title: string;
    dubaiStep1Desc: string;
    dubaiStep2Title: string;
    dubaiStep2Desc: string;
    dubaiStep3Title: string;
    dubaiStep3Desc: string;
    dubaiTaxText: string;
    dubaiFooter: string;
  };
};

export function Sachwerte({ t }: SachwerteProps) {
  const usps = [t.adgreenUsp1, t.adgreenUsp2, t.adgreenUsp3, t.adgreenUsp4, t.adgreenUsp5];
  const phases = [
    { title: t.adgreenPhase1_Title, desc: t.adgreenPhase1_Desc },
    { title: t.adgreenPhase2_Title, desc: t.adgreenPhase2_Desc },
    { title: t.adgreenPhase3_Title, desc: t.adgreenPhase3_Desc },
  ];
  const steps = [
    { title: t.dubaiStep1Title, desc: t.dubaiStep1Desc },
    { title: t.dubaiStep2Title, desc: t.dubaiStep2Desc },
    { title: t.dubaiStep3Title, desc: t.dubaiStep3Desc },
  ];

  return (
    <section id="sachwerte" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="reveal text-center max-w-3xl mx-auto mb-20">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.adgreenTag}</span>
        <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate leading-tight">{t.adgreenTitle}</h2>
        <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
        <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.adgreenSubtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        <article className="reveal flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-slate text-white border border-gold/30 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-950/15 rounded-full -mr-10 -mt-10 blur-xl"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-xs text-gold-light mb-6">
              <Droplet className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t.adgreenBlockTag}</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2 leading-tight">{t.adgreenBlockTitle}</h3>
            <p className="text-xs uppercase tracking-widest text-gold mb-6">{t.adgreenBlockSub}</p>
            <p className="text-sm text-gray-300 leading-relaxed mb-8">{t.adgreenBlockDesc}</p>
            <div className="space-y-4 mb-6 text-xs text-gray-300">
              {usps.map((u) => (
                <div key={u} className="flex items-start gap-2.5">
                  <span className="text-gold font-bold">✓</span>
                  <div>{u}</div>
                </div>
              ))}
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
              <h4 className="text-[11px] uppercase tracking-widest text-gold-light font-bold mb-1 flex items-center gap-1.5 font-sans">
                🛡️ {t.adgreenCertTitle}
              </h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">{t.adgreenCertDesc}</p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-[10px] text-center border-t border-white/10 pt-4">
              {phases.map((p) => (
                <div key={p.title} className="p-2 bg-white/5 rounded border border-white/5">
                  <div className="font-semibold text-gold-light">{p.title}</div>
                  <div className="text-[9px] text-gray-400 mt-0.5">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gold uppercase tracking-wider font-semibold">
            <span>{t.adgreenBlockFooter}</span>
          </div>
        </article>

        <article className="reveal flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-card text-slate border border-gold/35 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-bg rounded-full -mr-10 -mt-10 blur-xl"></div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-xs text-gold-dark mb-6">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.dubaiBlockTag}</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-slate mb-2 leading-tight">{t.dubaiBlockTitle}</h3>
            <p className="text-xs uppercase tracking-widest text-gold-dark mb-6">{t.dubaiBlockSub}</p>
            <p className="text-sm text-ink/85 leading-relaxed mb-8">{t.dubaiBlockDesc}</p>
            <div className="space-y-4 mb-6">
              {steps.map((s, i) => (
                <div key={s.title} className="flex items-start gap-4">
                  <div className="mt-1 w-5 h-5 rounded-full bg-bg border border-gold flex items-center justify-center text-gold-dark shrink-0 text-xs font-semibold font-sans">
                    {i + 1}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate font-sans">{s.title}</h5>
                    <p className="text-[11px] text-ink/80 mt-0.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-gray-500 italic bg-bg p-3 rounded-lg border border-gold/15 leading-relaxed">
              {t.dubaiTaxText}
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between text-xs text-gold-dark uppercase tracking-wider font-semibold">
            <span>{t.dubaiFooter}</span>
          </div>
        </article>
      </div>
    </section>
  );
}