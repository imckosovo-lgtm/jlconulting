import { Quote } from 'lucide-react';

type FounderProps = {
  t: {
    founderQuote: string;
    founderName: string;
    founderRole: string;
  };
};

const PORTRAIT = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800';

export function Founder({ t }: FounderProps) {
  return (
    <section id="gruender" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-slate text-white rounded-3xl overflow-hidden shadow-2xl border border-gold/20 reveal">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-4 h-full min-h-[350px] relative">
            <img
              src={PORTRAIT}
              alt={`${t.founderName} – ${t.founderRole}`}
              className="w-full h-full object-cover object-top absolute inset-0 filter brightness-[0.85] contrast-[1.05]"
              loading="lazy"
              decoding="async"
              width={800}
              height={1067}
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-slate/40 to-slate"></div>
          </div>
          <div className="md:col-span-8 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <div className="text-gold mb-4">
              <Quote className="w-12 h-12 stroke-[1.5]" aria-hidden="true" />
            </div>
            <blockquote className="text-lg sm:text-xl md:text-2xl font-serif italic text-white/95 leading-relaxed mb-6">
              {t.founderQuote}
            </blockquote>
            <div className="border-t border-white/10 pt-4 mt-2">
              <p className="text-gold-light font-bold text-lg tracking-wide">{t.founderName}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold mt-0.5">{t.founderRole}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}