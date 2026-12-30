"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import { useLocale } from "@/components/locale-provider"

const CALENDLY = "https://calendly.com/hello-nexauva/30min"
const STRIPE_ONE_HOUR = "https://buy.stripe.com/bJeeVec1V8BA2kG1lu5Vu01"
const STRIPE_FIVE_HOURS = "https://buy.stripe.com/eVqdRa4ztdVU4sOd4c5Vu00"

// Index of the highlighted offer (AI Diagnostic)
const HIGHLIGHTED = 0

export function OffersSection() {
  const { t } = useLocale()
  return (
    <section id="offers" className="py-24 relative scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light mb-6 text-balance">
            {t.offers.title} <span className="font-serif italic text-muted-foreground">{t.offers.accent}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{t.offers.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {t.offers.items.map((offer, index) => (
            <Card
              key={offer.name}
              className={`relative p-8 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 ${
                index === HIGHLIGHTED ? "border-white/30" : "border-border"
              }`}
            >
              {index === HIGHLIGHTED && (
                <span className="absolute -top-3 inset-x-0 mx-auto w-fit bg-white text-background px-4 py-1 rounded-full text-xs font-medium">
                  {t.offers.highlight}
                </span>
              )}
              <div>
                <h3 className="text-2xl font-medium mb-2">{offer.name}</h3>
                <p className="flex flex-wrap items-baseline gap-x-2 mb-3">
                  <span className="text-3xl xl:text-4xl font-light">{offer.price}</span>
                  <span className="text-muted-foreground text-sm">/ {offer.period}</span>
                </p>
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
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer">
                  {offer.cta}
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-10 max-w-3xl mx-auto leading-relaxed">{t.offers.note}</p>
        <p className="text-center text-sm text-muted-foreground mt-4">
          {t.offers.hourly.label} ·{" "}
          <a href={STRIPE_ONE_HOUR} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {t.offers.hourly.oneHour}
          </a>{" "}
          ·{" "}
          <a href={STRIPE_FIVE_HOURS} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            {t.offers.hourly.fiveHours}
          </a>
        </p>
      </div>
    </section>
  )
}
