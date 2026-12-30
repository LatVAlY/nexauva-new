"use client"

import { useLocale } from "@/components/locale-provider"

export function AboutSection() {
  const { t } = useLocale()

  return (
    <section id="about" className="pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl lg:text-6xl font-light mb-12 max-w-4xl mx-auto text-center text-balance">
          {t.about.title} <span className="font-serif italic text-muted-foreground">{t.about.accent}</span>
        </h1>
        <div className="max-w-3xl mx-auto space-y-6">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg text-muted-foreground leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
