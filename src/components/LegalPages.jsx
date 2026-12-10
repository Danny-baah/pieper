import React, { useEffect, useState, useCallback } from 'react';
import { X } from 'lucide-react';

/**
 * LegalPages — rendert Impressum + Datenschutz als Full-Screen-Overlay.
 * Wird gesteuert über den URL-Hash: #impressum oder #datenschutz.
 * Schließen über X, ESC, oder Click außerhalb.
 */
export default function LegalPages() {
  const [openKey, setOpenKey] = useState(null);

  const readHash = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const h = (window.location.hash || '').replace(/^#/, '');
    if (h === 'impressum' || h === 'datenschutz') return h;
    return null;
  }, []);

  useEffect(() => {
    setOpenKey(readHash());
    const onHash = () => setOpenKey(readHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [readHash]);

  useEffect(() => {
    if (!openKey) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey]);

  const close = () => {
    if (typeof window === 'undefined') return;
    // hash cleanly entfernen ohne Neuladen
    const url = window.location.pathname + window.location.search;
    window.history.replaceState(null, '', url);
    setOpenKey(null);
  };

  if (!openKey) return null;

  return (
    <div
      className="legal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={openKey === 'impressum' ? 'Impressum' : 'Datenschutzerklärung'}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="legal-sheet">
        <button
          type="button"
          className="legal-close"
          onClick={close}
          aria-label="Schließen"
        >
          <X size={20} strokeWidth={2} />
        </button>
        <div className="legal-content">
          {openKey === 'impressum' ? <ImpressumContent /> : <DatenschutzContent />}
        </div>
      </div>
    </div>
  );
}

// ---------- Platzhalter-Daten ----------

// Bekannte Daten
const KNOWN = {
  firmaKurz: 'Pieper Internationale Transporte',
  firmaVoll: 'Pieper Internationale Transporte GmbH & Co. KG',
  strasse: 'Mühlentannen 11-13',
  plzOrt: '49762 Lathen',
  telefon: '0 59 33 / 93 90 0',
  fax: '0 59 33 / 93 90 40',
  mail: 'info@pieper-spedition.com',
  web: 'www.pieper-spedition.com',
  ustid: 'DE 197 715 428',
  steuerNr: '53/201/36109',
  geschaeftsfuehrer: 'Michael Fiegert',
  // Verantwortlich nach § 18 MStV = Geschäftsführer unter Firmenanschrift
  verantwortlichMStV: 'Michael Fiegert, Mühlentannen 11-13, 49762 Lathen',
};

// Alle zur Veröffentlichung nötigen Impressum-Werte sind inzwischen bekannt;
// nur noch Amtsgericht + HRA-Nummer bleiben als strukturierte Konstanten getrennt,
// weil sie sonst keine semantische Heimat in KNOWN hätten.
const REGISTRY = {
  amtsgericht: 'Osnabrück',
  handelsregister: 'HRA 120995',
};

// ---------- Impressum ----------

function ImpressumContent() {
  return (
    <>
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        <strong>{KNOWN.firmaVoll}</strong><br />
        {KNOWN.strasse}<br />
        {KNOWN.plzOrt}<br />
        Deutschland
      </p>

      <h2>Vertreten durch</h2>
      <p>Geschäftsführer: {KNOWN.geschaeftsfuehrer}</p>

      <h2>Kontakt</h2>
      <p>
        Telefon: {KNOWN.telefon}<br />
        Telefax: {KNOWN.fax}<br />
        E-Mail: <a href={`mailto:${KNOWN.mail}`}>{KNOWN.mail}</a><br />
        Webseite: <a href={`https://${KNOWN.web}`} target="_blank" rel="noopener noreferrer">{KNOWN.web}</a>
      </p>

      <h2>Registereintrag</h2>
      <p>
        Eintragung im Handelsregister.<br />
        Registergericht: {REGISTRY.amtsgericht}<br />
        Registernummer: {REGISTRY.handelsregister}
      </p>

      <h2>Umsatzsteuer-ID</h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />
        {KNOWN.ustid}
      </p>

      <h2>Steuernummer</h2>
      <p>{KNOWN.steuerNr}</p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>{KNOWN.verantwortlichMStV}</p>

      <h2>Disclaimer</h2>
      <p>
        Das Setzen eines Links von Webseiten Dritter zur Website der {KNOWN.firmaKurz} ist
        erlaubt, solange kenntlich gemacht wird, dass es sich um Inhalte der Website der
        {' '}{KNOWN.firmaKurz} handelt und diese Inhalte nicht in Verbindung mit Inhalten
        Dritter gebracht werden, die den Interessen der {KNOWN.firmaKurz} widersprechen.
        Dies gilt insbesondere für Webseiten mit ungesetzlichen Inhalten. Jede anderweitige
        Verwertung, die nicht ausdrücklich vom Urheberrechtsgesetz zugelassen ist, bedarf
        der vorherigen schriftlichen Erlaubnis der {KNOWN.firmaKurz}.
      </p>

      <h2>Haftungsausschluss</h2>
      <p>
        Die {KNOWN.firmaKurz} übernimmt keinerlei Gewähr für die Aktualität, Korrektheit,
        Vollständigkeit oder Qualität der bereitgestellten Informationen. Haftungsansprüche
        gegen die {KNOWN.firmaKurz}, die sich auf Schäden materieller oder ideeller Art
        beziehen, welche durch die Nutzung oder Nichtnutzung der dargebotenen Informationen
        bzw. durch die Nutzung fehlerhafter und unvollständiger Informationen verursacht
        wurden, sind grundsätzlich ausgeschlossen, sofern seitens der {KNOWN.firmaKurz} kein
        nachweislich vorsätzliches oder grob fahrlässiges Handeln vorliegt.
      </p>
      <p>
        Die Nennung von Produkten und Marken anderer Hersteller oder Anbieter dient
        ausschließlich der Information und stellt keine Empfehlung dar. Demzufolge verletzt
        die Nennung keine Warenzeichen- oder Markenrechte. Alle Angebote sind freibleibend
        und unverbindlich. Die {KNOWN.firmaKurz} behält es sich ausdrücklich vor, Teile der
        Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu
        ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.
      </p>
      <p>
        Sofern auf Verweisziele („Links") direkt oder indirekt verwiesen wird, die außerhalb
        des Verantwortungsbereiches der {KNOWN.firmaKurz} liegen, haftet diese nur dann,
        wenn sie von den Inhalten Kenntnis hat und es ihr technisch möglich und zumutbar
        wäre, die Nutzung im Falle rechtswidriger Inhalte zu verhindern.
      </p>
      <p>
        Die {KNOWN.firmaKurz} ist bestrebt, in allen Publikationen die Urheberrechte der
        verwendeten Grafiken, Tondokumente, Videosequenzen und Texte zu beachten, von ihr
        selbst erstellte Grafiken, Tondokumente, Videosequenzen und Texte zu nutzen oder auf
        lizenzfreie Grafiken, Tondokumente, Videosequenzen und Texte zurückzugreifen. Das
        Copyright für veröffentlichte, von der {KNOWN.firmaKurz} selbst erstellte Objekte
        bleibt allein bei der {KNOWN.firmaKurz}. Eine Vervielfältigung oder Verwendung
        solcher Grafiken, Tondokumente, Videosequenzen und Texte in anderen elektronischen
        oder gedruckten Publikationen ist ohne ausdrückliche Zustimmung der {KNOWN.firmaKurz}
        nicht gestattet.
      </p>
      <p>
        Dieser Haftungsausschluss ist als Teil des Internetangebotes zu betrachten. Sofern
        Teile oder einzelne Formulierungen dieses Textes der geltenden Rechtslage nicht,
        nicht mehr oder nicht vollständig entsprechen sollten, bleiben die übrigen Teile des
        Dokumentes in ihrem Inhalt und ihrer Gültigkeit davon unberührt.
      </p>
    </>
  );
}

// ---------- Datenschutz ----------

function DatenschutzContent() {
  return (
    <>
      <h1>Datenschutzerklärung</h1>

      <h2>1. Datenschutz auf einen Blick</h2>

      <h3>Allgemeine Hinweise</h3>
      <p>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
        personenbezogenen Daten passiert, wenn Sie diese Website besuchen.
        Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert
        werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie
        unserer unter diesem Text aufgeführten Datenschutzerklärung.
      </p>

      <h3>Datenerfassung auf dieser Website</h3>
      <p>
        <strong>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
        Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen
        Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
      </p>
      <p>
        <strong>Wie erfassen wir Ihre Daten?</strong><br />
        Diese Website verwendet <strong>kein Kontaktformular</strong>. Die Kontaktaufnahme
        erfolgt ausschließlich per E-Mail oder Telefon über die im Impressum angegebenen
        Kontaktdaten. Daten, die Sie uns über diese Kanäle übermitteln, werden ausschließlich
        zur Bearbeitung Ihrer Anfrage verwendet.
      </p>
      <p>
        Weitere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der
        Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z. B.
        Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). Die Erfassung dieser
        Daten erfolgt automatisch, sobald Sie diese Website betreten.
      </p>
      <p>
        <strong>Wofür nutzen wir Ihre Daten?</strong><br />
        Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu
        gewährleisten.
      </p>
      <p>
        <strong>Welche Rechte haben Sie bezüglich Ihrer Daten?</strong><br />
        Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und
        Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem
        ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen. Hierzu sowie zu
        weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit unter der im
        Impressum angegebenen Adresse an uns wenden. Des Weiteren steht Ihnen ein
        Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
      </p>
      <p>
        Außerdem haben Sie das Recht, unter bestimmten Umständen die Einschränkung der
        Verarbeitung Ihrer personenbezogenen Daten zu verlangen. Details hierzu entnehmen
        Sie der Datenschutzerklärung unter „Recht auf Einschränkung der Verarbeitung".
      </p>

      <h2>2. Hosting</h2>

      <h3>Externes Hosting bei IONOS</h3>
      <p>
        Diese Website wird extern bei der IONOS SE gehostet. Anbieter ist die IONOS SE,
        Elgendorfer Str. 57, 56410 Montabaur, Deutschland (nachfolgend „IONOS").
      </p>
      <p>
        Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den
        Servern von IONOS gespeichert. Hierbei kann es sich v. a. um IP-Adressen,
        Meta- und Kommunikationsdaten, Webseitenzugriffe und sonstige Daten handeln, die
        über eine Website generiert werden.
      </p>
      <p>
        Der Einsatz von IONOS erfolgt zum Zwecke der Vertragserfüllung gegenüber unseren
        potenziellen und bestehenden Kunden (Art. 6 Abs. 1 lit. b DSGVO) und im Interesse
        einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots
        durch einen professionellen Anbieter (Art. 6 Abs. 1 lit. f DSGVO). IONOS verarbeitet
        Ihre Daten nur insoweit, wie dies zur Erfüllung der Leistungspflichten erforderlich
        ist und folgt unseren Weisungen in Bezug auf diese Daten.
      </p>
      <p>
        <strong>Abschluss eines Vertrages über Auftragsverarbeitung</strong><br />
        Um die datenschutzkonforme Verarbeitung zu gewährleisten, haben wir mit IONOS einen
        Vertrag über Auftragsverarbeitung (AV-Vertrag) nach Art. 28 DSGVO geschlossen.
      </p>
      <p>
        Weitere Informationen zum Datenschutz bei IONOS finden Sie unter{' '}
        <a href="https://www.ionos.de/terms-gtc/terms-privacy" target="_blank" rel="noopener noreferrer">
          https://www.ionos.de/terms-gtc/terms-privacy
        </a>.
      </p>

      <h2>3. Allgemeine Hinweise und Pflichtinformationen</h2>

      <h3>Datenschutz</h3>
      <p>
        Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst.
        Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der
        gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
      </p>
      <p>
        Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben.
        Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden
        können. Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und
        wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
      </p>
      <p>
        Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der
        Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz
        der Daten vor dem Zugriff durch Dritte ist nicht möglich.
      </p>

      <h3>Hinweis zur verantwortlichen Stelle</h3>
      <p>
        Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
      </p>
      <p>
        {KNOWN.firmaVoll}<br />
        {KNOWN.strasse}<br />
        {KNOWN.plzOrt}
      </p>
      <p>
        Vertreten durch den Geschäftsführer {KNOWN.geschaeftsfuehrer}<br />
        Telefon: {KNOWN.telefon}<br />
        E-Mail: <a href={`mailto:${KNOWN.mail}`}>{KNOWN.mail}</a>
      </p>
      <p>
        Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder
        gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von
        personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
      </p>

      <h3>Widerruf Ihrer Einwilligung zur Datenverarbeitung</h3>
      <p>
        Viele Datenverarbeitungsvorgänge sind nur mit Ihrer ausdrücklichen Einwilligung
        möglich. Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Dazu
        reicht eine formlose Mitteilung per E-Mail an uns. Die Rechtmäßigkeit der bis zum
        Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>

      <h3>Widerspruchsrecht gegen die Datenerhebung in besonderen Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)</h3>
      <p>
        Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1 lit. e oder f DSGVO
        erfolgt, haben Sie jederzeit das Recht, aus Gründen, die sich aus Ihrer besonderen
        Situation ergeben, gegen die Verarbeitung Ihrer personenbezogenen Daten Widerspruch
        einzulegen. Die jeweilige Rechtsgrundlage, auf der eine Verarbeitung beruht,
        entnehmen Sie dieser Datenschutzerklärung. Wenn Sie Widerspruch einlegen, werden
        wir Ihre betroffenen personenbezogenen Daten nicht mehr verarbeiten, es sei denn,
        wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihre
        Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der
        Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen (Widerspruch nach
        Art. 21 Abs. 1 DSGVO).
      </p>
      <p>
        Werden Ihre personenbezogenen Daten verarbeitet, um Direktwerbung zu betreiben, so
        haben Sie das Recht, jederzeit Widerspruch gegen die Verarbeitung Sie betreffender
        personenbezogener Daten zum Zwecke derartiger Werbung einzulegen (Widerspruch nach
        Art. 21 Abs. 2 DSGVO).
      </p>

      <h3>Beschwerderecht bei der zuständigen Aufsichtsbehörde</h3>
      <p>
        Im Falle von Verstößen gegen die DSGVO steht den Betroffenen ein Beschwerderecht
        bei einer Aufsichtsbehörde, insbesondere in dem Mitgliedstaat ihres gewöhnlichen
        Aufenthalts, ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes zu. Das
        Beschwerderecht besteht unbeschadet anderweitiger verwaltungsrechtlicher oder
        gerichtlicher Rechtsbehelfe.
      </p>

      <h3>Recht auf Datenübertragbarkeit</h3>
      <p>
        Sie haben das Recht, Daten, die wir auf Grundlage Ihrer Einwilligung oder in
        Erfüllung eines Vertrags automatisiert verarbeiten, an sich oder an einen Dritten
        in einem gängigen, maschinenlesbaren Format aushändigen zu lassen.
      </p>

      <h3>SSL- bzw. TLS-Verschlüsselung</h3>
      <p>
        Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher
        Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen
        Sie daran, dass die Adresszeile des Browsers von „http://" auf „https://" wechselt
        und an dem Schloss-Symbol in Ihrer Browserzeile.
      </p>

      <h3>Auskunft, Löschung und Berichtigung</h3>
      <p>
        Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf
        unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren
        Herkunft und Empfänger und den Zweck der Datenverarbeitung und ggf. ein Recht auf
        Berichtigung oder Löschung dieser Daten.
      </p>

      <h3>Widerspruch gegen Werbe-E-Mails</h3>
      <p>
        Der Nutzung von im Rahmen der Impressumspflicht veröffentlichten Kontaktdaten zur
        Übersendung von nicht ausdrücklich angeforderter Werbung und Informationsmaterialien
        wird hiermit widersprochen. Die Betreiber der Seiten behalten sich ausdrücklich
        rechtliche Schritte im Falle der unverlangten Zusendung von Werbeinformationen,
        etwa durch Spam-E-Mails, vor.
      </p>

      <h2>4. Datenerfassung auf dieser Website</h2>

      <h3>Server-Log-Dateien</h3>
      <p>
        Der Provider der Seiten (IONOS) erhebt und speichert automatisch Informationen in
        sogenannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt.
        Dies sind:
      </p>
      <ul>
        <li>Browsertyp und Browserversion</li>
        <li>verwendetes Betriebssystem</li>
        <li>Referrer URL</li>
        <li>Hostname des zugreifenden Rechners</li>
        <li>Uhrzeit der Serveranfrage</li>
        <li>IP-Adresse</li>
      </ul>
      <p>
        Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen.
        Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
        Der Websitebetreiber hat ein berechtigtes Interesse an der technisch fehlerfreien
        Darstellung und der Optimierung seiner Website – hierzu müssen die Server-Log-Files
        erfasst werden.
      </p>

      <h3>Anfrage per E-Mail oder Telefon</h3>
      <p>
        Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller
        daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der
        Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben
        wir nicht ohne Ihre Einwilligung weiter.
      </p>
      <p>
        Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO,
        sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur
        Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen
        beruht die Verarbeitung auf unseren berechtigten Interessen an der effektiven
        Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder auf
        Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), sofern diese abgefragt wurde.
      </p>
      <p>
        Die von Ihnen an uns per Kontaktanfragen übersandten Daten verbleiben bei uns, bis
        Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen oder
        der Zweck für die Datenspeicherung entfällt (z. B. nach abgeschlossener Bearbeitung
        Ihres Anliegens). Zwingende gesetzliche Bestimmungen – insbesondere gesetzliche
        Aufbewahrungsfristen – bleiben unberührt.
      </p>

      <h2>5. Plugins und Tools</h2>

      <h3>Cookies und lokale Speichermechanismen</h3>
      <p>
        Diese Website verwendet keine Tracking-, Marketing- oder Analyse-Cookies. Wir
        setzen ausschließlich einen technisch notwendigen Eintrag im lokalen Speicher
        Ihres Browsers (localStorage, Schlüssel <code>pieper_cookie_consent_v1</code>),
        um uns Ihre Auswahl im Cookie-Hinweis-Banner zu merken. Dieser Eintrag wird
        ausschließlich lokal in Ihrem Browser gespeichert und nicht an uns oder Dritte
        übertragen. Sie können Ihre Auswahl jederzeit über den Link
        „Cookie-Einstellungen" (Pill unten rechts auf der Seite) anpassen.
      </p>

      <h3>Google Maps (Click-to-Load)</h3>
      <p>
        Diese Seite nutzt den Kartendienst Google Maps. Anbieter ist die Google Ireland
        Limited („Google"), Gordon House, Barrow Street, Dublin 4, Irland.
      </p>
      <p>
        Die Karte im Kontaktbereich wird erst nach Ihrer aktiven Einwilligung geladen
        (Click-to-Load). Erst ab diesem Zeitpunkt werden Daten (insbesondere Ihre
        IP-Adresse sowie technische Verbindungsdaten) an Google übertragen und können
        auf Server in Drittländern (u. a. USA) übermittelt werden. Ohne Ihre
        Einwilligung findet keine Datenübertragung an Google statt.
      </p>
      <p>
        Rechtsgrundlage für die Datenverarbeitung ist Ihre Einwilligung nach Art. 6
        Abs. 1 lit. a DSGVO sowie Art. 49 Abs. 1 lit. a DSGVO für die Übermittlung in
        Drittländer. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
        widerrufen, indem Sie die Seite neu laden und die Zustimmung nicht erteilen bzw.
        über die Pill „Cookie-Einstellungen" unten rechts zurücksetzen.
      </p>
      <p>
        Mehr Informationen zum Umgang mit Nutzerdaten finden Sie in der Datenschutzerklärung
        von Google:{' '}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">
          https://policies.google.com/privacy?hl=de
        </a>.
      </p>

      <p style={{ marginTop: '2em', fontSize: '0.85em', opacity: 0.7 }}>
        Stand: {new Date().getFullYear()}
      </p>
    </>
  );
}
