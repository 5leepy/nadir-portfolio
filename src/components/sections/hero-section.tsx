"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { AnchoredText } from "@/components/anchored-text";
import { ContextNote } from "@/components/context-note";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_270px] md:gap-12 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-16">
        <div className="min-w-0">
          <p className="mb-5 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            {SITE_COPY.hero.eyebrow[locale]}
          </p>

          <h1
            id="hero-heading"
            tabIndex={-1}
            className="font-serif text-[clamp(2.4rem,5vw,3.85rem)] leading-[1.07] font-normal tracking-[-0.02em] text-ink outline-none"
          >
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.headline[locale]}
            />
          </h1>

          <p className="mt-6 max-w-xl text-[15.5px] leading-[1.7] text-ink-muted sm:text-[16.5px]">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.subcopy[locale]}
            />
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13.5px] font-medium text-paper transition-colors hover:bg-terracotta"
            >
              <span>{SITE_COPY.hero.primaryCta[locale]}</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>

            <a
              href={SITE_CONFIG.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white/70 px-4 py-2.5 font-mono text-[12px] text-ink transition-colors hover:border-ink/30"
            >
              <span>{SITE_COPY.hero.secondaryLinks.agency[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            </a>

            <a
              href={SITE_CONFIG.logbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white/70 px-4 py-2.5 font-mono text-[12px] text-ink transition-colors hover:border-ink/30"
            >
              <span>{SITE_COPY.hero.secondaryLinks.logbook[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            </a>
          </div>

          <p className="mt-6 text-[12.5px] leading-relaxed text-ink-muted">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.contextHint[locale]}
            />
          </p>
        </div>

        {/* Unaltered Editorial Portrait */}
        <figure className="mx-auto w-full max-w-[260px] md:mx-0 md:max-w-none">
          <div className="rounded-xl border border-hairline bg-white/80 p-2 shadow-[0_14px_36px_rgba(22,22,20,0.06)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-paper-elevated">
              <Image
                src={SITE_CONFIG.portraitPath}
                alt={SITE_COPY.hero.portraitAlt[locale]}
                fill
                priority
                sizes="(max-width: 767px) 260px, 310px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <figcaption className="mt-2.5 text-center font-mono text-[10.5px] tracking-[0.08em] text-ink-muted md:text-right">
            {SITE_COPY.hero.portraitCaption[locale]}
          </figcaption>
        </figure>
      </div>

      <ContextNote
        label={SITE_COPY.hero.contextNote.label[locale]}
        className="mt-4"
      >
        <AnchoredText
          locale={locale}
          segments={SITE_COPY.hero.contextNote.body[locale]}
        />
      </ContextNote>
    </section>
  );
}
