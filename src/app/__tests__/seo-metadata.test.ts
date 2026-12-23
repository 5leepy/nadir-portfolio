import { describe, expect, it } from "vitest";
import { metadata as idMeta } from "@/app/page";
import { metadata as enMeta } from "@/app/en/page";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("Bilingual SEO metadata, sitemap, and robots", () => {
  it("exports distinct ID and EN titles with hreflang alternates", () => {
    expect(String(idMeta.title)).toContain("Nadir Nahdi");
    expect(String(enMeta.title)).toContain("Nadir Nahdi");
    expect(idMeta.title).not.toBe(enMeta.title);
    expect(idMeta.alternates?.languages).toMatchObject({
      id: "https://nadir.my.id",
      en: "https://nadir.my.id/en",
    });
  });

  it("includes both / and /en in sitemap and points robots to sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://nadir.my.id");
    expect(urls).toContain("https://nadir.my.id/en");
    expect(robots().sitemap).toBe("https://nadir.my.id/sitemap.xml");
  });
});
