"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { AnchoredText } from "@/components/anchored-text";
import { EditorialReveal } from "@/components/editorial-reveal";

interface EcosystemSectionProps {
  locale: Locale;
}

export function EcosystemSection({ locale }: EcosystemSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard?.writeText(SITE_CONFIG.email);
      trackEvent("copy_email", { locale, location: "ecosystem" });
      setCopied(true);
      toast.success(SITE_COPY.ecosystem.contact.copiedToast[locale]);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error(SITE_CONFIG.email);
    }
  }

  return (
    <footer
      id="ecosystem"
      className="scroll-mt-16 border-t border-hairline px-4 pt-14 pb-14 sm:px-8 sm:pt-18 sm:pb-16 lg:scroll-mt-6 lg:px-12"
    >
      <EditorialReveal>
        <div className="max-w-xl">
          <p className="mb-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            04 · {SITE_COPY.ecosystem.eyebrow[locale]}
          </p>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.3rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            {SITE_COPY.ecosystem.title[locale]}
          </h2>
        </div>

        <div className="mt-9 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-3">
          {/* Nahdi Tech */}
          <div className="flex flex-col justify-between bg-paper p-5 sm:p-6">
            <div>
              <h3 className="font-sans text-[15px] font-semibold text-ink">
                {SITE_COPY.ecosystem.agency.title[locale]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                <AnchoredText
                  locale={locale}
                  segments={SITE_COPY.ecosystem.agency.body[locale]}
                />
              </p>
            </div>
            <a
              href={SITE_CONFIG.agencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("outbound_click", { target: "agency", locale, location: "ecosystem" })}
              className="mt-6 inline-flex w-fit items-center gap-1 font-mono text-[12px] text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
            >
              <span>{SITE_COPY.ecosystem.agency.cta[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Tech Logbook */}
          <div className="flex flex-col justify-between bg-paper p-5 sm:p-6">
            <div>
              <h3 className="font-sans text-[15px] font-semibold text-ink">
                {SITE_COPY.ecosystem.logbook.title[locale]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                <AnchoredText
                  locale={locale}
                  segments={SITE_COPY.ecosystem.logbook.body[locale]}
                />
              </p>
            </div>
            <a
              href={SITE_CONFIG.logbookUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("outbound_click", { target: "logbook", locale, location: "ecosystem" })}
              className="mt-6 inline-flex w-fit items-center gap-1 font-mono text-[12px] text-ink underline decoration-hairline underline-offset-4 transition-colors hover:text-terracotta hover:decoration-terracotta"
            >
              <span>{SITE_COPY.ecosystem.logbook.cta[locale]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col justify-between bg-paper p-5 sm:p-6">
            <div>
              <h3 className="font-sans text-[15px] font-semibold text-ink">
                {SITE_COPY.ecosystem.contact.title[locale]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-muted">
                <AnchoredText
                  locale={locale}
                  segments={SITE_COPY.ecosystem.contact.body[locale]}
                />
              </p>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={SITE_CONFIG.email}
                className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-hairline bg-white/80 px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-terracotta/50 hover:text-terracotta"
              >
                <span className="truncate">{SITE_CONFIG.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-terracotta" strokeWidth={1.7} />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-ink-muted" strokeWidth={1.5} />
                )}
              </button>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("outbound_click", { target: "github", locale, location: "ecosystem" })}
                className="inline-flex w-fit items-center gap-1 font-mono text-[11.5px] text-ink-muted transition-colors hover:text-ink"
              >
                <span>{SITE_COPY.ecosystem.contact.githubCta[locale]}</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("outbound_click", { target: "linkedin", locale, location: "ecosystem" })}
                className="inline-flex w-fit items-center gap-1 font-mono text-[11.5px] text-ink-muted transition-colors hover:text-ink"
              >
                <span>{SITE_COPY.ecosystem.contact.linkedinCta[locale]}</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.linksUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("outbound_click", { target: "links_hub", locale, location: "ecosystem" })}
                className="inline-flex w-fit items-center gap-1 font-mono text-[11.5px] text-ink-muted transition-colors hover:text-terracotta"
              >
                <span>{SITE_COPY.ecosystem.contact.linksHubCta[locale]}</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-11 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="relative h-6 w-6 overflow-hidden rounded-full border border-hairline">
              <Image
                src={SITE_CONFIG.avatarPath}
                alt={SITE_CONFIG.authorName}
                fill
                sizes="24px"
                className="object-cover object-top"
              />
            </span>
            <span className="font-mono text-[11px] text-ink-muted">
              © 2026 {SITE_CONFIG.authorName} · {SITE_CONFIG.locationShort}
            </span>
          </div>
          <p className="font-mono text-[11px] text-ink-muted">
            {SITE_COPY.ecosystem.footerNote[locale]}
          </p>
        </div>
      </EditorialReveal>
    </footer>
  );
}
