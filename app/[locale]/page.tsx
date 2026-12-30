import type { Metadata } from "next"
import { HomePage } from "@/components/home-page"
import { pageMetadata, type Locale } from "@/lib/i18n/config"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "home")
}

export default function Page() {
  return <HomePage />
}
