import { Loader2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useContactForm } from '../hooks/useContactForm';
import type { Lang } from '../hooks/useLang';
import { COMPANY, telLink, mailtoLink, mapsLink } from '../config/contact';
import { isFirebaseConfigured } from '../firebase';

type ContactProps = {
  lang: Lang;
  t: {
    contactLeftText: string;
    contactTitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formMsg: string;
    formGdprCheck: string;
    formSubmit: string;
    formSending: string;
    dbModeLive: string;
    dbModeDemo: string;
    // Error strings
    errName: string;
    errEmail: string;
    errMessage: string;
    errGdpr: string;
    // Toast
    toastSuccessTitle: string;
    toastErrorTitle: string;
  };
};

export function Contact({ lang, t }: ContactProps) {
  const form = useContactForm(lang, {
    de: { name: t.errName, email: t.errEmail, message: t.errMessage, gdpr: t.errGdpr },
    en: { name: t.errName, email: t.errEmail, message: t.errMessage, gdpr: t.errGdpr },
  });

  const demoOnline = isFirebaseConfigured();

  return (
    <section id="kontakt" className="py-24 bg-obsidian text-white border-t border-gold/15 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gold-dark/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                {lang === 'de' ? 'Direkte Verbindung' : 'Direct Connection'}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 font-serif text-white">{t.contactTitle}</h2>
              <div className="w-16 h-0.5 bg-gold mt-4"></div>
              <p className="text-xs sm:text-sm text-gray-400 mt-5 leading-relaxed">{t.contactLeftText}</p>
            </div>

            <div className="space-y-4">
              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-[10px] uppercase tracking-widest text-gold">{lang === 'de' ? 'Hauptsitz Stuttgart' : 'Headquarters Stuttgart'}</h5>
                  <p className="text-xs font-semibold text-white mt-0.5 truncate">
                    {COMPANY.address.street}, {COMPANY.address.postalCode} {COMPANY.address.locality},{' '}
                    {lang === 'de' ? 'Deutschland' : 'Germany'}
                  </p>
                </div>
              </a>

              <a
                href={telLink()}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest text-gold">{lang === 'de' ? 'Direktruf Inhaber' : 'Direct Line'}</h5>
                  <p className="text-xs font-semibold text-white mt-0.5">{COMPANY.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={mailtoLink()}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h5 className="text-[10px] uppercase tracking-widest text-gold">{lang === 'de' ? 'E-Mail-Anbindung' : 'Email Contact'}</h5>
                  <p className="text-xs font-semibold text-white mt-0.5 truncate">{COMPANY.email}</p>
                </div>
              </a>
            </div>

            <div className="border-l-2 border-gold pl-4 py-1 italic font-serif text-sm text-gold-light">
              {lang === 'de' ? '"Denn dein Netzwerk ist deine stärkste Währung!"' : '"Your network is your strongest currency!"'}
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate p-6 sm:p-10 rounded-2xl border border-gold/25 shadow-2xl">
            <h3 className="text-2xl font-serif font-bold text-white mb-1.5">
              {lang === 'de' ? 'Diskrete Anfrage übermitteln' : 'Send a confidential inquiry'}
            </h3>
            <p className="text-xs text-gray-400 mb-6">
              {lang === 'de'
                ? 'Füllen Sie die Felder aus. Ihre Daten werden verschlüsselt übertragen und absolut vertraulich behandelt.'
                : 'Fill in the fields. Your data is transmitted encrypted and treated with absolute confidentiality.'}
            </p>

            <form onSubmit={form.handleSubmit} className="space-y-4" noValidate={!demoOnline}>
              <div>
                <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-bg/60 mb-1.5 font-medium">
                  {t.formName} <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.form.name}
                  onChange={form.handleChange}
                  aria-invalid={!!form.errors.name}
                  className="w-full bg-white/5 border border-white/10 focus:border-gold focus:ring-1 focus:ring-gold rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 transition"
                  required
                />
                {form.errors.name && <p className="text-red-400 text-[10px] mt-1">{form.errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-bg/60 mb-1.5 font-medium">
                    {t.formEmail} <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.form.email}
                    onChange={form.handleChange}
                    aria-invalid={!!form.errors.email}
                    className="w-full bg-white/5 border border-white/10 focus:border-gold focus:ring-1 focus:ring-gold rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 transition"
                    required
                  />
                  {form.errors.email && <p className="text-red-400 text-[10px] mt-1">{form.errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-bg/60 mb-1.5 font-medium">
                    {t.formPhone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.form.phone}
                    onChange={form.handleChange}
                    className="w-full bg-white/5 border border-white/10 focus:border-gold focus:ring-1 focus:ring-gold rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-bg/60 mb-1.5 font-medium">
                  {t.formMsg.replace(/\.{3}$/, '')} <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.form.message}
                  onChange={form.handleChange}
                  aria-invalid={!!form.errors.message}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 focus:border-gold focus:ring-1 focus:ring-gold rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 transition resize-none"
                  required
                />
                {form.errors.message && <p className="text-red-400 text-[10px] mt-1">{form.errors.message}</p>}
              </div>

              <div className="flex items-start gap-2.5 mt-2">
                <input
                  type="checkbox"
                  id="gdprAccepted"
                  name="gdprAccepted"
                  checked={form.gdpr}
                  onChange={(e) => form.setGdpr(e.target.checked)}
                  aria-invalid={!!form.errors.gdpr}
                  className="mt-0.5 h-4 w-4 rounded border-white/10 bg-white/5 text-gold focus:ring-gold transition cursor-pointer shrink-0"
                />
                <label htmlFor="gdprAccepted" className="text-[11px] text-gray-400 select-none cursor-pointer leading-relaxed">
                  {t.formGdprCheck}
                </label>
              </div>
              {form.errors.gdpr && <p className="text-red-400 text-[10px] mt-1">{form.errors.gdpr}</p>}

              <div className="flex items-center gap-1.5 py-2 px-3.5 rounded bg-white/5 border border-white/5 text-[9px] text-gold/70 select-none">
                <div className={`w-1.5 h-1.5 rounded-full ${demoOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></div>
                <span>{demoOnline ? t.dbModeLive : t.dbModeDemo}</span>
              </div>

              <button
                type="submit"
                disabled={form.isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-gold to-gold-dark hover:opacity-95 disabled:opacity-50 text-obsidian font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 shadow-xl transition transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                {form.isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>{t.formSending}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{t.formSubmit}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {form.showToast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-xl shadow-2xl border glass-premium animate-fade-in-up">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg ${form.submitStatus === 'success' ? 'bg-gold/20 text-gold-light' : 'bg-red-950/40 text-red-400'}`}>
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-white text-lg">
                {form.submitStatus === 'success' ? t.toastSuccessTitle : t.toastErrorTitle}
              </h4>
              <p className="text-sm mt-1 text-gold-light/80">{form.submitMessage}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}