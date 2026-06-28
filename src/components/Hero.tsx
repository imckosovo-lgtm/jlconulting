import { ChevronDown } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import type { Lang } from '../hooks/useLang';

type HeroProps = {
  lang: Lang;
  t: {
    heroMeta: string;
    heroTitle: string;
    heroSubtitle: string;
    heroSlogan: string;
    heroQuote: string;
    ctaButton: string;
    learnMore: string;
    missionP1: string;
  };
};

const HERO_BG =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1920';

const TYPING_WORDS_DE = [
  'Mehrwerte schaffen',
  'Unternehmen skalieren',
  'Chancen nutzen',
  'Vermögen schützen',
  'Internationale Märkte erschließen',
];
const TYPING_WORDS_EN = [
  'create added value',
  'scale businesses',
  'seize opportunities',
  'protect assets',
  'unlock international markets',
];

export function Hero({ lang, t }: HeroProps) {
  const words = lang === 'de' ? TYPING_WORDS_DE : TYPING_WORDS_EN;
  const typed = useTypingEffect(words);

  return (
    <header id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-obsidian">
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-35 object-center"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-transparent"></div>
        <div className="absolute inset-0 bg-radial-at-c from-gold-dark/10 via-obsidian/90 to-obsidian"></div>
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold-dark/8 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-gold/30 rounded-full bg-slate/60 backdrop-blur-md text-xs tracking-wider uppercase text-gold-light mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping"></span>
            <span>{t.heroMeta}</span>
            <span className="text-white/40">|</span>
            <span className="text-white">Stuttgart</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-none mb-6">
            {t.heroTitle} <br />
            <span className="font-serif italic font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gold">
              {t.heroSubtitle}
            </span>
          </h1>

          <div className="h-10 sm:h-12 flex items-center justify-center mb-8">
            <p className="text-lg sm:text-xl md:text-2xl text-bg/95 tracking-wide flex items-center font-serif">
              <span>{t.heroSlogan}&nbsp;</span>
              <span className="text-gold font-sans font-semibold border-r-2 border-gold pr-1.5 py-0.5 inline-block" aria-live="polite">
                {typed}
              </span>
            </p>
          </div>

          <div className="glass-premium rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto mb-10 border border-gold/25 transform transition-all hover:scale-[1.01] relative overflow-hidden group">
            <div className="absolute -inset-full bg-linear-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none"></div>
            <p className="font-serif italic text-xl sm:text-2xl text-gold-light mb-4 tracking-wide leading-snug">
              {t.heroQuote}
            </p>
            <div className="w-16 h-0.5 bg-gold/40 mx-auto my-4 rounded-full"></div>
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-bg/85 font-sans tracking-wide max-w-lg mx-auto">
              {t.missionP1}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#kontakt"
              className="px-8 py-4 bg-gradient-to-r from-gold to-gold-dark hover:from-gold-light hover:to-gold text-obsidian hover:text-black font-bold text-sm uppercase tracking-wider rounded-md shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 w-full sm:w-auto"
            >
              {t.ctaButton}
            </a>
            <a
              href="#services"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-gold font-bold text-sm uppercase tracking-wider rounded-md transition-all duration-300 w-full sm:w-auto"
            >
              {t.learnMore}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 opacity-60">
        <span className="text-[10px] uppercase tracking-widest text-gold">Scrollen</span>
        <ChevronDown className="w-5 h-5 text-white animate-bounce-slow" />
      </div>
    </header>
  );
}