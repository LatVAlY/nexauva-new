import Link from "next/link"
import type { ReactNode } from "react"

export type LegalSection = { title: string; body: ReactNode[] }

export function LegalPage({
  lang,
  title,
  updated,
  sections,
  other,
}: {
  lang: "de" | "en"
  title: string
  updated: string
  sections: LegalSection[]
  other: { href: string; lang: "de" | "en"; label: string }
}) {
  return (
    <main lang={lang} dir="ltr" className="min-h-screen pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 max-w-3xl text-muted-foreground leading-relaxed">
        <h1 className="text-4xl sm:text-5xl font-light text-foreground mb-4 hyphens-auto break-words">{title}</h1>
        <p className="text-sm">
          {updated} ·{" "}
          <Link href={other.href} lang={other.lang} className="underline underline-offset-4">
            {other.label}
          </Link>
        </p>
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-medium text-foreground mt-12 mb-4">{section.title}</h2>
            {section.body.map((paragraph, i) => (
              <div key={i} className="mb-4">
                {paragraph}
              </div>
            ))}
          </section>
        ))}
      </div>
    </main>
  )
}

export function MailLink() {
  return (
    <a href="mailto:hello@nexauva.com" className="underline underline-offset-4">
      hello@nexauva.com
    </a>
  )
}
