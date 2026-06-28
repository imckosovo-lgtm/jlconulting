import { Briefcase, Coins, ShieldCheck, Sparkles } from 'lucide-react';
import droneImage from '../assets/images/hero-drone-1600.webp';

type MandatesProps = {
  t: {
    mandatesTag: string;
    mandatesTitle: string;
    mandatesSubtitle: string;
    mandateDroneClient: string;
    mandateDroneTitle: string;
    mandateDroneDesc: string;
    mandateDroneTrack1Name: string;
    mandateDroneTrack1Desc: string;
    mandateDroneTrack2Name: string;
    mandateDroneTrack2Desc: string;
    mandateDroneValueName: string;
    mandateDroneValueDesc: string;
    mandateGoldClient: string;
    mandateGoldTitle: string;
    mandateGoldDesc: string;
    mandateGoldLoiBadge: string;
    mandateGoldBrokerTrust: string;
    loiRefNumVal: string;
    loiDate: string;
    loiDateVal: string;
    loiCommodity: string;
    loiCommodityVal: string;
    loiPurity: string;
    loiPurityVal: string;
    loiQuantity: string;
    loiQuantityVal: string;
    loiDuration: string;
    loiDurationVal: string;
    loiPrice: string;
    loiPriceVal: string;
    loiTerms: string;
    loiTermsVal: string;
    loiPayment: string;
    loiPaymentVal: string;
    loiDestination: string;
    loiDestinationVal: string;
    loiValidation: string;
    loiValidationVal: string;
  };
};

const LOI_ROWS: Array<[string, string, boolean?]> = [
  ['loiCommodity', 'loiCommodityVal'],
  ['loiPurity', 'loiPurityVal'],
  ['loiQuantity', 'loiQuantityVal', true],
  ['loiDuration', 'loiDurationVal'],
  ['loiPrice', 'loiPriceVal'],
  ['loiTerms', 'loiTermsVal'],
  ['loiPayment', 'loiPaymentVal'],
  ['loiDestination', 'loiDestinationVal', true],
];

export function Mandates({ t }: MandatesProps) {
  return (
    <section id="mandat" className="py-24 bg-[#0F0E0D] text-white border-t border-gold/20 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="reveal text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold inline-block mb-3 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            {t.mandatesTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-bg leading-tight">{t.mandatesTitle}</h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-5"></div>
          <p className="text-gray-400 mt-5 text-sm sm:text-base leading-relaxed">{t.mandatesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <article className="reveal lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-slate border border-gold/20 shadow-2xl relative overflow-hidden group hover:border-gold/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-950/15 rounded-full -mr-10 -mt-10 blur-xl"></div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs text-gold-light mb-6">
                <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                <span>{t.mandateDroneClient}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-bg leading-tight mb-4">{t.mandateDroneTitle}</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">{t.mandateDroneDesc}</p>

              <div className="relative h-48 w-full rounded-xl overflow-hidden mb-8 border border-white/10 group-hover:border-gold/30 transition-all duration-500 shadow-lg">
                <img
                  src={droneImage}
                  alt="Saudi Arabia eVTOL Aviation Mandate"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1067}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate via-transparent to-transparent opacity-50"></div>
              </div>

              <div className="space-y-6 mb-8">
                {[t.mandateDroneTrack1Name, t.mandateDroneTrack2Name].map((name, i) => {
                  const desc = i === 0 ? t.mandateDroneTrack1Desc : t.mandateDroneTrack2Desc;
                  return (
                    <div key={name} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-all">
                      <span className="text-[10px] font-bold text-gold tracking-widest block uppercase mb-1">
                        TRACK 0{i + 1}
                      </span>
                      <h4 className="font-semibold text-sm text-bg mb-1">{name}</h4>
                      <p className="text-xs text-gray-400 leading-normal">{desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="border-t border-white/10 pt-6">
              <span className="text-xs font-bold text-gold uppercase tracking-wider block mb-2">{t.mandateDroneValueName}</span>
              <p className="text-xs text-gray-400 leading-relaxed">{t.mandateDroneValueDesc}</p>
            </div>
          </article>

          <article className="reveal lg:col-span-6 flex flex-col justify-between p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#121110] to-[#1A1817] border border-gold/30 shadow-2xl relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/35 text-xs text-gold-light">
                  <Coins className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  <span>{t.mandateGoldClient}</span>
                </div>
                <span className="text-[10px] bg-amber-950/40 border border-gold/35 text-amber-300 px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                  {t.mandateGoldLoiBadge}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-bg leading-tight mb-4">{t.mandateGoldTitle}</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">{t.mandateGoldDesc}</p>

              <div className="bg-bg text-slate p-5 sm:p-6 rounded-xl shadow-inner border border-gold/40 font-sans text-left relative overflow-hidden mb-6 select-none sm:mx-1">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
                  <Briefcase className="w-72 h-72 text-slate" aria-hidden="true" />
                </div>
                <div className="flex justify-between items-start border-b border-slate/10 pb-3 mb-4 text-[10px] text-gray-500 font-mono">
                  <div>
                    <p className="font-bold text-gray-800">REF: {t.loiRefNumVal}</p>
                    <p>{t.loiDate}: {t.loiDateVal}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-750 uppercase tracking-widest text-[9px]">LETTER OF INTEREST</p>
                    <p className="italic text-gold-dark">Verified Intermediary Mandate</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-[10px] sm:text-xs font-sans">
                  {LOI_ROWS.map(([labelKey, valueKey, isBold]) => {
                    const label = t[labelKey as keyof MandatesProps['t']] as string;
                    const value = t[valueKey as keyof MandatesProps['t']] as string;
                    const isLast = !isBold && labelKey === 'loiDestination';
                    return (
                      <div key={labelKey} className={`grid grid-cols-12 items-center ${isLast ? '' : 'border-b border-slate/5 pb-1.5'}`}>
                        <span className="col-span-4 font-semibold text-gray-650">{label}:</span>
                        <span
                          className={`col-span-8 ${
                            isBold
                              ? 'font-bold text-amber-800 tracking-wide'
                              : labelKey === 'loiPurity' || labelKey === 'loiDuration' || labelKey === 'loiTerms' || labelKey === 'loiDestination'
                                ? 'text-gray-800'
                                : labelKey === 'loiPrice'
                                  ? 'text-gray-700 italic pr-1'
                                  : labelKey === 'loiPayment'
                                    ? 'text-gray-700 font-mono text-[9px] sm:text-[10px] leading-tight'
                                    : labelKey === 'loiCommodity'
                                      ? 'font-bold text-gray-900 tracking-wide'
                                      : 'font-bold text-gray-900'
                          }`}
                        >
                          {value}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-slate/10 mt-4 pt-3 flex justify-between items-end">
                  <div className="text-[8px] text-gray-500 max-w-[60%]">
                    <p className="font-bold text-gray-700">{t.loiValidation}:</p>
                    <p className="italic text-amber-900">{t.loiValidationVal}</p>
                  </div>
                  <div className="flex flex-col items-center justify-end relative">
                    <div className="transform rotate-3 bg-gold-dark/10 border border-gold-dark/40 px-2 py-1 rounded text-[8px] font-mono font-bold tracking-widest text-gold-dark uppercase text-center select-none shadow">
                      <ShieldCheck className="w-3.5 h-3.5 mx-auto mb-0.5 text-emerald-700 inline" aria-hidden="true" />
                      <span className="block mt-0.5">COMPLIANT VERIFIED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-6">
              <p className="text-xs text-gray-400 italic leading-relaxed">{t.mandateGoldBrokerTrust}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}