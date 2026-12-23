import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { WorkSection } from "@/components/sections/work-section";
import { CaseStudyDrawer } from "@/components/case-study-drawer";
import { getCaseStudyBySlug } from "@/content/case-studies";

describe("WorkSection & CaseStudyDrawer", () => {
  it("lists all 6 curated systems, reveals inline Human vs AI notes in Context Mode, and selects a project on click", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ContextModeProvider>
        <WorkSection locale="id" onSelectProject={onSelect} />
      </ContextModeProvider>
    );

    expect(screen.queryByText(/Human Decision/i)).not.toBeInTheDocument();
    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getAllByText(/Human Decision/i)).toHaveLength(6);

    await user.click(screen.getByRole("button", { name: /Thinkbox/i }));
    expect(onSelect).toHaveBeenCalledWith("thinkbox");
  });

  it("renders nothing when study is undefined (invalid ?project slug) and renders structured sections when valid", () => {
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
          study={getCaseStudyBySlug("thinkbox")}
          onClose={vi.fn()}
        />
      </ContextModeProvider>
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Thinkbox/i })).toBeInTheDocument();
  });
});
