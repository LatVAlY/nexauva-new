import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Imprint – Nexauva",
  alternates: { canonical: "/en/imprint", languages: { de: "/impressum", en: "/en/imprint" } },
}

export default function ImprintPage() {
  return (
    <main lang="en" dir="ltr" className="min-h-screen pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 max-w-3xl text-muted-foreground leading-relaxed">
        <h1 className="text-4xl sm:text-5xl font-light text-foreground mb-12">Imprint</h1>

        <h2 className="text-2xl font-medium text-foreground mb-4">Information pursuant to § 5 DDG (German Digital Services Act)</h2>
        <address className="not-italic">
          Abdelfettah Latrache
          <br />
          Nexauva (sole proprietorship)
          <br />
          Alte Spinnerei 15
          <br />
          77652 Offenburg
          <br />
          Germany
        </address>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:hello@nexauva.com" className="underline underline-offset-4">
            hello@nexauva.com
          </a>
          <br />
          Contact form:{" "}
          <a href="https://www.nexauva.com/contact" className="underline underline-offset-4 break-words">
            https://www.nexauva.com/contact
          </a>
        </p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">VAT ID</h2>
        <p>VAT identification number pursuant to § 27a UStG (German VAT Act): DE368559734</p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">
          Responsible for content pursuant to § 18 (2) MStV
        </h2>
        <p>Abdelfettah Latrache, address as above</p>

        <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">Consumer dispute resolution</h2>
        <p>
          We are neither willing nor obliged to participate in dispute resolution proceedings before a
          consumer arbitration board.
        </p>

        <p className="mt-12">
          <Link href="/impressum" lang="de" className="underline underline-offset-4">
            Deutsche Version
          </Link>
        </p>
      </div>
    </main>
  )
}
