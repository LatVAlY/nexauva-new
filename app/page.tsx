import { HomePage } from "@/components/home-page"
import { pageMetadata } from "@/lib/i18n/config"

export const metadata = pageMetadata("en", "home")

export default function Page() {
  return <HomePage />
}
