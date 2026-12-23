"use client";

import { Dialog } from "@base-ui/react/dialog";
import NumberFlow from "@number-flow/react";
import { ArrowUpRight, X } from "lucide-react";
import type { CaseStudy, Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { AnchoredText } from "@/components/anchored-text";
import { ContextNote } from "@/components/context-note";
import { CaseStudyDiagram } from "@/components/diagrams/case-study-diagram";

interface CaseStudyDrawerProps {
  locale: Locale;
  study: CaseStudy | undefined;
  onClose: () => void;
}

export function CaseStudyDrawer({
  locale,
  study,
  onClose,
}: CaseStudyDrawerProps) {
  return (
    <Dialog.Root
      open={Boolean(study)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-ink/30 backdrop-blur-[2px]" />
        <Dialog.Popup className="drawer-panel fixed right-0 bottom-0 z-50 flex h-[92vh] w-full flex-col border-t border-hairline bg-[#faf9f6] shadow-[-20px_0_60px_rgba(22,22,20,0.16)] outline-none md:top-0 md:h-full md:max-w-[580px] md:border-t-0 md:border-l">
          {study && (
            <>
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-7 sm:py-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                    <span className="text-terracotta">{study.index}</span>
                    <span>·</span>
                    <span>{study.category[locale]}</span>
                  </div>
                  <Dialog.Title className="mt-1.5 font-display text-[clamp(1.45rem,2.6vw,1.85rem)] leading-[1.16] font-semibold tracking-[-0.025em] text-ink">
                    {study.title[locale]}
                  </Dialog.Title>
                </div>

                <Dialog.Close
                  aria-label={SITE_COPY.work.drawer.close[locale]}
                  className="mt-1 shrink-0 rounded-full border border-hairline bg-white/80 p-2 text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.6} />
                </Dialog.Close>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
                {/* Numeric Metrics */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {study.metrics.map((metric) => (
                    <div
                      key={metric.label.en}
                      className="rounded-lg border border-hairline bg-white/75 px-3.5 py-3"
                    >
                      <div className="font-mono text-[1.2rem] font-medium tracking-tight text-ink">
                        {metric.prefix}
                        <NumberFlow value={metric.value} />
                        {metric.suffix}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-ink-muted">
                        {metric.label[locale]}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inline SVG Architecture Flow */}
                <div className="mt-6">
                  <CaseStudyDiagram diagramKey={study.diagramKey} />
                </div>

                {/* Stack Anchors */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {study.stackAnchors.map((tech) => (
                    <span
                      key={tech}
                      data-tech-anchor="true"
                      className="font-mono text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 4 Structured Sections */}
                <div className="mt-8 space-y-6">
                  <section>
                    <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-terracotta uppercase">
                      {SITE_COPY.work.drawer.problem[locale]}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-ink">
                      <AnchoredText
                        locale={locale}
                        segments={study.problem[locale]}
                      />
                    </p>
                  </section>

                  <section className="border-t border-hairline pt-5">
                    <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                      {SITE_COPY.work.drawer.constraints[locale]}
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.65] text-ink-muted">
                      {study.constraints.map((line, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted/60" />
                          <span>
                            <AnchoredText
                              locale={locale}
                              segments={line[locale]}
                            />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="border-t border-hairline pt-5">
                    <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                      {SITE_COPY.work.drawer.workflow[locale]}
                    </h3>
                    <ol className="mt-2.5 space-y-2.5 text-[14px] leading-[1.65] text-ink">
                      {study.workflow.map((line, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="font-mono text-[11px] leading-[1.9] text-terracotta">
                            0{i + 1}
                          </span>
                          <span>
                            <AnchoredText
                              locale={locale}
                              segments={line[locale]}
                            />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="border-t border-hairline pt-5">
                    <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-blueprint uppercase">
                      {SITE_COPY.work.drawer.humanVsAi[locale]}
                    </h3>
                    <div className="mt-2.5 grid gap-3 rounded-xl border border-blueprint-border bg-blueprint-surface/80 p-4 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[10px] font-medium tracking-[0.12em] text-terracotta uppercase">
                          {SITE_COPY.work.humanLabel[locale]}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#223B55]">
                          {study.humanVsAi.human[locale]}
                        </p>
                      </div>
                      <div className="border-t border-blueprint-border/80 pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3.5">
                        <p className="font-mono text-[10px] font-medium tracking-[0.12em] text-blueprint uppercase">
                          {SITE_COPY.work.aiRoleLabel[locale]}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#223B55]">
                          {study.humanVsAi.ai[locale]}
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="border-t border-hairline pt-5">
                    <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                      {SITE_COPY.work.drawer.outcome[locale]}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-ink">
                      <AnchoredText
                        locale={locale}
                        segments={study.outcome[locale]}
                      />
                    </p>
                  </section>
                </div>

                <ContextNote
                  label={study.contextNote.label[locale]}
                  className="mt-6"
                >
                  <AnchoredText
                    locale={locale}
                    segments={study.contextNote.body[locale]}
                  />
                </ContextNote>

                {(study.liveUrl || study.repoUrl) && (
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-hairline pt-6">
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-terracotta"
                      >
                        <span>{SITE_COPY.work.drawer.liveLink[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                      </a>
                    )}
                    {study.repoUrl && (
                      <a
                        href={study.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2 font-mono text-[12px] text-ink transition-colors hover:border-ink/30"
                      >
                        <span>{SITE_COPY.work.drawer.repoLink[locale]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
