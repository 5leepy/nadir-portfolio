import { describe, expect, it } from "vitest";
import { SITE_CONFIG } from "@/lib/site-config";

describe("SITE_CONFIG", () => {
  it("uses verified public domains and excludes WhatsApp and old agency domain", () => {
    expect(SITE_CONFIG.siteUrl).toBe("https://nadir.my.id");
    expect(SITE_CONFIG.agencyUrl).toBe("https://tech.nadir.my.id");
    expect(SITE_CONFIG.linksUrl).toBe("https://links.nadir.my.id");
    expect(SITE_CONFIG.linkedinUrl).toBe("https://www.linkedin.com/in/nadirnahdi");
    expect(SITE_CONFIG.logbookUrl).toBe("https://5leepy.github.io");
    expect(SITE_CONFIG.githubUrl).toBe("https://github.com/5leepy");
    expect(SITE_CONFIG.email).toBe("nadir.mnahdi@gmail.com");
    const serialized = JSON.stringify(SITE_CONFIG).toLowerCase();
    expect(serialized).not.toContain("nahdi.tech");
    expect(serialized).not.toContain("wa.me");
    expect(serialized).not.toContain("whatsapp");
  });
});
