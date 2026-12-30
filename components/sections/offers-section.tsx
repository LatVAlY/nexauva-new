"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

export function OffersSection() {
  const { t } = useLocale()
  return (
    <section id="offers" className="py-24 relative scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-light mb-6 text-balance">
            {t.offers.title} <span className="font-serif italic text-muted-foreground">{t.offers.accent}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.offers.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {t.offers.items.map((offer) => (
            <Card
              key={offer.name}
              className="p-8 bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300 flex flex-col"
            >
              <div>
                <p className="text-sm text-muted-foreground mb-2">{offer.duration}</p>
                <h3 className="text-3xl font-light mb-3">{offer.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{offer.description}</p>
              </div>
              <ul className="space-y-4 flex-1">
                {offer.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" asChild className="w-full gap-2 bg-white text-background hover:bg-white/90">
                <a href="https://calendly.com/hello-nexauva/30min" target="_blank" rel="noopener noreferrer">
                  {t.offers.cta}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-10">{t.offers.priceNote}</p>
      </div>
    </section>
  )
}
