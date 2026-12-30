"use client"

import { Card } from "@/components/ui/card"
import { useLocale } from "@/components/locale-provider"

// Employment and enterprise experience. No quotes or numbers we can't back up.
export function WorkSection() {
  const { t } = useLocale()

  return (
    <section id="work" className="py-20 relative scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-6xl font-light mb-6 text-balance">
            {t.work.title} <span className="font-serif italic text-muted-foreground">{t.work.accent}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.work.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {t.work.experience.map((item) => (
            <Card key={item.name} className="p-8 bg-card/50 backdrop-blur-sm border-white/25">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{item.tag}</p>
                <h3 className="text-3xl font-light">{item.name}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </Card>
          ))}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-white/25 md:col-span-3 md:grid md:grid-cols-2 md:items-center md:gap-8">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{t.work.reach.tag}</p>
              <h3 className="text-3xl font-light">{t.work.reach.name}</h3>
              <p className="text-sm text-muted-foreground mt-3">{t.work.reach.industries}</p>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">{t.work.reach.description}</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
