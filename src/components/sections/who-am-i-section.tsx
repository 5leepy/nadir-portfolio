"use client";

import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import { motion } from "motion/react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { AnchoredText } from "@/components/anchored-text";
import { ContextNote } from "@/components/context-note";

interface WhoAmISectionProps {
  locale: Locale;
}

export function WhoAmISection({ locale }: WhoAmISectionProps) {
  const [activeTab, setActiveTab] = useState<string>(
    SITE_COPY.whoAmI.aiTabs[0].id
  );

  return (
    <section
      id="who-am-i"
      className="mx-auto max-w-5xl border-t border-hairline px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
          {SITE_COPY.whoAmI.eyebrow[locale]}
        </p>
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.02em] text-ink">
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
      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {SITE_COPY.whoAmI.steps.map((step) => (
          <div key={step.num} className="bg-paper p-5 sm:p-6">
            <span className="font-mono text-[11px] tracking-[0.1em] text-terracotta">
              {step.num}
            </span>
            <h3 className="mt-2 font-sans text-[15px] font-semibold tracking-tight text-ink">
              {step.title[locale]}
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
              <AnchoredText locale={locale} segments={step.body[locale]} />
            </p>
          </div>
        ))}
      </div>

      {/* Calm 3-Tab AI Principles Switcher */}
      <div className="mt-14">
        <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
          {SITE_COPY.whoAmI.aiTabsLabel[locale]}
        </p>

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
                <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.15] font-normal text-ink">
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
                {/* Left Card */}
                <div className="flex flex-col rounded-xl border border-hairline bg-paper-elevated/60 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] tracking-[0.12em] text-ink-muted uppercase">
                      {tab.leftCard.badge[locale]}
                    </span>
                  </div>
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

                {/* Right Card (emphasized approach) */}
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

      {/* Honest Reflection */}
      <div className="mt-12 rounded-r-lg border-l-2 border-hairline pl-5">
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
    </section>
  );
}
