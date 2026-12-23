import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { TopBar } from "@/components/top-bar";
import { CommandPalette } from "@/components/command-palette";

const pushMock = vi.fn();
const currentSearch = "project=thinkbox";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
  useSearchParams: () => new URLSearchParams(currentSearch),
}));

describe("TopBar & CommandPalette", () => {
  it("switches ID to EN cleanly without startViewTransition and preserves ?project param", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <TopBar locale="id" onOpenPalette={vi.fn()} />
      </ContextModeProvider>
    );

    await user.click(screen.getByRole("button", { name: /^EN$/i }));
    expect(pushMock).toHaveBeenCalledWith("/en?project=thinkbox");
  });

  it("filters case studies and includes links.nadir.my.id in CommandPalette", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ContextModeProvider>
        <CommandPalette
          locale="id"
          open={true}
          onOpenChange={vi.fn()}
          onSelectProject={onSelect}
        />
      </ContextModeProvider>
    );

    expect(screen.getByText(/links\.nadir\.my\.id/i)).toBeInTheDocument();
    const search = screen.getByRole("textbox");
    await user.type(search, "padel");
    await user.click(screen.getByText(/PAPAFADHEL/i));
    expect(onSelect).toHaveBeenCalledWith("papafadhel");
  });
});
