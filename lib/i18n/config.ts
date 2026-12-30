import type { Metadata } from "next"
import { en } from "./messages/en"
import { de } from "./messages/de"
import { fr } from "./messages/fr"
import { ar } from "./messages/ar"

export type Messages = typeof en
export type Locale = "en" | "de" | "fr" | "ar"

export const locales: Locale[] = ["en", "de", "fr", "ar"]
/** English is served without a prefix; the others live under /de, /fr and /ar. */
export const prefixedLocales = locales.filter((l) => l !== "en")

export const messages: Record<Locale, Messages> = { en, de, fr, ar }
export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  ar: "العربية",
}

/** Pages that exist in every language. Everything else is English only. */
const translatedPaths = ["/", "/about", "/contact"]

function splitPath(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/")
  const locale = prefixedLocales.find((l) => l === first)
  return locale ? { locale, path: `/${rest.join("/")}` } : { locale: "en", path: pathname }
}

export function localeFromPath(pathname: string): Locale {
  return splitPath(pathname).locale
}

/** Prefix a translated path ("/", "/contact#form") with the locale. */
export function localizedHref(locale: Locale, path: string): string {
  if (locale === "en") return path
  return `/${locale}${path.replace(/^\/(?=#|$)/, "")}`
}

/** Same page in another language, or that language's home page if it isn't translated. */
export function switchLocaleHref(pathname: string, target: Locale): string {
  const { path } = splitPath(pathname)
  if (target === "en" || translatedPaths.includes(path)) return localizedHref(target, path)
  return localizedHref(target, "/")
}

export function pageMetadata(locale: Locale, page: "home" | "about" | "contact"): Metadata {
  const { title, description } = messages[locale].meta[page]
  const path = page === "home" ? "/" : `/${page}`
  const url = localizedHref(locale, path)
  const images = ["/meta-link-share.png"]
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, localizedHref(l, path)])),
        "x-default": path,
      },
    },
    openGraph: { title, description, type: "website", url, locale, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
