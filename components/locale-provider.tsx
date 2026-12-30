"use client"

import { createContext, useContext, useEffect, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { localeFromPath, messages, type Locale } from "@/lib/i18n/config"

const LocaleContext = createContext<Locale>("en")

/**
 * Derives the language from the URL. `lang` and `dir` sit on a wrapper so they are
 * already correct in the static HTML; <html lang> is kept in sync on the client.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = localeFromPath(usePathname())

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <LocaleContext.Provider value={locale}>
      <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
        {children}
      </div>
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const locale = useContext(LocaleContext)
  return { locale, isRtl: locale === "ar", t: messages[locale] }
}
