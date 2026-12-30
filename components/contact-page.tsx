"use client";

import { ContactForm } from "@/components/contact-form";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Calendar, ArrowRight } from "lucide-react";
import { GlowButton } from "@/components/ui/glow-button";
import { motion } from "framer-motion";
import { useLocale } from "@/components/locale-provider";

export function ContactPage() {
  const { t } = useLocale();
  return (
    <main className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">
              {t.contact.badge}
            </span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-light mb-6 text-balance">
            {t.contact.title}{" "}
            <span className="font-serif italic text-muted-foreground">
              {t.contact.accent}
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <Mail className="w-6 h-6 text-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">{t.contact.emailTitle}</h3>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              {t.contact.emailText}
            </p>
            <a
              href="mailto:hello@nexauva.com"
              className="text-foreground hover:text-muted-foreground transition-colors"
            >
              hello@nexauva.com
            </a>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border hover:bg-card/80 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
              <Calendar className="w-6 h-6 text-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">{t.contact.salesTitle}</h3>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
              {t.contact.salesText}
            </p>
            <GlowButton
              href="https://calendly.com/hello-nexauva/30min"
              ariaLabel={t.common.bookCallAria}
              className="bg-white/5 rounded-lg"
            >
              <span>{t.common.bookCall}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </GlowButton>
          </Card>
        </div>

        {/* Contact Form */}
        <motion.div
          id="form"
          className="max-w-3xl mx-auto mb-32"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light mb-4">
              {t.contact.formTitle}
            </h2>
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </main>
  );
}
