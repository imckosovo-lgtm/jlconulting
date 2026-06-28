type MarketsProps = {
  t: {
    marketsTag: string;
    marketsTitle: string;
    marketsSubtitle: string;
    marketDachTitle: string;
    marketDachDesc: string;
    marketDubaiTitle: string;
    marketDubaiDesc: string;
    marketKosovoTitle: string;
    marketKosovoDesc: string;
  };
};

export function Markets({ t }: MarketsProps) {
  const cards = [
    { badge: 'DACH', title: t.marketDachTitle, desc: t.marketDachDesc, intensity: 'low' },
    { badge: 'VAE', title: t.marketDubaiTitle, desc: t.marketDubaiDesc, intensity: 'high' },
    { badge: 'RKS', title: t.marketKosovoTitle, desc: t.marketKosovoDesc, intensity: 'low' },
  ];
  return (
    <section id="maerkte" className="py-20 bg-gradient-to-b from-bg to-bg/90 border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{t.marketsTag}</span>
          <h2 className="text-3xl sm:text-5xl font-semibold mt-2 text-slate">{t.marketsTitle}</h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4"></div>
          <p className="text-ink/85 mt-4 text-sm sm:text-base leading-relaxed">{t.marketsSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map(({ badge, title, desc, intensity }) => (
            <article
              key={badge}
              className={`reveal glass-light rounded-xl p-6 border flex items-center gap-4 bg-card shadow-md relative overflow-hidden group ${intensity === 'high' ? 'border-gold/30' : 'border-gold/20'}`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-bg rounded-full -mr-8 -mt-8 group-hover:bg-gold/10 transition-colors"></div>
              <div
                className={`w-14 h-14 rounded-full bg-slate text-gold flex items-center justify-center font-bold font-serif text-lg border border-gold/40 shadow-inner shrink-0 relative z-10 ${
                  intensity === 'high' ? 'animate-pulse-slow' : ''
                }`}
              >
                {badge}
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate font-serif pr-4">{title}</h3>
                <p className="text-xs text-ink/80 mt-1 leading-relaxed">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}