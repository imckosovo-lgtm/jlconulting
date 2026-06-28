import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useScrollPast } from '../hooks/useScrollPast';
import type { Lang } from '../hooks/useLang';

type NavbarProps = {
  lang: Lang;
  onLangChange: (next: Lang) => void;
  t: {
    navHome: string;
    navWerte: string;
    navMaerkte: string;
    navServices: string;
    navInnovations: string;
    navHybrid: string;
    mandatesNav: string;
    navAdGreen: string;
    navExpertise: string;
    navContact: string;
    brandTagline: string;
  };
};

const LINKS: Array<{ href: string; key: keyof NavbarProps['t']; emphasize?: boolean }> = [
  { href: '#home', key: 'navHome' },
  { href: '#mission', key: 'navWerte' },
  { href: '#maerkte', key: 'navMaerkte' },
  { href: '#services', key: 'navServices' },
  { href: '#innovationen', key: 'navInnovations' },
  { href: '#hybrid-power', key: 'navHybrid', emphasize: true },
  { href: '#mandat', key: 'mandatesNav', emphasize: true },
  { href: '#sachwerte', key: 'navAdGreen' },
  { href: '#warum-wir', key: 'navExpertise' },
];

export function Navbar({ lang, onLangChange, t }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrollPast(50, setScrolled);

  return (
    <>
      <a className="skip-link" href="#main">
        Zum Inhalt springen
      </a>
      <nav
        id="navbar-primary"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-slate/95 backdrop-blur-md shadow-lg border-b border-gold/15'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#home" className="flex items-center gap-3 group transition" aria-label="L.J. Consulting – Startseite">
              <img
                src="/logo.svg"
                alt=""
                aria-hidden="true"
                className="h-12 w-auto transition-transform duration-500 group-hover:scale-105"
                width={120}
                height={44}
              />
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className={`px-3.5 py-2 text-sm font-medium tracking-wide text-white/80 hover:text-white hover:bg-white/5 rounded-md transition ${
                    l.emphasize ? 'text-gold-light hover:text-white font-semibold' : ''
                  }`}
                >
                  {t[l.key]}
                </a>
              ))}
              <div className="flex items-center gap-1.5 ml-3 mr-1 bg-white/5 border border-white/10 rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => onLangChange('de')}
                  className={`px-2 py-1 text-[10px] font-bold rounded transition ${lang === 'de' ? 'bg-gold text-obsidian' : 'text-white/60 hover:text-white'}`}
                  aria-label="Wechseln zu Deutsch"
                >
                  DE
                </button>
                <button
                  type="button"
                  onClick={() => onLangChange('en')}
                  className={`px-2 py-1 text-[10px] font-bold rounded transition ${lang === 'en' ? 'bg-gold text-obsidian' : 'text-white/60 hover:text-white'}`}
                  aria-label="Switch to English"
                >
                  EN
                </button>
              </div>
              <a
                href="#kontakt"
                className="ml-2 px-5 py-2.5 bg-gradient-to-r from-gold to-gold-dark hover:opacity-95 text-obsidian font-semibold text-xs uppercase tracking-wider rounded-md shadow-md transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98]"
              >
                {t.navContact}
              </a>
            </div>

            <div className="lg:hidden flex items-center gap-3">
              <button
                type="button"
                onClick={() => onLangChange(lang === 'de' ? 'en' : 'de')}
                className="px-2 py-1 bg-white/5 border border-white/10 text-[10px] font-sans font-bold text-gold rounded transition select-none active:scale-95"
                aria-label={lang === 'de' ? 'Switch to English' : 'Wechseln zu Deutsch'}
              >
                {lang === 'de' ? 'EN' : 'DE'}
              </button>
              <button
                type="button"
                onClick={() => setOpen(!open)}
                className="p-2 text-white/90 hover:text-white hover:bg-white/5 rounded-lg transition"
                aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
                aria-expanded={open}
              >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {open && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-slate/98 backdrop-blur-xl border-b border-gold/20 py-6 px-4 flex flex-col gap-3 shadow-2xl">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 text-base border-b border-white/5 hover:bg-white/5 hover:text-gold rounded transition ${
                  l.emphasize ? 'text-gold-light font-semibold' : 'text-bg'
                }`}
              >
                {t[l.key]}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={() => setOpen(false)}
              className="mt-2 text-center px-5 py-3 w-full bg-gradient-to-r from-gold to-gold-dark text-obsidian font-bold text-sm uppercase tracking-wide rounded shadow transition"
            >
              {t.navContact}
            </a>
          </div>
        )}
      </nav>
    </>
  );
}