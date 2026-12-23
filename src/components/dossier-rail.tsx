"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Switch } from "@base-ui/react/switch";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, Copy, Search } from "lucide-react";
import { toast } from "sonner";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface DossierRailProps {
  locale: Locale;
  onOpenPalette: () => void;
}

export function DossierRail({ locale, onOpenPalette }: DossierRailProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { enabled: contextEnabled, setEnabled: setContextEnabled } =
    useContextMode();
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("capabilities");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ids = SITE_COPY.nav.railSections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function switchLocale(target: Locale) {
    if (target === locale) return;
    trackEvent("switch_locale", { from_locale: locale, to_locale: target, location: "dossier_rail" });
    const base = target === "en" ? "/en" : "/";
    const query = searchParams.toString();
    const href = query ? `${base}?${query}` : base;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition || prefersReducedMotion) {
      router.push(href);
      return;
    }

    doc.startViewTransition(() => {
      router.push(href);
    });
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard?.writeText(SITE_CONFIG.email);
      trackEvent("copy_email", { locale, location: "dossier_rail" });
      setCopied(true);
      toast.success(SITE_COPY.ecosystem.contact.copiedToast[locale]);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error(SITE_CONFIG.email);
    }
  }

  return (
    <aside
      aria-label="Portfolio dossier sidebar"
      className={`hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-r lg:border-hairline lg:py-7 lg:pr-7 lg:pl-6 transition-colors duration-200 ${
        contextEnabled ? "lg:bg-[#f2f6fa]/45" : "lg:bg-paper/60"
      }`}
    >
      <div className="space-y-5">
        {/* Portrait + Identity */}
        <div>
          <Link
            href={locale === "en" ? "/en" : "/"}
            className="block w-full max-w-[186px] rounded-xl border border-hairline bg-white/85 p-1.5 shadow-[0_10px_28px_rgba(22,22,20,0.06)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-paper-elevated">
              <Image
                src={SITE_CONFIG.portraitPath}
                alt={SITE_COPY.hero.portraitAlt[locale]}
                fill
                priority
                sizes="186px"
                className="object-cover object-top"
              />
            </div>
          </Link>

          <div className="mt-4">
            <h2 className="font-display text-[22px] leading-tight font-semibold tracking-[-0.025em] text-ink">
              {SITE_CONFIG.authorName}
            </h2>
            <p className="mt-0.5 font-mono text-[11px] tracking-[0.06em] text-ink-muted">
              {SITE_CONFIG.locationShort} · @{SITE_CONFIG.githubHandle}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11.5px] leading-snug text-ink-muted">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A7C59]"
              />
              <span>{SITE_COPY.nav.availability[locale]}</span>
            </p>
          </div>
        </div>

        {/* Controls: ID/EN + Search */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="flex flex-1 items-center rounded-full border border-hairline bg-paper-elevated/85 p-0.5 font-mono text-[11px]"
          >
            {(["id", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLocale(code)}
                  aria-pressed={active}
                  className={`relative flex-1 rounded-full py-1 uppercase tracking-wide transition-colors ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="rail-locale-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full border border-hairline bg-white shadow-[0_1px_2px_rgba(22,22,20,0.06)]"
                    />
                  )}
                  <span className="relative z-10">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={SITE_COPY.nav.paletteHint[locale]}
            className="flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-white/80 px-3 text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
            <kbd className="font-mono text-[10px]">⌘K</kbd>
          </button>
        </div>

        {/* Upgraded Context Mode Switch Card */}
        <label
          className={`block cursor-pointer rounded-xl border p-3 transition-colors ${
            contextEnabled
              ? "border-blueprint/45 bg-blueprint-surface"
              : "border-hairline bg-white/70 hover:border-ink/25"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] font-medium tracking-tight ${
                contextEnabled ? "text-blueprint" : "text-ink"
              }`}
            >
              {SITE_COPY.nav.contextMode[locale]}
            </span>
            <Switch.Root
              checked={contextEnabled}
              onCheckedChange={(checked) => setContextEnabled(Boolean(checked))}
              aria-label={SITE_COPY.nav.contextMode[locale]}
              className={`relative inline-flex h-4.5 w-8 shrink-0 items-center rounded-full border transition-colors ${
                contextEnabled
                  ? "border-blueprint bg-blueprint"
                  : "border-ink/20 bg-paper-elevated"
              }`}
            >
              <Switch.Thumb
                className={`block h-3 w-3 rounded-full bg-white shadow-xs transition-transform duration-150 ${
                  contextEnabled ? "translate-x-4" : "translate-x-0.5"
                }`}
              />
            </Switch.Root>
          </div>
          <p className="mt-1.5 flex items-center justify-between gap-2 text-[11.5px] leading-snug text-ink-muted">
            <span>{SITE_COPY.nav.contextModeHint[locale]}</span>
            <kbd className="shrink-0 rounded border border-hairline bg-paper px-1 py-0.5 font-mono text-[9.5px] text-ink-muted">
              C
            </kbd>
          </p>
        </label>

        {/* Scroll-Spy Numbered Nav */}
        <nav aria-label="Section index" className="space-y-0.5 pt-1">
          {SITE_COPY.nav.railSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`relative flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                  isActive
                    ? "font-medium text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="rail-active-section"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute top-1.5 bottom-1.5 left-0 w-[2px] rounded-full bg-terracotta"
                  />
                )}
                <span
                  className={`font-mono text-[10.5px] ${
                    isActive ? "text-terracotta" : "text-ink-muted/70"
                  }`}
                >
                  {item.num}
                </span>
                <span>{item.label[locale]}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Quick Links */}
      <div className="mt-6 space-y-2 border-t border-hairline pt-4">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="flex w-full items-center justify-between gap-2 font-mono text-[11px] text-ink-muted transition-colors hover:text-terracotta"
        >
          <span className="truncate">{SITE_CONFIG.email}</span>
          {copied ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-terracotta" strokeWidth={1.7} />
          ) : (
            <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          )}
        </button>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-muted">
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-ink"
          >
            GitHub
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <a
            href={SITE_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-ink"
          >
            LinkedIn
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
          <a
            href={SITE_CONFIG.linksUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 transition-colors hover:text-terracotta"
          >
            links
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </aside>
  );
}
