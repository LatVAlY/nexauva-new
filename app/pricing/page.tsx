import type { Metadata } from "next"
import { OffersSection } from "@/components/sections/offers-section"

export const metadata: Metadata = { title: "Pricing – Nexauva" }

// Same offers as the home page, so prices can't drift apart
export default function PricingPage() {
  return (
    <main className="min-h-screen pt-16">
      <OffersSection />
    </main>
  )
}
