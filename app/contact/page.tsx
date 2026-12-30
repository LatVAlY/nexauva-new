import { ContactPage } from "@/components/contact-page"
import { pageMetadata } from "@/lib/i18n/config"

export const metadata = pageMetadata("en", "contact")

export default function Page() {
  return <ContactPage />
}
