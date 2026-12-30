"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useLocale } from "@/components/locale-provider"
import { LanguageSwitcher } from "@/components/language-switcher"
import { localizedHref } from "@/lib/i18n/config"

export function Navigation() {
  const { t, locale } = useLocale()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    // About and Services only exist in English; other languages use the home page sections
    { href: locale === "en" ? "/about" : `/${locale}#team`, label: t.nav.about },
    { href: locale === "en" ? "/services" : `/${locale}#offers`, label: t.nav.services },
    { href: localizedHref(locale, "/#contact"), label: t.nav.contact },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href={localizedHref(locale, "/")} className="flex items-center gap-3 group">
            <Image
              src="/logo-transparent-small.png"
              alt="nexauva logo"
              width={140}
              height={32}
              priority
              className="h-8 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
              <a href="https://calendly.com/hello-nexauva/30min" target="_blank" rel="noopener noreferrer">
                {t.nav.getStarted}
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label={t.common.menu} aria-expanded={isMobileMenuOpen} className="lg:hidden p-2 text-foreground">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <LanguageSwitcher className="-ms-2" onNavigate={() => setIsMobileMenuOpen(false)} />
            <Button variant="outline" size="sm" className="w-full gap-2 mt-4 bg-transparent" asChild>
              <a href="https://calendly.com/hello-nexauva/30min" target="_blank" rel="noopener noreferrer">
                {t.nav.getStarted}
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
