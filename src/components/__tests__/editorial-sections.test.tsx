import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { HeroSection } from "@/components/sections/hero-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { WhoAmISection } from "@/components/sections/who-am-i-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";

describe("Editorial sections", () => {
  it("renders balanced IT/Web/Automation identity and links.nadir.my.id in Hero", () => {
    render(
      <ContextModeProvider>
        <HeroSection locale="en" />
      </ContextModeProvider>
    );
    expect(screen.getByText(/Surabaya, ID/i)).toBeInTheDocument();
    expect(screen.getByText(/links\.nadir\.my\.id/i)).toBeInTheDocument();
  });

  it("renders 3 capabilities and reveals Field Proof lines in Context Mode", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <CapabilitiesSection locale="id" />
      </ContextModeProvider>
    );

    expect(screen.getByText(/IT Infrastructure & Field Ops/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bukti Lapangan/i)).not.toBeInTheDocument();

    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getAllByText(/Bukti Lapangan/i)).toHaveLength(3);
  });

  it("switches AI tabs and reveals honest real-world responsibilities in Experience Context Mode", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <WhoAmISection locale="id" />
      </ContextModeProvider>
    );
    expect(screen.getByText(/Brantas Abipraya/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tanggung Jawab Nyata/i)).not.toBeInTheDocument();

    await user.click(document.body);
    await user.keyboard("c");
    expect(screen.getAllByText(/Tanggung Jawab Nyata/i)).toHaveLength(5);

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
    expect(
      screen.getByRole("link", { name: /linkedin\.com\/in\/nadirnahdi/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /links\.nadir\.my\.id/i })
    ).toBeInTheDocument();
    expect(screen.queryByText(/whatsapp/i)).not.toBeInTheDocument();
  });
});
