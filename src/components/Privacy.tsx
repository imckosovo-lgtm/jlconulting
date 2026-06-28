import { COMPANY } from '../config/contact';

export function Privacy() {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold text-slate">1. Datenschutz auf einen Blick</h3>
      <p>
        Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den
        gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
      </p>
      <h3 className="text-sm font-bold text-slate">2. Datenerfassung auf dieser Website</h3>
      <div>
        <strong className="text-slate block">Wie erfassen wir Ihre Daten?</strong>
        <p className="mt-1">
          Ihre Daten werden dadurch erhoben, dass Sie uns diese mitteilen. Hierbei handelt es sich um die Daten, die Sie in das verschlüsselte
          Kontaktformular eingeben (Name, E-Mail, Telefon, Anliegen).
        </p>
        <strong className="text-slate block mt-2">Wofür nutzen wir Ihre Daten?</strong>
        <p className="mt-1">
          Die Verarbeitung erfolgt ausschließlich zur Kontaktaufnahme auf Ihren ausdrücklichen Wunsch hin sowie zur projektbezogenen
          B2B-Angebotsbesprechung. Es findet kein Tracking, Profiling oder Datenaustausch mit Werbenetzwerken statt.
        </p>
      </div>
      <h3 className="text-sm font-bold text-slate">3. TLS- bzw. SSL-Verschlüsselung</h3>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine TLS-/SSL-Verschlüsselung.
        Datentransfer zu Firebase-Servern wird kryptografisch gesichert.
      </p>
      <h3 className="text-sm font-bold text-slate">4. Server-Side Speicherung &amp; DSGVO-Rechte</h3>
      <p>
        Ihre Kontaktanfragen werden gesichert in einer cloud-basierten Firestore-Datenbank instanziiert. Sie behalten jederzeit die
        vollumfängliche Kontrolle über Ihre Daten gemäß den Bestimmungen der Datenschutz-Grundverordnung (DSGVO):
      </p>
      <ul className="list-disc pl-4 space-y-1">
        <li><strong>Recht auf Auskunft (Art. 15 DSGVO):</strong> Sie können jederzeit Auskunft darüber verlangen, ob und welche personenbezogenen Daten wir über Sie gespeichert haben.</li>
        <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht auf unverzügliche Löschung Ihrer Daten, sofern keine gesetzlichen Aufbewahrungsfristen entgegenstehen.</li>
        <li><strong>Recht auf Einschränkung (Art. 18 DSGVO) &amp; Berichtigung (Art. 16 DSGVO).</strong></li>
        <li><strong>Recht auf jederzeitigen Widerruf (Art. 7 Abs. 3 DSGVO)</strong> Ihrer erteilten Einwilligung mit Wirkung für die Zukunft. Ein formloser Widerruf per E-Mail genügt.</li>
      </ul>
      <h3 className="text-sm font-bold text-slate">5. Verantwortlicher für die Datenverarbeitung</h3>
      <p>
        {COMPANY.founder}, {COMPANY.address.street}, {COMPANY.address.postalCode} {COMPANY.address.locality}, Deutschland. E-Mail:{' '}
        {COMPANY.email}.
      </p>
    </div>
  );
}