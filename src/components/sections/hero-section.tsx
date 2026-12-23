"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { AnchoredText } from "@/components/anchored-text";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section className="px-4 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-18 lg:px-12 lg:pt-18 lg:pb-16">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_240px] lg:block">
        <div className="min-w-0 max-w-2xl">
          <p className="mb-4 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            {SITE_COPY.hero.eyebrow[locale]}
          </p>

          <h1
            id="hero-heading"
            tabIndex={-1}
            className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.07] font-semibold tracking-[-0.03em] text-ink outline-none"
          >
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.headline[locale]}
            />
          </h1>

          <p className="mt-5 max-w-xl text-[15.5px] leading-[1.72] text-ink-muted sm:text-[16px]">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.subcopy[locale]}
            />
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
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
              onClick={() => trackEvent("outbound_click", { target: "agency", locale, location: "hero" })}
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white/75 px-3.5 py-2 font-mono text-[11.5px] text-ink transition-colors hover:border-ink/30"
            >
              <span>{SITE_COPY.hero.secondaryLinks.agency[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            </a>

            <a
              href={SITE_CONFIG.logbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("outbound_click", { target: "logbook", locale, location: "hero" })}
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white/75 px-3.5 py-2 font-mono text-[11.5px] text-ink transition-colors hover:border-ink/30"
            >
              <span>{SITE_COPY.hero.secondaryLinks.logbook[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            </a>

            <a
              href={SITE_CONFIG.linksUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("outbound_click", { target: "links_hub", locale, location: "hero" })}
              className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white/75 px-3.5 py-2 font-mono text-[11.5px] text-ink transition-colors hover:border-terracotta/50 hover:text-terracotta"
            >
              <span>{SITE_COPY.hero.secondaryLinks.linksHub[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
            </a>
          </div>

          <p className="mt-5 text-[12.5px] leading-relaxed text-ink-muted">
            <AnchoredText
              locale={locale}
              segments={SITE_COPY.hero.contextHint[locale]}
            />
          </p>
        </div>

        {/* Mobile / Tablet Editorial Portrait (hidden on lg+ where sticky DossierRail shows it) */}
        <figure className="mx-auto w-full max-w-[240px] md:mx-0 md:max-w-none lg:hidden">
          <div className="rounded-xl border border-hairline bg-white/80 p-2 shadow-[0_14px_36px_rgba(22,22,20,0.06)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-paper-elevated">
              <Image
                src={SITE_CONFIG.portraitPath}
                alt={SITE_COPY.hero.portraitAlt[locale]}
                fill
                priority
                sizes="240px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <figcaption className="mt-2.5 text-center font-mono text-[10.5px] tracking-[0.08em] text-ink-muted md:text-right">
            {SITE_COPY.hero.portraitCaption[locale]}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
