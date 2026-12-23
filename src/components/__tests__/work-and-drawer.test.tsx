import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { WorkSection } from "@/components/sections/work-section";
import { CaseStudyDrawer } from "@/components/case-study-drawer";
import { getCaseStudyBySlug } from "@/content/case-studies";

describe("WorkSection & CaseStudyDrawer", () => {
  it("filters 7 projects by domain, reveals concise Peranku/Keputusan Kunci in Context Mode, and selects a project", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ContextModeProvider>
        <WorkSection locale="id" onSelectProject={onSelect} />
      </ContextModeProvider>
    );

    expect(screen.queryByText(/Peranku/i)).not.toBeInTheDocument();
    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getAllByText(/Peranku/i)).toHaveLength(7);

    // Filter to IT & Infra -> 2 projects (Thinkbox + Field & Network Infrastructure)
    await user.click(screen.getByRole("button", { name: /IT & Infra/i }));
    expect(screen.getAllByText(/Peranku/i)).toHaveLength(2);
    expect(screen.queryByText(/Al Hijaz Carpet/i)).not.toBeInTheDocument();

    // Switch back to All and click Al Hijaz Carpet
    await user.click(screen.getByRole("button", { name: /Semua/i }));
    await user.click(screen.getByRole("button", { name: /Al Hijaz Carpet/i }));
    expect(onSelect).toHaveBeenCalledWith("alhijaz");
  });

  it("handles invalid ?project, renders Al Hijaz case study link, and omits dead AntriCas demo link", () => {
    const { rerender } = render(
      <ContextModeProvider>
        <CaseStudyDrawer locale="id" study={undefined} onClose={vi.fn()} />
      </ContextModeProvider>
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    rerender(
      <ContextModeProvider>
        <CaseStudyDrawer
          locale="id"
          study={getCaseStudyBySlug("alhijaz")}
          onClose={vi.fn()}
        />
      </ContextModeProvider>
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Baca Studi Kasus Lengkap/i })
    ).toHaveAttribute(
      "href",
      "https://tech.nadir.my.id/studi-kasus/alhijaz-carpet"
    );

    rerender(
      <ContextModeProvider>
        <CaseStudyDrawer
          locale="id"
          study={getCaseStudyBySlug("antricas")}
          onClose={vi.fn()}
        />
      </ContextModeProvider>
    );
    expect(
      screen.queryByRole("link", { name: /Buka Live Demo/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Lihat Repo GitHub/i })
    ).toHaveAttribute("href", "https://github.com/5leepy/antrian-hp");
  });
});
