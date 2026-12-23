"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Switch } from "@base-ui/react/switch";
import { motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import type { Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/lib/site-config";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface TopBarProps {
  locale: Locale;
  onOpenPalette: () => void;
}

export function TopBar({ locale, onOpenPalette }: TopBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { enabled: contextEnabled, setEnabled: setContextEnabled } =
    useContextMode();
  const prefersReducedMotion = useReducedMotion();

  function switchLocale(target: Locale) {
    if (target === locale) return;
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

  return (
    <header
      className={`sticky top-0 z-40 border-b border-hairline backdrop-blur-md transition-colors duration-200 ${
        contextEnabled ? "bg-[#f6f8fb]/90" : "bg-paper/88"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link
          href={locale === "en" ? "/en" : "/"}
          className="flex shrink-0 items-center gap-2.5 rounded-full pr-1 transition-opacity hover:opacity-80"
        >
          <span className="relative h-7 w-7 overflow-hidden rounded-full border border-hairline bg-paper-elevated">
            <Image
              src={SITE_CONFIG.avatarPath}
              alt={SITE_CONFIG.authorName}
              fill
              sizes="28px"
              className="object-cover object-top"
            />
          </span>
          <span className="font-sans text-[14px] font-semibold tracking-tight text-ink">
            {SITE_CONFIG.authorName}
          </span>
        </Link>

        <nav
          aria-label="Primary controls"
          className="flex items-center gap-2 sm:gap-3"
        >
          {/* ID <-> EN Segmented Switch */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-hairline bg-paper-elevated/80 p-0.5 font-mono text-[11px]"
          >
            {(["id", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => switchLocale(code)}
                  aria-pressed={active}
                  className={`relative rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="locale-pill"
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

          {/* Context Mode Switch */}
          <label className="flex cursor-pointer items-center gap-2 rounded-full border border-hairline bg-white/70 px-2.5 py-1 transition-colors hover:border-ink/25">
            <span
              className={`font-mono text-[11px] tracking-tight transition-colors ${
                contextEnabled ? "font-medium text-blueprint" : "text-ink-muted"
              }`}
            >
              <span className="hidden sm:inline">
                {SITE_COPY.nav.contextMode[locale]}
              </span>
              <span className="sm:hidden">
                {SITE_COPY.nav.contextModeShort[locale]}
              </span>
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
          </label>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label={SITE_COPY.nav.paletteHint[locale]}
            className="flex h-8 items-center gap-1.5 rounded-full border border-hairline bg-white/70 px-2.5 text-ink-muted transition-colors hover:border-ink/25 hover:text-ink"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.6} />
            <kbd className="hidden font-mono text-[10px] tracking-wider sm:inline">
              ⌘K
            </kbd>
          </button>
        </nav>
      </div>
    </header>
  );
}
