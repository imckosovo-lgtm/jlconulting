import { Globe, ShieldCheck, TrendingUp } from 'lucide-react';

type MissionProps = {
  t: {
    missionTag: string;
    missionTitle: string;
    missionSubtitle: string;
    missionP2: string;
    val1Title: string;
    val1Desc: string;
    val2Title: string;
    val2Desc: string;
    val3Title: string;
    val3Desc: string;
  };
};

const FOOTER = ['Wege Ebnen • Werte Sichern', 'Grenzenlos • Weitsichtig', 'Integrität • Exzellenz • Skalierbarkeit'];

export function Mission({ t }: MissionProps) {
  const cards = [
    { Icon: TrendingUp, title: t.val1Title, desc: t.val1Desc, foot: FOOTER[0] },
    { Icon: Globe, title: t.val2Title, desc: t.val2Desc, foot: FOOTER[1] },
    { Icon: ShieldCheck, title: t.val3Title, desc: t.val3Desc, foot: FOOTER[2] },
  ];

  return (
    <section id="mission" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      <div className="reveal text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.missionTag}</span>
        <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate leading-tight">{t.missionTitle}</h2>
        <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
        <p className="text-ink/85 mt-6 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{t.missionSubtitle}</p>
        <p className="text-ink/85 mt-6 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">{t.missionP2}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map(({ Icon, title, desc, foot }, i) => (
          <article
            key={title}
            className="reveal glass-light rounded-xl p-8 tilt-card flex flex-col justify-between border border-gold/10 bg-card shadow-xl"
          >
            <div>
              <div className="w-12 h-12 rounded-lg bg-bg border border-gold/30 flex items-center justify-center text-gold-dark mb-6">
                <Icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-bold text-slate mb-3 font-serif">{title}</h3>
              <p className="text-sm text-ink/85 leading-relaxed">{desc}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-black/5 text-xs text-gold-dark tracking-wider uppercase font-medium">
              {foot}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}