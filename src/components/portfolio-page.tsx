"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { CaseStudySlug, Locale } from "@/content/types";
import { getCaseStudyBySlug } from "@/content/case-studies";
import { trackEvent } from "@/lib/analytics";
import { TopBar } from "@/components/top-bar";
import { DossierRail } from "@/components/dossier-rail";
import { CommandPalette } from "@/components/command-palette";
import { CaseStudyDrawer } from "@/components/case-study-drawer";
import { HeroSection } from "@/components/sections/hero-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { WorkSection } from "@/components/sections/work-section";
import { WhoAmISection } from "@/components/sections/who-am-i-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";

interface PortfolioPageProps {
  locale: Locale;
}

function PortfolioShell({ locale }: PortfolioPageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paletteOpen, setPaletteOpen] = useState(false);

  const projectSlug = searchParams.get("project");
  const activeStudy = getCaseStudyBySlug(projectSlug);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleSelectProject = useCallback(
    (slug: CaseStudySlug) => {
      trackEvent("select_case_study", { project_slug: slug, locale });
      const next = new URLSearchParams(searchParams.toString());
      next.set("project", slug);
      const base = locale === "en" ? "/en" : "/";
      router.replace(`${base}?${next.toString()}`, { scroll: false });
    },
    [locale, router, searchParams]
  );

  const handleCloseDrawer = useCallback(() => {
    const next = new URLSearchParams(searchParams.toString());
    next.delete("project");
    const base = locale === "en" ? "/en" : "/";
    const query = next.toString();
    router.replace(query ? `${base}?${query}` : base, { scroll: false });
  }, [locale, router, searchParams]);

  return (
    <div className="min-h-screen">
      {/* Mobile / Tablet compact header */}
      <TopBar locale={locale} onOpenPalette={() => setPaletteOpen(true)} />

      {/* Asymmetric Sticky Dossier (Desktop lg+: 30% Sticky Rail / 70% Flowing Content) */}
      <div className="mx-auto max-w-[1220px] lg:grid lg:grid-cols-[296px_minmax(0,1fr)] xl:grid-cols-[316px_minmax(0,1fr)]">
        <DossierRail
          locale={locale}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <div className="min-w-0">
          <main>
            <HeroSection locale={locale} />
            <CapabilitiesSection locale={locale} />
            <WorkSection
              locale={locale}
              onSelectProject={handleSelectProject}
            />
            <WhoAmISection locale={locale} />
          </main>
          <EcosystemSection locale={locale} />
        </div>
      </div>

      <CaseStudyDrawer
        locale={locale}
        study={activeStudy}
        onClose={handleCloseDrawer}
      />

      <CommandPalette
        locale={locale}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}

export function PortfolioPage({ locale }: PortfolioPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper">
          <main className="mx-auto max-w-4xl">
            <HeroSection locale={locale} />
            <CapabilitiesSection locale={locale} />
          </main>
        </div>
      }
    >
      <PortfolioShell locale={locale} />
    </Suspense>
  );
}
