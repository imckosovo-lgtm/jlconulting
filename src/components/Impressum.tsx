import { COMPANY } from '../config/contact';

export function Impressum() {
  return (
    <div className="space-y-4">
      <p>Angaben gemäß § 5 TMG:</p>
      <div>
        <strong className="text-slate text-sm block">{COMPANY.founder}</strong>
        <p>Einzelunternehmer / Deal Maker</p>
        <p className="mt-1">
          {COMPANY.address.street}
          <br />
          {COMPANY.address.postalCode} {COMPANY.address.locality}
          <br />
          Deutschland
        </p>
      </div>
      <div>
        <strong className="text-slate block">Kontakt:</strong>
        <p>Telefon: {COMPANY.phoneDisplay}</p>
        <p>E-Mail: {COMPANY.email}</p>
      </div>
      <div>
        <strong className="text-slate block">Berufsbezeichnung &amp; Regulierung:</strong>
        <p className="mt-1">
          Unternehmensberater (Freie Tätigkeit gemäß deutschem Gewerberecht). Vermittlertätigkeiten erfolgen ausschließlich im freigestellten
          B2B-Umfeld oder in enger Absprache mit lizenzierten Partneranwälten und geprüften Finanzinstituten.
        </p>
      </div>
      <div>
        <strong className="text-slate block">Umsatzsteuer-ID:</strong>
        <p className="mt-1">
          Gewerbeanmeldung und Erfassung beim Finanzamt {COMPANY.address.locality}. USt-ID wird nach Abschluss der Zuteilung eingetragen.
        </p>
      </div>
      <div>
        <strong className="text-slate block">Haftung für Inhalte:</strong>
        <p className="mt-1">
          Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
          Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
          überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder
          Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
        </p>
      </div>
      <div>
        <strong className="text-slate block">Verbraucherstreitbeilegung:</strong>
        <p className="mt-1">
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
          <a
            href="https://ec.europa.eu/consumers/odr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-dark hover:underline"
          >
            https://ec.europa.eu/consumers/odr
          </a>
          .<br />
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </div>
    </div>
  );
}