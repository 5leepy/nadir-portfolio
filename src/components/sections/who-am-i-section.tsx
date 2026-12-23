"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { AnchoredText } from "@/components/anchored-text";
import { ContextNote } from "@/components/context-note";
import { EditorialReveal } from "@/components/editorial-reveal";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface WhoAmISectionProps {
  locale: Locale;
}

export function WhoAmISection({ locale }: WhoAmISectionProps) {
  const [activeTab, setActiveTab] = useState<string>(
    SITE_COPY.whoAmI.aiTabs[0].id
  );
  const { enabled: contextEnabled } = useContextMode();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* 01 — Who Am I & The Unconventional Path */}
      <section
        id="who-am-i"
        className="scroll-mt-16 border-t border-hairline px-4 py-16 sm:px-8 sm:py-20 lg:scroll-mt-6 lg:px-12"
      >
        <EditorialReveal>
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              01 · {SITE_COPY.whoAmI.eyebrow[locale]}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.3vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              {SITE_COPY.whoAmI.title[locale]}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-ink-muted">
              <AnchoredText
                locale={locale}
                segments={SITE_COPY.whoAmI.intro[locale]}
              />
            </p>
          </div>

          {/* 4-Step Editorial Loop */}
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2">
            {SITE_COPY.whoAmI.steps.map((step) => (
              <div key={step.num} className="bg-paper p-5">
                <span className="font-mono text-[11px] tracking-[0.1em] text-terracotta">
                  {step.num}
                </span>
                <h3 className="mt-1.5 font-sans text-[15px] font-semibold tracking-tight text-ink">
                  {step.title[locale]}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-muted">
                  <AnchoredText locale={locale} segments={step.body[locale]} />
                </p>
              </div>
            ))}
          </div>

          {/* LinkedIn Trajectory Strip (NOT a stiff CV) */}
          <div className="mt-12">
            <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              {SITE_COPY.whoAmI.trajectoryLabel[locale]}
            </p>

            <div className="divide-y divide-hairline rounded-xl border border-hairline bg-paper/75">
              {SITE_COPY.whoAmI.trajectory.map((step) => (
                <div key={step.period} className="px-4 py-3.5 sm:px-5">
                  <div className="grid gap-1 sm:grid-cols-[100px_minmax(0,1fr)] sm:items-baseline sm:gap-4">
                    <span className="font-mono text-[11.5px] text-terracotta">
                      {step.period}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[14px] font-semibold text-ink">
                        {step.role[locale]}
                      </span>
                      <span className="ml-2 font-mono text-[11.5px] text-ink-muted">
                        · {step.org}
                      </span>
                    </div>
                  </div>

                  {/* X-Ray AI Workflow Takeaway */}
                  <AnimatePresence initial={false}>
                    {contextEnabled && (
                      <motion.div
                        data-trajectory-xray="true"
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
                        <div className="mt-2.5 rounded-r-md border border-blueprint-border border-l-2 border-l-blueprint bg-blueprint-surface px-3 py-2 text-[12.5px] leading-relaxed text-[#223B55] sm:ml-[116px]">
                          <span className="mr-1.5 font-mono text-[10px] font-medium tracking-[0.12em] text-blueprint uppercase">
                            {SITE_COPY.whoAmI.trajectoryAiLabel[locale]}:
                          </span>
                          {step.aiTakeaway[locale]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Thin Certification Chips */}
            <div className="mt-6">
              <p className="mb-2.5 font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                {SITE_COPY.whoAmI.certificationsLabel[locale]}
              </p>
              <div className="flex flex-wrap gap-2">
                {SITE_COPY.whoAmI.certifications.map((cert) => (
                  <span
                    key={cert.name}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white/75 px-3 py-1 text-[12px] text-ink"
                  >
                    <span>{cert.name}</span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      · {cert.issuer}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* 02 — How I Actually Use AI (3-Tab Switcher) */}
      <section
        id="ai-craft"
        className="scroll-mt-16 border-t border-hairline px-4 py-16 sm:px-8 sm:py-20 lg:scroll-mt-6 lg:px-12"
      >
        <EditorialReveal>
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              02 · {SITE_COPY.whoAmI.aiEyebrow[locale]}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.3vw,2.5rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              {SITE_COPY.whoAmI.aiTitle[locale]}
            </h2>
          </div>

          <div className="mt-8">
            <Tabs.Root
              value={activeTab}
              onValueChange={(value) => setActiveTab(String(value))}
            >
              <Tabs.List className="flex flex-wrap gap-1 border-b border-hairline">
                {SITE_COPY.whoAmI.aiTabs.map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <Tabs.Tab
                      key={tab.id}
                      value={tab.id}
                      className={`relative px-3.5 py-2.5 text-[13px] font-medium transition-colors outline-none sm:px-4 sm:text-[13.5px] ${
                        isSelected
                          ? "text-ink"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      <span>{tab.label[locale]}</span>
                      {isSelected && (
                        <motion.span
                          layoutId="ai-tab-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute right-0 -bottom-px left-0 h-[2px] bg-terracotta"
                        />
                      )}
                    </Tabs.Tab>
                  );
                })}
              </Tabs.List>

              {SITE_COPY.whoAmI.aiTabs.map((tab) => (
                <Tabs.Panel key={tab.id} value={tab.id} className="pt-7 outline-none">
                  <div className="max-w-2xl">
                    <h3 className="font-display text-[clamp(1.35rem,2.3vw,1.75rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">
                      <AnchoredText
                        locale={locale}
                        segments={tab.headline[locale]}
                      />
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.65] text-ink-muted">
                      <AnchoredText
                        locale={locale}
                        segments={tab.description[locale]}
                      />
                    </p>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col rounded-xl border border-hairline bg-paper-elevated/60 p-5">
                      <span className="font-mono text-[10.5px] tracking-[0.12em] text-ink-muted uppercase">
                        {tab.leftCard.badge[locale]}
                      </span>
                      <p className="mt-1.5 text-[14px] font-semibold text-ink">
                        {tab.leftCard.title[locale]}
                      </p>
                      <pre className="mt-3 overflow-x-auto rounded-lg border border-hairline bg-white/80 p-3.5 font-mono text-[12px] leading-[1.6] whitespace-pre-wrap text-ink/85">
                        {tab.leftCard.code[locale]}
                      </pre>
                      <p className="mt-3 text-[13px] leading-[1.6] text-ink-muted">
                        {tab.leftCard.note[locale]}
                      </p>
                    </div>

                    <div className="flex flex-col rounded-xl border border-terracotta/30 bg-white/85 p-5 shadow-[0_6px_24px_rgba(22,22,20,0.03)]">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta" />
                        <span className="font-mono text-[10.5px] tracking-[0.12em] text-terracotta uppercase">
                          {tab.rightCard.badge[locale]}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] font-semibold text-ink">
                        {tab.rightCard.title[locale]}
                      </p>
                      <pre className="mt-3 overflow-x-auto rounded-lg border border-terracotta/20 bg-terracotta-soft/45 p-3.5 font-mono text-[12px] leading-[1.6] whitespace-pre-wrap text-ink">
                        {tab.rightCard.code[locale]}
                      </pre>
                      <p className="mt-3 text-[13px] leading-[1.6] text-ink-muted">
                        {tab.rightCard.note[locale]}
                      </p>
                    </div>
                  </div>
                </Tabs.Panel>
              ))}
            </Tabs.Root>
          </div>

          <div className="mt-10 rounded-r-lg border-l-2 border-hairline pl-5">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
              {SITE_COPY.whoAmI.reflectionLabel[locale]}
            </p>
            <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.7] text-ink-muted">
              <AnchoredText
                locale={locale}
                segments={SITE_COPY.whoAmI.reflection[locale]}
              />
            </p>
          </div>

          <ContextNote label={SITE_COPY.whoAmI.contextNote.label[locale]}>
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.whoAmI.contextNote.body[locale]}
            />
          </ContextNote>
        </EditorialReveal>
      </section>
    </>
  );
}
