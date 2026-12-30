import { AboutPage } from "@/components/about-page"
import { pageMetadata } from "@/lib/i18n/config"

export const metadata = pageMetadata("en", "about")

export default function Page() {
  return <AboutPage />
}
