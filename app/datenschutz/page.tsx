import type { Metadata } from "next"
import { LegalPage, MailLink, type LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Nexauva",
  alternates: { canonical: "/datenschutz", languages: { de: "/datenschutz", en: "/privacy" } },
}

// Keep in sync with app/privacy/page.tsx
const sections: LegalSection[] = [
  {
    title: "1. Verantwortlicher",
    body: [
      <>
        Abdelfettah Latrache, Nexauva (Einzelunternehmen), Alte Spinnerei 15, 77652 Offenburg, Deutschland. E-Mail:{" "}
        <MailLink />
      </>,
    ],
  },
  {
    title: "2. Aufruf der Website und Hosting",
    body: [
      "Diese Website wird bei Vercel Inc., USA, gehostet. Beim Aufruf verarbeitet Vercel technisch notwendige Verbindungsdaten: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, zuvor besuchte Seite, Browser und Betriebssystem.",
      "Wir brauchen diese Daten, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist der sichere und zuverlässige Betrieb der Website.",
      "Schriften und Bilder werden über unsere eigene Domain ausgeliefert. Ihr Browser stellt dafür keine Verbindung zu weiteren Anbietern her.",
    ],
  },
  {
    title: "3. Reichweiten- und Leistungsmessung",
    body: [
      "Wir nutzen Vercel Web Analytics und Vercel Speed Insights. Erfasst werden zum Beispiel die aufgerufene Seite, die verweisende Seite, Land, Gerätetyp, Browser, Betriebssystem und Ladezeiten.",
      "Web Analytics setzt keine Cookies. Besucher werden über einen Hashwert unterschieden, der aus der Anfrage gebildet und nach Angaben von Vercel nach 24 Stunden verworfen wird. Wir sehen nur zusammengefasste Statistiken und können Sie damit nicht identifizieren.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist, die Website zu verbessern. Sie können der Verarbeitung widersprechen (siehe Abschnitt 10).",
    ],
  },
  {
    title: "4. Kontaktformular und E-Mail",
    body: [
      "Wenn Sie uns schreiben, verarbeiten wir Ihren Namen, Ihre E-Mail-Adresse, den Betreff und Ihre Nachricht, um Ihre Anfrage zu beantworten. Ohne Name, E-Mail-Adresse und Nachricht können wir das Formular nicht bearbeiten. Eine Pflicht zur Angabe besteht nicht.",
      "Das Formular wird über den Dienst EmailJS der EmailJS Pte. Ltd. versendet. Ihr Browser überträgt die Angaben beim Absenden direkt an EmailJS. Dabei wird auch Ihre IP-Adresse übermittelt. EmailJS setzt Dienstleister in den USA ein, unter anderem Amazon Web Services. Wenn Sie das nicht möchten, schreiben Sie uns bitte direkt per E-Mail.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um einen Vertrag oder dessen Anbahnung geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist die Beantwortung Ihrer Anfrage.",
    ],
  },
  {
    title: "5. Terminbuchung über Calendly",
    body: [
      "Für Terminbuchungen verlinken wir auf Calendly (Calendly LLC, USA). Erst wenn Sie den Link anklicken, werden Daten an Calendly übertragen. Bei einer Buchung erhalten wir die Angaben, die Sie dort machen, etwa Name, E-Mail-Adresse und Termin.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei allgemeinen Gesprächen Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist eine einfache Terminvereinbarung. Sie können Termine auch per E-Mail vereinbaren.",
    ],
  },
  {
    title: "6. Zahlung über Stripe",
    body: [
      "Einige Leistungen und digitale Produkte können Sie über Stripe bezahlen (Stripe Payments Europe, Ltd., Irland). Erst wenn Sie den Zahlungslink anklicken, werden Daten an Stripe übertragen. Ihre Zahlungsdaten geben Sie direkt bei Stripe ein. Wir erhalten keine vollständigen Kartendaten, sondern nur die Angaben zur Bestellung, etwa Name, E-Mail-Adresse, Rechnungsadresse und Zahlungsstatus.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertrag) und Art. 6 Abs. 1 lit. c DSGVO (gesetzliche Aufbewahrungspflichten). Stripe verarbeitet Daten teilweise in eigener Verantwortung, zum Beispiel zur Betrugsprävention.",
    ],
  },
  {
    title: "7. Links und lokale Speicherung",
    body: [
      "Unsere Links zu LinkedIn und X sind einfache Verweise. Daten werden erst übertragen, wenn Sie sie anklicken. Danach gelten die Datenschutzhinweise des jeweiligen Anbieters.",
      "Wir setzen keine Cookies zu Werbe- oder Analysezwecken. Nur auf der Seite „Indie App AI Kit“ speichert Ihr Browser Ihre Wahl zwischen hellem und dunklem Design, wenn Sie diese ändern (§ 25 Abs. 2 Nr. 2 TDDDG). Diese Einstellung wird nicht an uns übertragen.",
    ],
  },
  {
    title: "8. Übermittlung in Länder außerhalb der EU",
    body: [
      "Vercel und Calendly verarbeiten Daten auch in den USA. Beide geben an, nach dem EU-US Data Privacy Framework zertifiziert zu sein, für das ein Angemessenheitsbeschluss der EU-Kommission besteht (Art. 45 DSGVO).",
      "Bei EmailJS können Daten außerhalb der EU verarbeitet werden, insbesondere in den USA. Grundlage ist die Vereinbarung zur Auftragsverarbeitung mit EmailJS. Informationen zu den Garantien erhalten Sie auf Anfrage bei uns.",
    ],
  },
  {
    title: "9. Speicherdauer",
    body: [
      "Anfragen löschen wir, sobald sie abschließend geklärt sind und keine gesetzlichen Pflichten oder berechtigten Interessen entgegenstehen. Geschäftsbriefe bewahren wir 6 Jahre, Rechnungen und andere Buchungsbelege 8 Jahre und Bücher sowie Jahresabschlüsse 10 Jahre auf (§ 147 AO, § 257 HGB).",
    ],
  },
  {
    title: "10. Ihre Rechte",
    body: [
      "Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Eine erteilte Einwilligung können Sie jederzeit für die Zukunft widerrufen.",
      <strong key="o" className="font-medium text-foreground">
        Widerspruchsrecht: Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, können Sie aus
        Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21 DSGVO).
      </strong>,
      <>
        Eine E-Mail an <MailLink /> genügt.
      </>,
      "Sie können sich außerdem bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO). Für uns zuständig ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Postfach 10 29 32, 70025 Stuttgart, poststelle@lfdi.bwl.de.",
    ],
  },
  {
    title: "11. Automatisierte Entscheidungen",
    body: ["Wir treffen keine automatisierten Entscheidungen und erstellen keine Profile im Sinne von Art. 22 DSGVO."],
  },
]

export default function DatenschutzPage() {
  return (
    <LegalPage
      lang="de"
      title="Datenschutz&shy;erklärung"
      updated="Stand: Dezember 2026"
      sections={sections}
      other={{ href: "/privacy", lang: "en", label: "English version" }}
    />
  )
}
