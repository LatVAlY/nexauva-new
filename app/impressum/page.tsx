import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Impressum – Nexauva",
  alternates: { canonical: "/impressum", languages: { de: "/impressum", en: "/en/imprint" } },
}

export default function ImpressumPage() {
  return (
    <main lang="de" dir="ltr" className="min-h-screen pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 max-w-3xl text-muted-foreground leading-relaxed">
        <h1 className="text-4xl sm:text-5xl font-light text-foreground mb-12">Impressum</h1>

        <h2 className="text-2xl font-medium text-foreground mb-4">Angaben gemäß § 5 DDG</h2>
        <address className="not-italic">
          Abdelfettah Latrache
          <br />
          Nexauva (Einzelunternehmen)
          <br />
          Alte Spinnerei 15
          <br />
          77652 Offenburg
          <br />
          Deutschland
        </address>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">Kontakt</h2>
        <p>
          E-Mail:{" "}
          <a href="mailto:hello@nexauva.com" className="underline underline-offset-4">
            hello@nexauva.com
          </a>
          <br />
          Kontaktformular:{" "}
          <a href="https://www.nexauva.com/contact" className="underline underline-offset-4 break-words">
            https://www.nexauva.com/contact
          </a>
        </p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">Umsatzsteuer-ID</h2>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE368559734</p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">
          Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
        </h2>
        <p>Abdelfettah Latrache, Anschrift wie oben</p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>

        <p className="mt-12">
          <Link href="/en/imprint" lang="en" className="underline underline-offset-4">
            English version
          </Link>
        </p>
      </div>
    </main>
  )
}
