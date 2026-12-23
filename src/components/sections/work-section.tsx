"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudySlug, Locale, ProjectDomain } from "@/content/types";
import { CASE_STUDIES } from "@/content/case-studies";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { AnchoredText } from "@/components/anchored-text";
import { EditorialReveal } from "@/components/editorial-reveal";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface WorkSectionProps {
  locale: Locale;
  onSelectProject: (slug: CaseStudySlug) => void;
}

export function WorkSection({ locale, onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectDomain>("all");
  const { enabled: contextEnabled } = useContextMode();
  const prefersReducedMotion = useReducedMotion();

  const filteredStudies = useMemo(() => {
    if (activeFilter === "all") return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.domains.includes(activeFilter));
  }, [activeFilter]);

  function countForFilter(filterId: "all" | ProjectDomain): number {
    if (filterId === "all") return CASE_STUDIES.length;
    return CASE_STUDIES.filter((s) => s.domains.includes(filterId)).length;
  }

  return (
    <section
      id="work"
      className="scroll-mt-16 border-t border-hairline px-4 py-14 sm:px-8 sm:py-18 lg:scroll-mt-6 lg:px-12"
    >
      <EditorialReveal>
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            02 · {SITE_COPY.work.eyebrow[locale]}
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            {SITE_COPY.work.title[locale]}
          </h2>
          <p className="mt-3.5 text-[15px] leading-[1.7] text-ink-muted">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.work.intro[locale]}
            />
          </p>
        </div>

        {/* Calm Domain Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by domain"
          className="mt-7 flex flex-wrap gap-1.5"
        >
          {SITE_COPY.work.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            const count = countForFilter(filter.id);
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative rounded-full border px-3.5 py-1.5 font-mono text-[11.5px] transition-colors ${
                  isActive
                    ? "border-ink text-paper"
                    : "border-hairline bg-white/75 text-ink-muted hover:border-ink/30 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">
                  {filter.label[locale]}{" "}
                  <span className={isActive ? "text-paper/70" : "text-ink-muted/70"}>
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Calm Hairline List of Curated Systems */}
        <div className="mt-7 divide-y divide-hairline border-y border-hairline">
          {filteredStudies.map((study) => (
            <div key={study.slug}>
              <button
                type="button"
                onClick={() => onSelectProject(study.slug)}
                className="group grid w-full gap-3 py-5 text-left transition-colors hover:bg-paper-elevated/55 sm:grid-cols-[42px_1fr_auto] sm:items-start sm:px-3"
              >
                <span className="font-mono text-[12px] tracking-[0.08em] text-terracotta sm:pt-1">
                  {study.index}
                </span>

                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] tracking-[0.12em] text-ink-muted uppercase">
                    {study.category[locale]}
                  </p>
                  <h3 className="mt-1 font-display text-[clamp(1.2rem,2vw,1.45rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-terracotta">
                    {study.title[locale]}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[14px] leading-[1.65] text-ink-muted">
                    <AnchoredText
                      locale={locale}
                      segments={study.summary[locale]}
                    />
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {study.stackAnchors.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-white/75 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 self-start font-mono text-[11px] text-ink-muted transition-colors group-hover:text-terracotta sm:pt-1">
                  <span className="hidden md:inline">
                    {SITE_COPY.work.openCaseStudy[locale]}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </span>
              </button>

              {/* Concise Behind-the-Work Strip in Context Mode */}
              <AnimatePresence initial={false}>
                {contextEnabled && (
                  <motion.div
                    data-behind-work="true"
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
                    <div className="mb-4 grid gap-2.5 rounded-r-md border border-blueprint-border border-l-2 border-l-blueprint bg-blueprint-surface px-3.5 py-2.5 sm:ml-[54px] sm:mr-3 md:grid-cols-2">
                      <div>
                        <p className="font-mono text-[9.5px] font-medium tracking-[0.12em] text-terracotta uppercase">
                          {SITE_COPY.work.myRoleLabel[locale]}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#223B55]">
                          {study.behindTheWork.myRole[locale]}
                        </p>
                      </div>
                      <div className="border-t border-blueprint-border/80 pt-2 md:border-t-0 md:border-l md:pt-0 md:pl-3.5">
                        <p className="font-mono text-[9.5px] font-medium tracking-[0.12em] text-blueprint uppercase">
                          {SITE_COPY.work.tradeOffLabel[locale]}
                        </p>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#223B55]">
                          {study.behindTheWork.tradeOff[locale]}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Subtle More Experiments Footer */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-ink-muted">
            <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
              {SITE_COPY.work.moreExperimentsLabel[locale]}
            </span>
            {SITE_COPY.work.moreExperimentsLinks.map((item) =>
              item.url ? (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.desc[locale]}
                  className="font-mono text-[12px] text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
                >
                  {item.name}
                </a>
              ) : (
                <span
                  key={item.name}
                  title={item.desc[locale]}
                  className="font-mono text-[12px] text-ink-muted"
                >
                  {item.name}
                </span>
              )
            )}
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-1 font-mono text-[12px] text-ink transition-colors hover:text-terracotta"
          >
            <span>{SITE_COPY.work.viewGithub[locale]}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </EditorialReveal>
    </section>
  );
}
