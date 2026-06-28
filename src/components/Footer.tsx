import { Clock } from 'lucide-react';
import type { Lang } from '../hooks/useLang';
import { COMPANY } from '../config/contact';

type FooterProps = {
  lang: Lang;
  t: {
    footerDisclaimer: string;
    navHome: string;
    navWerte: string;
    navServices: string;
    mandatesNav: string;
    navAdGreen: string;
    legalTitle: string;
    privacyTitle: string;
  };
  onOpenImpressum: () => void;
  onOpenPrivacy: () => void;
};

const LINKS = [
  { href: '#home', key: 'navHome' as const },
  { href: '#mission', key: 'navWerte' as const },
  { href: '#services', key: 'navServices' as const },
  { href: '#mandat', key: 'mandatesNav' as const },
  { href: '#sachwerte', key: 'navAdGreen' as const },
  { href: '#kontakt', key: 'footerContact' as const },
];

export function Footer({ lang, t, onOpenImpressum, onOpenPrivacy }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer id="footer-primary" className="bg-[#090807] text-white border-t border-gold/10 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-gold/60 flex items-center justify-center p-1 bg-black">
                <div className="w-full h-full border-l border-b border-gold flex items-end justify-start relative text-[11px] text-gold font-bold pb-0.5 pl-0.5">
                  L
                </div>
              </div>
              <span className="font-serif text-lg tracking-wider text-white">L.J. CONSULTING</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {lang === 'de'
                ? 'Exklusive Unternehmensberatung, steuerliche Neuordnung, biologische Kraftstoffoptimierung (AdGreen®) und internationale Markt-Ausdehnung.'
                : 'Exclusive management consulting, tax restructuring, organic fuel optimization (AdGreen®) and international market expansion.'}
            </p>
            <p className="text-[10px] text-gray-500 font-serif">
              {lang === 'de'
                ? 'Ihr globaler Partner für Geschäftsentwicklung, Innovation und Mehrwertschaffung.'
                : 'Your global partner for business development, innovation and value creation.'}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold">
              {lang === 'de' ? 'Verknüpfungen' : 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-gray-400 hover:text-gold transition"
                  >
                    {l.key === 'footerContact' ? (lang === 'de' ? 'Erstgespräch vereinbaren' : 'Schedule intro call') : t[l.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold">
              {lang === 'de' ? 'Technisches SEO & Sitemap' : 'Technical SEO & Sitemap'}
            </h4>
            <div className="p-3.5 bg-white/5 border border-white/5 rounded-lg text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-gold text-[10px] uppercase font-semibold">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'de' ? 'Sitemap-Status' : 'Sitemap Status'}</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                <a href="/sitemap.xml" className="text-gold hover:underline">
                  /sitemap.xml
                </a>{' '}
                ·{' '}
                <a href="/robots.txt" className="text-gold hover:underline">
                  /robots.txt
                </a>{' '}
                · {lang === 'de' ? 'JSON-LD strukturiert eingepflegt' : 'JSON-LD structured data present'}
              </p>
            </div>
            <div className="text-[10px] text-gray-500 leading-relaxed">
              {lang === 'de' ? 'Verantwortlich' : 'Responsible'}: {COMPANY.founder} ({COMPANY.address.street}, {COMPANY.address.postalCode}{' '}
              {COMPANY.address.locality})
              <br />© {year} {COMPANY.legalName}. {lang === 'de' ? 'Alle Rechte vorbehalten.' : 'All rights reserved.'}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-gray-500 max-w-3xl">{t.footerDisclaimer}</p>
          <div className="flex gap-4 text-xs text-gray-400">
            <button onClick={onOpenImpressum} className="hover:text-gold cursor-pointer bg-transparent border-0 p-0 text-xs">
              {t.legalTitle}
            </button>
            <span className="text-white/20">|</span>
            <button onClick={onOpenPrivacy} className="hover:text-gold cursor-pointer bg-transparent border-0 p-0 text-xs">
              {t.privacyTitle}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}