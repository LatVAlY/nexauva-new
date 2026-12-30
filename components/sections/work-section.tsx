"use client"

import { Card } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

// Employment and enterprise experience is listed separately from our own products.
// No quotes or numbers we can't back up.
export function WorkSection() {
  const { t } = useLocale()
  const { rechnungfix, mycaisse, bonuzo, djazairi } = t.work.items
  const projects: { name: string; href?: string; tag: string; description: string }[] = [
    { name: "RechnungFix", href: "https://getrechnungfix.de", ...rechnungfix },
    { name: "MyCaisse", href: "https://mycaisse.org", ...mycaisse },
    { name: "Bonuzo", ...bonuzo },
    { name: "Djazairi Kitchen", href: "https://www.djazairikitchen.com", ...djazairi },
  ]

  return (
    <section id="work" className="py-20 relative scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-light mb-6 text-balance">
            {t.work.title} <span className="font-serif italic text-muted-foreground">{t.work.accent}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.work.subtitle}</p>
        </div>

        <h3 className="max-w-5xl mx-auto mb-6 text-xl font-medium">{t.work.experienceTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {t.work.experience.map((item) => (
            <Card key={item.name} className="p-8 bg-card/50 backdrop-blur-sm border-white/25">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{item.tag}</p>
                <h4 className="text-3xl font-light">{item.name}</h4>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>

        <h3 className="max-w-5xl mx-auto mb-6 text-xl font-medium">{t.work.productsTitle}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project) => (
            <Card key={project.name} className="p-8 bg-card/50 backdrop-blur-sm border-border">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{project.tag}</p>
                <h4 className="text-2xl font-medium">{project.name}</h4>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{project.description}</p>
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.work.visit}: ${project.name}`}
                  className="inline-flex items-center gap-1.5 self-start text-sm underline-offset-4 hover:underline"
                >
                  {t.work.visit}
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
