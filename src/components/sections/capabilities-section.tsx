"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { AnchoredText } from "@/components/anchored-text";
import { EditorialReveal } from "@/components/editorial-reveal";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface CapabilitiesSectionProps {
  locale: Locale;
}

export function CapabilitiesSection({ locale }: CapabilitiesSectionProps) {
  const { enabled: contextEnabled } = useContextMode();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="scroll-mt-16 border-t border-hairline px-4 py-14 sm:px-8 sm:py-18 lg:scroll-mt-6 lg:px-12"
    >
      <EditorialReveal>
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            01 · {SITE_COPY.capabilities.eyebrow[locale]}
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            {SITE_COPY.capabilities.title[locale]}
          </h2>
        </div>

        <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-3">
          {SITE_COPY.capabilities.items.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col justify-between bg-paper p-5 sm:p-6"
            >
              <div>
                <span className="font-mono text-[11px] tracking-[0.08em] text-terracotta">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[17px] leading-snug font-semibold tracking-[-0.015em] text-ink">
                  {item.title[locale]}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                  <AnchoredText locale={locale} segments={item.summary[locale]} />
                </p>
              </div>

              <div className="mt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.stackAnchors.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-hairline bg-white/75 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Concise 1-line Field Proof in Context Mode */}
                <AnimatePresence initial={false}>
                  {contextEnabled && (
                    <motion.div
                      data-capability-proof="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3.5 rounded-r-md border border-blueprint-border border-l-2 border-l-blueprint bg-blueprint-surface px-3 py-2 text-[12px] leading-relaxed text-[#223B55]">
                        <span className="block font-mono text-[9.5px] font-medium tracking-[0.12em] text-blueprint uppercase">
                          {SITE_COPY.capabilities.proofLabel[locale]}
                        </span>
                        <span className="mt-0.5 block">
                          {item.fieldProof[locale]}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </EditorialReveal>
    </section>
  );
}
