import { describe, expect, it } from "vitest";
import { metadata as idMeta } from "@/app/page";
import { metadata as enMeta } from "@/app/en/page";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";

describe("Bilingual SEO metadata, sitemap, robots, and llms.txt", () => {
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

  it("serves privacy-safe AI search llms.txt with key entities and zero private data", async () => {
    const res = getLlmsTxt();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/plain");
    const text = await res.text();
    expect(text).toContain("Nadir Nahdi");
    expect(text).toContain("Surabaya");
    expect(text).toContain("Al Hijaz Carpet");
    expect(text).toContain("tech.nadir.my.id");
    const lower = text.toLowerCase();
    expect(lower).not.toContain("0821");
    expect(lower).not.toContain("trowani");
    expect(lower).not.toContain("192.168.");
    expect(lower).not.toContain("nahdi.tech");
  });
});
