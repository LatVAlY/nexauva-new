import type { Metadata } from "next"
import { ContactPage } from "@/components/contact-page"
import { pageMetadata, type Locale } from "@/lib/i18n/config"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return pageMetadata((await params).locale as Locale, "contact")
}

export default function Page() {
  return <ContactPage />
}
