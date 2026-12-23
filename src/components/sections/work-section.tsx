"use client";

import { ArrowUpRight } from "lucide-react";
import type { CaseStudySlug, Locale } from "@/content/types";
import { CASE_STUDIES } from "@/content/case-studies";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { AnchoredText } from "@/components/anchored-text";
import { ContextNote } from "@/components/context-note";

interface WorkSectionProps {
  locale: Locale;
  onSelectProject: (slug: CaseStudySlug) => void;
}

export function WorkSection({ locale, onSelectProject }: WorkSectionProps) {
  return (
    <section
      id="work"
      className="mx-auto max-w-5xl border-t border-hairline px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
          {SITE_COPY.work.eyebrow[locale]}
        </p>
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] font-normal tracking-[-0.02em] text-ink">
          {SITE_COPY.work.title[locale]}
        </h2>
        <p className="mt-4 text-[15.5px] leading-[1.7] text-ink-muted">
          <AnchoredText
            locale={locale}
            segments={SITE_COPY.work.intro[locale]}
          />
        </p>
      </div>

      {/* Calm Hairline List of 6 Curated Systems */}
      <div className="mt-12 divide-y divide-hairline border-y border-hairline">
        {CASE_STUDIES.map((study) => (
          <button
            key={study.slug}
            type="button"
            onClick={() => onSelectProject(study.slug)}
            className="group grid w-full gap-4 py-6 text-left transition-colors hover:bg-paper-elevated/55 sm:grid-cols-[56px_1fr_auto] sm:items-start sm:px-4"
          >
            <span className="font-mono text-[12px] tracking-[0.08em] text-terracotta sm:pt-1">
              {study.index}
            </span>

            <div className="min-w-0">
              <p className="font-mono text-[10.5px] tracking-[0.12em] text-ink-muted uppercase">
                {study.category[locale]}
              </p>
              <h3 className="mt-1 font-serif text-[clamp(1.35rem,2.3vw,1.7rem)] leading-[1.18] font-normal text-ink transition-colors group-hover:text-terracotta">
                {study.title[locale]}
              </h3>
              <p className="mt-2 max-w-2xl text-[14px] leading-[1.65] text-ink-muted">
                <AnchoredText
                  locale={locale}
                  segments={study.summary[locale]}
                />
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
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
        ))}
      </div>

      {/* Subtle More Experiments Footer */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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

      <ContextNote label={SITE_COPY.work.contextNote.label[locale]}>
        <AnchoredText
          locale={locale}
          segments={SITE_COPY.work.contextNote.body[locale]}
        />
      </ContextNote>
    </section>
  );
}
