import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { HeroSection } from "@/components/sections/hero-section";
import { WhoAmISection } from "@/components/sections/who-am-i-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";

describe("Editorial sections", () => {
  it("renders Nadir's Surabaya AI-native identity and links.nadir.my.id in Hero", () => {
    render(
      <ContextModeProvider>
        <HeroSection locale="en" />
      </ContextModeProvider>
    );
    expect(screen.getByText(/Surabaya, ID/i)).toBeInTheDocument();
    expect(screen.getByText(/links\.nadir\.my\.id/i)).toBeInTheDocument();
  });

  it("switches between all 3 AI principle tabs and reveals trajectory X-Ray notes in Context Mode", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <WhoAmISection locale="id" />
      </ContextModeProvider>
    );
    expect(screen.getByText(/Brantas Abipraya/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bekal di AI Workflow/i)).not.toBeInTheDocument();

    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getAllByText(/Bekal di AI Workflow/i)).toHaveLength(5);

    const noAiTab = screen.getByRole("tab", { name: /Kapan Tidak Pakai AI/i });
    await user.click(noAiTab);
    expect(noAiTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/GoWA/i).length).toBeGreaterThan(0);
  });

  it("copies email and links LinkedIn + links.nadir.my.id in EcosystemSection without exposing WhatsApp", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(
      <ContextModeProvider>
        <EcosystemSection locale="id" />
      </ContextModeProvider>
    );

    await user.click(
      screen.getByRole("button", { name: /nadir\.mnahdi@gmail\.com/i })
    );
    expect(writeText).toHaveBeenCalledWith("nadir.mnahdi@gmail.com");
    expect(screen.getByText(/linkedin\.com\/in\/nadirnahdi/i)).toBeInTheDocument();
    expect(screen.getByText(/links\.nadir\.my\.id/i)).toBeInTheDocument();
    expect(screen.queryByText(/whatsapp/i)).not.toBeInTheDocument();
  });
});
