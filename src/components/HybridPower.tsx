import { Activity, Building2, Clock, Database, ShieldCheck, Zap } from 'lucide-react';

type HybridProps = {
  t: {
    hybridTag: string;
    hybridTitle: string;
    hybridSubtitle: string;
    hybridDesc: string;
    hybridUspTitle: string;
    hybridUsp1Title: string;
    hybridUsp1Desc: string;
    hybridUsp2Title: string;
    hybridUsp2Desc: string;
    hybridUsp3Title: string;
    hybridUsp3Desc: string;
    hybridSectorDC: string;
    hybridSectorDCDec: string;
    hybridSectorHC: string;
    hybridSectorHCDec: string;
    hybridSectorMfg: string;
    hybridSectorMfgDec: string;
    hybridSpecsTitle: string;
    hybridTableModel: string;
    hybridTableCapacity: string;
    hybridTableOutput: string;
    hybridTableAmps: string;
    hybridTableWeight: string;
    hybridTableDim: string;
    hybridTableConfig: string;
  };
};

const ROWS = [
  { model: 'HPS-625', cap: '625 kVA', out: '500 kW/h', amps: '900 A', weight: '4.800 kg', dim: '2.4 x 3.8 x 2.2 m' },
  { model: 'HPS-1250', cap: '1.250 kVA', out: '1.000 kW/h', amps: '1.800 A', weight: '8.500 kg', dim: '2.4 x 6.0 x 2.6 m', stripe: true },
  { model: 'HPS-2500', cap: '2.500 kVA', out: '2.000 kW/h', amps: '3.600 A', weight: '15.200 kg', dim: '3.0 x 12.1 x 2.9 m' },
  { model: 'HPS-7500 (Parallel)', cap: '7.500 kVA', out: '6.000 kW/h', amps: '10.800 A', weight: 'config', dim: 'config', stripe: true },
];

const BG_SECTOR = 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800';

export function HybridPower({ t }: HybridProps) {
  return (
    <section id="hybrid-power" className="py-24 bg-gradient-to-b from-bg to-bg/90 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.hybridTag}</span>
          <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate leading-tight">{t.hybridTitle}</h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
          <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.hybridSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-16">
          <article className="reveal lg:col-span-7 flex flex-col justify-between bg-card p-8 sm:p-10 rounded-2xl border border-gold/30 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-bg rounded-full -mr-10 -mt-10 blur-xl"></div>
            <div className="relative z-10">
              <p className="text-sm text-ink/85 leading-relaxed mb-8">{t.hybridDesc}</p>
              <h4 className="text-xs uppercase tracking-[0.15em] font-bold text-gold-dark mb-6 font-sans">{t.hybridUspTitle}</h4>
              <div className="space-y-6">
                {[
                  { Icon: Zap, title: t.hybridUsp1Title, desc: t.hybridUsp1Desc },
                  { Icon: ShieldCheck, title: t.hybridUsp2Title, desc: t.hybridUsp2Desc },
                  { Icon: Clock, title: t.hybridUsp3Title, desc: t.hybridUsp3Desc },
                ].map(({ Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="mt-1 w-5 h-5 rounded-full bg-slate flex items-center justify-center text-gold shrink-0">
                      <Icon className="w-3 h-3" aria-hidden="true" />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate font-sans">{title}</h5>
                      <p className="text-xs text-ink/80 mt-1 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="reveal lg:col-span-5 flex flex-col justify-between bg-slate text-white p-8 sm:p-10 rounded-2xl border border-gold/20 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-15">
              <img
                src={BG_SECTOR}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover filter grayscale"
                loading="lazy"
                decoding="async"
                width={800}
                height={600}
              />
            </div>
            <div className="relative z-10 space-y-8">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-sans font-medium">B2B Core Sectors</span>
                <h4 className="text-2xl font-serif font-bold text-gold-light mt-1">Application Targets</h4>
              </div>
              <div className="space-y-6">
                {[
                  { Icon: Database, title: t.hybridSectorDC, desc: t.hybridSectorDCDec },
                  { Icon: Activity, title: t.hybridSectorHC, desc: t.hybridSectorHCDec },
                  { Icon: Building2, title: t.hybridSectorMfg, desc: t.hybridSectorMfgDec },
                ].map(({ Icon, title, desc }, i, arr) => (
                  <div key={title} className={`flex items-start gap-3.5 ${i < arr.length - 1 ? 'pb-4 border-b border-white/10' : ''}`}>
                    <Icon className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h5 className="text-xs uppercase tracking-wider font-bold text-white font-sans">{title}</h5>
                      <p className="text-[11px] text-bg/80 mt-1 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        <div className="reveal bg-card p-6 sm:p-8 rounded-2xl border border-gold/25 shadow-xl overflow-x-auto">
          <h3 className="text-lg sm:text-xl font-bold font-serif text-slate mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-gold-dark" aria-hidden="true" />
            {t.hybridSpecsTitle}
          </h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-gold/20 text-gold-dark uppercase tracking-wider font-semibold">
                <th className="py-3 px-2 font-sans">{t.hybridTableModel}</th>
                <th className="py-3 px-2 font-sans">{t.hybridTableCapacity}</th>
                <th className="py-3 px-2 font-sans">{t.hybridTableOutput}</th>
                <th className="py-3 px-2 font-sans">{t.hybridTableAmps}</th>
                <th className="py-3 px-2 font-sans">{t.hybridTableWeight}</th>
                <th className="py-3 px-2 font-sans">{t.hybridTableDim}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 text-ink/95 font-sans">
              {ROWS.map((r) => (
                <tr key={r.model} className={r.stripe ? 'bg-bg' : ''}>
                  <td className="py-3 px-2 font-bold font-serif text-slate">{r.model}</td>
                  <td className="py-3 px-2 font-medium">{r.cap}</td>
                  <td className="py-3 px-2">{r.out}</td>
                  <td className="py-3 px-2">{r.amps}</td>
                  <td className={`py-3 px-2 ${r.weight === 'config' ? 'text-gold-dark italic' : ''}`}>
                    {r.weight === 'config' ? t.hybridTableConfig : r.weight}
                  </td>
                  <td className={`py-3 px-2 ${r.dim === 'config' ? 'text-gold-dark italic' : ''}`}>
                    {r.dim === 'config' ? t.hybridTableConfig : r.dim}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}