"use client";

import Link from "next/link";
import Image from "next/image";
import { LinkedInIcon, XIcon } from "./icons/social";
import { useLocale } from "@/components/locale-provider";
import { localizedHref } from "@/lib/i18n/config";

export function Footer() {
  const { t, locale } = useLocale();
  const footerLinks = [
    { href: locale === "en" ? "/about" : `/${locale}#team`, label: t.nav.about },
    { href: locale === "en" ? "/services" : `/${locale}#offers`, label: t.nav.services },
    { href: localizedHref(locale, "/contact"), label: t.nav.contact },
    { href: locale === "de" ? "/impressum" : "/en/imprint", label: t.footer.imprint },
    { href: locale === "de" ? "/datenschutz" : "/privacy", label: t.footer.privacy },
  ];

  const socialLinks = [
    {
      icon: LinkedInIcon,
      href: "https://www.linkedin.com/in/abdelfettah-latrache/",
      label: "LinkedIn",
    },
    { icon: XIcon, href: "https://x.com/AbdelLatrache", label: "Twitter" },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
          <Link href={localizedHref(locale, "/")} className="flex items-center gap-3">
            <Image
              src="/logo-transparent-small.png"
              alt="nexauva logo"
              width={140}
              height={32}
              priority
              className="h-8 w-auto"
            />
          </Link>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-4 mb-12">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 pt-8 border-t border-border text-sm text-muted-foreground">
          <p>© 2026 Nexauva</p>
          <div className="flex items-center gap-2">
            <span>{t.footer.headquarters}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.operating}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
