import { ArrowRight, Briefcase, CheckCircle, Coins, Globe, Sparkles } from 'lucide-react';

type ServicesProps = {
  t: {
    servicesTag: string;
    servicesTitle: string;
    servicesSub: string;
    s1Label: string;
    s1Title: string;
    s1Desc: string;
    s1Bullet1: string;
    s1Bullet2: string;
    s1Bullet3: string;
    s1LabelMore: string;
    s2Label: string;
    s2Title: string;
    s2Desc: string;
    s2Bullet1: string;
    s2Bullet2: string;
    s2Bullet3: string;
    s2LabelMore: string;
    s3Label: string;
    s3Title: string;
    s3Desc: string;
    s3Bullet1: string;
    s3Bullet2: string;
    s3Bullet3: string;
    s3LabelMore: string;
    s4Label: string;
    s4Title: string;
    s4Desc: string;
    s4Bullet1: string;
    s4Bullet2: string;
    s4Bullet3: string;
    s4LabelMore: string;
  };
};

export function Services({ t }: ServicesProps) {
  const pillars = [
    {
      Icon: Briefcase,
      label: t.s1Label,
      title: t.s1Title,
      desc: t.s1Desc,
      bullets: [t.s1Bullet1, t.s1Bullet2, t.s1Bullet3],
      more: t.s1LabelMore,
      theme: 'dark',
    },
    {
      Icon: Coins,
      label: t.s2Label,
      title: t.s2Title,
      desc: t.s2Desc,
      bullets: [t.s2Bullet1, t.s2Bullet2, t.s2Bullet3],
      more: t.s2LabelMore,
      theme: 'light',
    },
    {
      Icon: Globe,
      label: t.s3Label,
      title: t.s3Title,
      desc: t.s3Desc,
      bullets: [t.s3Bullet1, t.s3Bullet2, t.s3Bullet3],
      more: t.s3LabelMore,
      theme: 'light',
    },
    {
      Icon: Sparkles,
      label: t.s4Label,
      title: t.s4Title,
      desc: t.s4Desc,
      bullets: [t.s4Bullet1, t.s4Bullet2, t.s4Bullet3],
      more: t.s4LabelMore,
      theme: 'dark',
    },
  ];

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="reveal text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.servicesTag}</span>
        <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate leading-tight">{t.servicesTitle}</h2>
        <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
        <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.servicesSub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {pillars.map(({ Icon, label, title, desc, bullets, more, theme }) => {
          const isDark = theme === 'dark';
          return (
            <article
              key={label}
              className={`reveal flex flex-col justify-between p-8 rounded-2xl shadow-xl group transition-all duration-300 ${
                isDark
                  ? 'bg-slate text-white border border-gold/20 hover:border-gold/60'
                  : 'bg-card text-ink border border-gold/25 hover:shadow-2xl hover:border-gold-dark'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isDark ? 'bg-white/5 border border-gold/40 text-gold' : 'bg-bg border border-gold/40 text-gold-dark'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-[10px] uppercase tracking-widest font-sans font-semibold px-2.5 py-1 rounded-full ${
                      isDark
                        ? 'text-gold bg-gold/10 border border-gold/20'
                        : 'text-gold-dark bg-gold/15'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <h3 className={`text-2xl font-bold font-serif mb-3 ${isDark ? 'text-gold-light' : 'text-slate'}`}>
                  {title}
                </h3>
                <p className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-ink/85'}`}>{desc}</p>
                <ul className={`space-y-2.5 text-xs ${isDark ? 'text-gray-300' : 'text-ink/80'}`}>
                  {bullets.map((b, i) => (
                    <li key={i} className={`flex items-center gap-2 ${isDark ? '' : 'text-gold-dark'}`}>
                      {isDark ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                      ) : (
                        <CheckCircle className="w-4 h-4 shrink-0 text-gold" aria-hidden="true" />
                      )}
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`mt-8 pt-4 flex items-center justify-between text-xs uppercase tracking-wider font-semibold ${
                  isDark ? 'border-t border-white/5 text-gold' : 'border-t border-black/5 text-gold-dark'
                }`}
              >
                <span>{more}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}