import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  ContextModeProvider,
  useContextMode,
} from "@/components/providers/context-mode-provider";
import { ContextNote } from "@/components/context-note";
import { AnchoredText } from "@/components/anchored-text";

function Harness() {
  const { enabled, toggle } = useContextMode();
  return (
    <div>
      <button onClick={toggle}>toggle:{String(enabled)}</button>
      <input aria-label="search" />
      <ContextNote label="ARCHITECTURE">Blueprint insight</ContextNote>
    </div>
  );
}

describe("Core interactive primitives", () => {
  it("defaults Context Mode OFF, toggles via C key, and ignores C inside text inputs", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <Harness />
      </ContextModeProvider>
    );

    expect(screen.getByText("toggle:false")).toBeInTheDocument();
    expect(screen.queryByText("Blueprint insight")).not.toBeInTheDocument();

    // Typing 'c' inside an input MUST NOT toggle Context Mode
    const input = screen.getByLabelText("search");
    await user.click(input);
    await user.keyboard("c");
    expect(screen.getByText("toggle:false")).toBeInTheDocument();

    // Pressing 'c' outside input toggles Context Mode ON
    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getByText("toggle:true")).toBeInTheDocument();
    expect(document.documentElement.dataset.contextMode).toBe("on");
    expect(screen.getByText("Blueprint insight")).toBeInTheDocument();
  });

  it("renders technical anchors distinctly and degrades cleanly under reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(
      <AnchoredText
        locale="id"
        segments={["Pakai ", { anchor: "AGENTS.md" }, " dan ", { anchor: "n8n" }]}
      />
    );
    expect(screen.getByText("AGENTS.md")).toHaveAttribute(
      "data-tech-anchor",
      "true"
    );
    expect(screen.getByText("n8n")).toHaveAttribute("data-tech-anchor", "true");
  });
});
