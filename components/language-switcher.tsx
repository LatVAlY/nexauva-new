"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { localeNames, locales, switchLocaleHref } from "@/lib/i18n/config"
import { useLocale } from "@/components/locale-provider"
import { cn } from "@/lib/utils"

const shortNames = { en: "EN", de: "DE", fr: "FR", ar: "ع" }

export function LanguageSwitcher({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname()
  const { locale, t } = useLocale()

  return (
    <div role="group" aria-label={t.common.language} className={cn("flex items-center gap-1", className)}>
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocaleHref(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-label={localeNames[l]}
          aria-current={l === locale ? "true" : undefined}
          onClick={onNavigate}
          className={cn(
            "min-w-8 rounded-md px-2 py-1.5 text-center text-xs transition-colors hover:text-foreground",
            l === locale ? "bg-white/10 text-foreground" : "text-muted-foreground",
          )}
        >
          {shortNames[l]}
        </Link>
      ))}
    </div>
  )
}
