import type { Metadata } from "next"
import { AboutPage } from "@/components/about-page"
import { pageMetadata, type Locale } from "@/lib/i18n/config"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "about")
}

export default function Page() {
  return <AboutPage />
}
