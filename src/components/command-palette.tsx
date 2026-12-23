"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Layers,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { CaseStudySlug, Locale } from "@/content/types";
import { SITE_COPY } from "@/content/copy";
import { CASE_STUDIES } from "@/content/case-studies";
import { SITE_CONFIG } from "@/lib/site-config";
import { useContextMode } from "@/components/providers/context-mode-provider";

interface CommandPaletteProps {
  locale: Locale;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (slug: CaseStudySlug) => void;
}

interface PaletteItem {
  id: string;
  group: "sections" | "projects" | "actions" | "links";
  label: string;
  meta?: string;
  icon: "jump" | "lang" | "context" | "copy" | "external";
  onSelect: () => void;
}

export function CommandPalette({
  locale,
  open,
  onOpenChange,
  onSelectProject,
}: CommandPaletteProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { enabled: contextEnabled, toggle: toggleContext } = useContextMode();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const items = useMemo<PaletteItem[]>(() => {
    const targetLocale: Locale = locale === "id" ? "en" : "id";
    const base = targetLocale === "en" ? "/en" : "/";
    const params = searchParams.toString();
    const targetHref = params ? `${base}?${params}` : base;

    return [
      {
        id: "sec-capabilities",
        group: "sections",
        label: SITE_COPY.capabilities.title[locale],
        meta: "#capabilities",
        icon: "jump",
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "sec-work",
        group: "sections",
        label: SITE_COPY.work.title[locale],
        meta: "#work",
        icon: "jump",
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "sec-experience",
        group: "sections",
        label: SITE_COPY.whoAmI.title[locale],
        meta: "#experience",
        icon: "jump",
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "sec-eco",
        group: "sections",
        label: SITE_COPY.ecosystem.title[locale],
        meta: "#ecosystem",
        icon: "jump",
        onSelect: () => {
          onOpenChange(false);
          document.getElementById("ecosystem")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      ...CASE_STUDIES.map<PaletteItem>((study) => ({
        id: `proj-${study.slug}`,
        group: "projects",
        label: study.title[locale],
        meta: study.index,
        icon: "jump",
        onSelect: () => {
          onOpenChange(false);
          onSelectProject(study.slug);
        },
      })),
      {
        id: "act-lang",
        group: "actions",
        label: SITE_COPY.nav.switchLangAction[locale],
        meta: targetLocale.toUpperCase(),
        icon: "lang",
        onSelect: () => {
          onOpenChange(false);
          router.push(targetHref);
        },
      },
      {
        id: "act-context",
        group: "actions",
        label: SITE_COPY.nav.toggleContextAction[locale],
        meta: contextEnabled ? "ON → OFF" : "OFF → ON",
        icon: "context",
        onSelect: () => {
          toggleContext();
          onOpenChange(false);
        },
      },
      {
        id: "act-email",
        group: "actions",
        label: SITE_COPY.nav.copyEmailAction[locale],
        meta: "COPY",
        icon: "copy",
        onSelect: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email);
          setCopied(true);
          toast.success(SITE_COPY.ecosystem.contact.copiedToast[locale]);
          window.setTimeout(() => setCopied(false), 1200);
          onOpenChange(false);
        },
      },
      {
        id: "lnk-agency",
        group: "links",
        label: "Nahdi Tech",
        meta: "tech.nadir.my.id",
        icon: "external",
        onSelect: () => {
          window.open(SITE_CONFIG.agencyUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "lnk-logbook",
        group: "links",
        label: "Tech Logbook",
        meta: "5leepy.github.io",
        icon: "external",
        onSelect: () => {
          window.open(SITE_CONFIG.logbookUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "lnk-links",
        group: "links",
        label: "Links Hub",
        meta: "links.nadir.my.id",
        icon: "external",
        onSelect: () => {
          window.open(SITE_CONFIG.linksUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "lnk-linkedin",
        group: "links",
        label: "LinkedIn",
        meta: "in/nadirnahdi",
        icon: "external",
        onSelect: () => {
          window.open(SITE_CONFIG.linkedinUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
      {
        id: "lnk-github",
        group: "links",
        label: "GitHub",
        meta: `@${SITE_CONFIG.githubHandle}`,
        icon: "external",
        onSelect: () => {
          window.open(SITE_CONFIG.githubUrl, "_blank", "noopener,noreferrer");
          onOpenChange(false);
        },
      },
    ];
  }, [locale, searchParams, contextEnabled, onOpenChange, onSelectProject, router, toggleContext]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.meta?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const groupLabels: Record<PaletteItem["group"], string> = {
    sections: SITE_COPY.nav.sectionsGroup[locale],
    projects: SITE_COPY.nav.projectsGroup[locale],
    actions: SITE_COPY.nav.actionsGroup[locale],
    links: SITE_COPY.nav.linksGroup[locale],
  };

  const groups: PaletteItem["group"][] = [
    "projects",
    "actions",
    "sections",
    "links",
  ];

  function renderIcon(icon: PaletteItem["icon"]) {
    if (icon === "lang") return <Globe className="h-3.5 w-3.5" strokeWidth={1.5} />;
    if (icon === "context") return <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />;
    if (icon === "copy") {
      return copied ? (
        <Check className="h-3.5 w-3.5 text-terracotta" strokeWidth={1.5} />
      ) : (
        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
      );
    }
    if (icon === "external") {
      return <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />;
    }
    return <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink-muted/60" />;
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop fixed inset-0 z-50 bg-ink/30 backdrop-blur-[2px]" />
        <Dialog.Popup className="palette-panel fixed top-[14vh] left-1/2 z-50 w-[min(92vw,34rem)] -translate-x-1/2 overflow-hidden rounded-xl border border-hairline bg-[#faf9f6] shadow-[0_24px_60px_rgba(22,22,20,0.18)] outline-none">
          <Dialog.Title className="sr-only">
            {SITE_COPY.nav.paletteTitle[locale]}
          </Dialog.Title>

          <div className="flex items-center gap-2.5 border-b border-hairline px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-ink-muted" strokeWidth={1.6} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={SITE_COPY.nav.palettePlaceholder[locale]}
              className="w-full bg-transparent text-[14px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
            />
            <Dialog.Close
              aria-label={SITE_COPY.work.drawer.close[locale]}
              className="rounded-md p-1 text-ink-muted transition-colors hover:bg-paper-elevated hover:text-ink"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center font-mono text-[12px] text-ink-muted">
                {SITE_COPY.nav.paletteEmpty[locale]}
              </p>
            ) : (
              groups.map((groupKey) => {
                const groupItems = filtered.filter((item) => item.group === groupKey);
                if (groupItems.length === 0) return null;
                return (
                  <div key={groupKey} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                      {groupLabels[groupKey]}
                    </div>
                    {groupItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.onSelect}
                        className="flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[13.5px] text-ink transition-colors hover:bg-paper-elevated"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center text-ink-muted">
                            {renderIcon(item.icon)}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </span>
                        {item.meta && (
                          <span className="shrink-0 font-mono text-[11px] text-ink-muted">
                            {item.meta}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                );
              })
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
