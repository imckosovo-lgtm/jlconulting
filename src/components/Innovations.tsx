import { Award, Check, Droplet, Lock } from 'lucide-react';
import type { Lang } from '../hooks/useLang';

type InnovationsProps = {
  lang: Lang;
  t: {
    innovTag: string;
    innovTitle: string;
    innovSubtitle: string;
    innov1Tag: string;
    innov1Title: string;
    innov1Sub: string;
    innov1Desc: string;
    innov1DetailTitle: string;
    innov1DetailDesc: string;
    innov1Footer: string;
    innov2Tag: string;
    innov2Title: string;
    innov2Sub: string;
    innov2Desc: string;
    innov2DetailTitle: string;
    innov2DetailDesc: string;
    innov2Footer: string;
    innov3Tag: string;
    innov3Title: string;
    innov3Sub: string;
    innov3Desc: string;
    innov3DetailTitle: string;
    innov3DetailDesc: string;
    innov3Footer: string;
  };
};

const BG_LIQUID = 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800';
const BG_WATER = 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800';
const BG_SECURITY = 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&q=80&w=800';

export function Innovations({ lang, t }: InnovationsProps) {
  const freeTestLabel = lang === 'de' ? '30 Tage kostenlos' : '30 days free test';

  const cards = [
    {
      bg: BG_LIQUID,
      alt: 'Liquid-Glass',
      bgClass: 'bg-slate text-white border-gold/20 hover:border-gold/50',
      innerBgClass: 'bg-white/5 border-white/10 text-gray-300',
      detailTitleClass: 'text-white',
      tagClass: 'text-gold bg-white/5 border-white/5',
      titleClass: 'text-gold-light',
      subClass: 'text-bg/60',
      descClass: 'text-bg/85',
      footerClass: 'border-white/10 text-gold',
      Icon: Award,
      tag: t.innov1Tag,
      title: t.innov1Title,
      sub: t.innov1Sub,
      desc: t.innov1Desc,
      detailTitle: t.innov1DetailTitle,
      detailDesc: t.innov1DetailDesc,
      footer: t.innov1Footer,
    },
    {
      bg: BG_WATER,
      alt: 'Hexagonale Wassertechnologie',
      bgClass: 'bg-card text-slate border-gold/30 hover:border-gold-dark',
      innerBgClass: 'bg-bg border-gold/25 text-ink/85',
      detailTitleClass: 'text-slate',
      tagClass: 'text-gold-dark bg-bg border-gold/20',
      titleClass: 'text-slate',
      subClass: 'text-ink/60',
      descClass: 'text-ink/90',
      footerClass: 'border-black/5 text-gold-dark',
      Icon: Droplet,
      tag: t.innov2Tag,
      title: t.innov2Title,
      sub: t.innov2Sub,
      desc: t.innov2Desc,
      detailTitle: t.innov2DetailTitle,
      detailDesc: t.innov2DetailDesc,
      footer: t.innov2Footer,
      freeTest: true,
    },
    {
      bg: BG_SECURITY,
      alt: 'Hochsicherheitslösungen',
      bgClass: 'bg-slate text-white border-gold/20 hover:border-gold/50',
      innerBgClass: 'bg-white/5 border-white/10 text-gray-300',
      detailTitleClass: 'text-white',
      tagClass: 'text-gold bg-white/5 border-white/5',
      titleClass: 'text-gold-light',
      subClass: 'text-bg/60',
      descClass: 'text-bg/85',
      footerClass: 'border-white/10 text-gold',
      Icon: Lock,
      tag: t.innov3Tag,
      title: t.innov3Title,
      sub: t.innov3Sub,
      desc: t.innov3Desc,
      detailTitle: t.innov3DetailTitle,
      detailDesc: t.innov3DetailDesc,
      footer: t.innov3Footer,
    },
  ];

  return (
    <section id="innovationen" className="py-24 bg-gradient-to-b from-bg/90 to-bg border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.innovTag}</span>
          <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate">{t.innovTitle}</h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
          <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.innovSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cards.map(({ Icon, ...c }) => (
            <article
              key={c.title}
              className={`reveal flex flex-col h-[520px] justify-between p-7 rounded-2xl shadow-2xl relative overflow-hidden transition-all duration-300 group ${c.bgClass}`}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={c.bg}
                  alt={c.alt}
                  className="w-full h-full object-cover opacity-15 filter grayscale group-hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className={`text-xs uppercase tracking-[0.2em] font-medium px-3 py-1 rounded border ${c.tagClass}`}>{c.tag}</div>
                  <Icon className="w-5 h-5 text-gold" aria-hidden="true" />
                </div>
                <h3 className={`text-3xl font-bold font-serif mb-3 ${c.titleClass}`}>{c.title}</h3>
                <h4 className={`text-xs uppercase tracking-widest mb-5 font-sans ${c.subClass}`}>{c.sub}</h4>
                <p className={`text-xs leading-relaxed mb-4 ${c.descClass}`}>{c.desc}</p>
                <div className={`rounded-lg p-3.5 border text-[11px] leading-relaxed ${c.innerBgClass}`}>
                  <h5 className={`font-semibold mb-1.5 flex items-center gap-1.5 ${c.detailTitleClass}`}>
                    <Check className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                    {c.detailTitle}
                  </h5>
                  <p>{c.detailDesc}</p>
                </div>
              </div>
              <div className={`relative z-10 pt-4 border-t text-[10px] tracking-wider uppercase font-sans font-medium flex items-center justify-between ${c.footerClass}`}>
                <span>{c.footer}</span>
                {('freeTest' in c) && (
                  <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[9px] font-bold">{freeTestLabel}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}