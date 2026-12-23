"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { AnchoredText } from "@/components/anchored-text";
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
    <section
      id="experience"
      className="scroll-mt-16 border-t border-hairline px-4 py-14 sm:px-8 sm:py-18 lg:scroll-mt-6 lg:px-12"
    >
      <EditorialReveal>
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            03 · {SITE_COPY.whoAmI.eyebrow[locale]}
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            {SITE_COPY.whoAmI.title[locale]}
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.7] text-ink-muted">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.whoAmI.intro[locale]}
            />
          </p>
        </div>

        {/* Real Work Experience Trajectory */}
        <div className="mt-9">
          <p className="mb-3.5 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            {SITE_COPY.whoAmI.trajectoryLabel[locale]}
          </p>

          <div className="divide-y divide-hairline rounded-xl border border-hairline bg-paper/80">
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

                {/* Concise Real-World Responsibility in Context Mode */}
                <AnimatePresence initial={false}>
                  {contextEnabled && (
                    <motion.div
                      data-trajectory-impact="true"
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
                      <div className="mt-2 rounded-r-md border border-blueprint-border border-l-2 border-l-blueprint bg-blueprint-surface px-3 py-2 text-[12.5px] leading-relaxed text-[#223B55] sm:ml-[116px]">
                        <span className="mr-1.5 font-mono text-[9.5px] font-medium tracking-[0.12em] text-blueprint uppercase">
                          {SITE_COPY.whoAmI.trajectoryImpactLabel[locale]}:
                        </span>
                        {step.realImpact[locale]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Selected Certifications */}
          <div className="mt-5">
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

        {/* Compact Practical AI & Workflow Approach (3 Tabs) */}
        <div className="mt-14 border-t border-hairline pt-11">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
              {SITE_COPY.whoAmI.aiEyebrow[locale]}
            </p>
            <h3 className="font-display text-[clamp(1.45rem,2.6vw,1.9rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-ink">
              {SITE_COPY.whoAmI.aiTitle[locale]}
            </h3>
          </div>

          <div className="mt-6">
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
                <Tabs.Panel key={tab.id} value={tab.id} className="pt-6 outline-none">
                  <div className="max-w-2xl">
                    <h4 className="font-display text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.22] font-semibold tracking-[-0.015em] text-ink">
                      <AnchoredText
                        locale={locale}
                        segments={tab.headline[locale]}
                      />
                    </h4>
                    <p className="mt-2 text-[14px] leading-[1.65] text-ink-muted">
                      <AnchoredText
                        locale={locale}
                        segments={tab.description[locale]}
                      />
                    </p>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="flex flex-col rounded-xl border border-hairline bg-paper-elevated/60 p-4 sm:p-5">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                        {tab.leftCard.badge[locale]}
                      </span>
                      <p className="mt-1 text-[13.5px] font-semibold text-ink">
                        {tab.leftCard.title[locale]}
                      </p>
                      <pre className="mt-2.5 overflow-x-auto rounded-lg border border-hairline bg-white/85 p-3 font-mono text-[11.5px] leading-[1.6] whitespace-pre-wrap text-ink/85">
                        {tab.leftCard.code[locale]}
                      </pre>
                      <p className="mt-2.5 text-[12.5px] leading-[1.6] text-ink-muted">
                        {tab.leftCard.note[locale]}
                      </p>
                    </div>

                    <div className="flex flex-col rounded-xl border border-terracotta/30 bg-white/85 p-4 shadow-[0_6px_24px_rgba(22,22,20,0.03)] sm:p-5">
                      <div className="flex items-center gap-2">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-terracotta" />
                        <span className="font-mono text-[10px] tracking-[0.12em] text-terracotta uppercase">
                          {tab.rightCard.badge[locale]}
                        </span>
                      </div>
                      <p className="mt-1 text-[13.5px] font-semibold text-ink">
                        {tab.rightCard.title[locale]}
                      </p>
                      <pre className="mt-2.5 overflow-x-auto rounded-lg border border-terracotta/20 bg-terracotta-soft/45 p-3 font-mono text-[11.5px] leading-[1.6] whitespace-pre-wrap text-ink">
                        {tab.rightCard.code[locale]}
                      </pre>
                      <p className="mt-2.5 text-[12.5px] leading-[1.6] text-ink-muted">
                        {tab.rightCard.note[locale]}
                      </p>
                    </div>
                  </div>
                </Tabs.Panel>
              ))}
            </Tabs.Root>
          </div>

          <div className="mt-9 rounded-r-lg border-l-2 border-hairline pl-5">
            <p className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
              {SITE_COPY.whoAmI.reflectionLabel[locale]}
            </p>
            <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.7] text-ink-muted">
              <AnchoredText
                locale={locale}
                segments={SITE_COPY.whoAmI.reflection[locale]}
              />
            </p>
          </div>
        </div>
      </EditorialReveal>
    </section>
  );
}
