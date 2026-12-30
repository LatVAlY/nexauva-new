"use client";

import { useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { useLocale } from "@/components/locale-provider";
import { CodeDemoCard } from "./code-demo-card";
import { RealTimeIntelligenceCard } from "./real-time-intelligence-card";
import { IntelligentAnalyticsCard } from "./intelligent-analytics-card";
import { ProcessAutomationCard } from "./process-automation-card";
import { RepetitiveTasksCard } from "./repetitive-tasks-card";

// Framer Motion variants
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 120, damping: 20 },
  },
};

const containerStagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

export function FeaturesSection() {
  const { t } = useLocale();
  useEffect(() => {
    const lines = document.querySelectorAll<HTMLElement>(".code-line");
    lines.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add("visible");
      }, 500 + index * 100);
    });

    const codeContainer =
      document.querySelector<HTMLElement>(".code-container");
    let interval: number | undefined;
    if (codeContainer) {
      let scrollPos = 0;
      interval = window.setInterval(() => {
        scrollPos += 2;
        codeContainer.scrollTop = scrollPos;
        if (scrollPos >= 80) {
          window.clearInterval(interval);
        }
      }, 200);
    }

    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, []);

  return (
    <section id="features" className="py-20 lg:py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-card border border-border rounded-full px-4 py-2 mb-8">
            <svg
              className="w-4 h-4 text-muted-foreground me-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t.features.badge}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium text-center mb-4">
            <span className="text-foreground">{t.features.title} </span>
            <span className="font-serif italic text-muted-foreground">
              {t.features.accent}
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </div>

        {/* Demo Cards Grid: row 1 (2 items), row 2 (3 items); mobile: 1 per row */}
        <div className="space-y-6 mb-2">
          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
          >
            <motion.div variants={fadeUp} className="h-full">
              <CodeDemoCard />
            </motion.div>
            <motion.div variants={fadeUp} className="h-full">
              <RealTimeIntelligenceCard />
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerStagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          >
            <motion.div variants={fadeUp} className="h-full">
              <IntelligentAnalyticsCard />
            </motion.div>
            <motion.div variants={fadeUp} className="h-full">
              <ProcessAutomationCard />
            </motion.div>
            <motion.div variants={fadeUp} className="h-full">
              <RepetitiveTasksCard />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
