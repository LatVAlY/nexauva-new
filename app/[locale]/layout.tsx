import type { ReactNode } from "react"
import { prefixedLocales } from "@/lib/i18n/config"

// Only /de, /fr and /ar exist; any other first segment is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }))
}

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return children
}
