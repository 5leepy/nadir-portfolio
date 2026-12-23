import { describe, expect, it } from "vitest";
import { metadata as idMeta } from "@/app/page";
import { metadata as enMeta } from "@/app/en/page";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";

function resolveTitle(title: unknown): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title) {
    return String((title as { absolute: string }).absolute);
  }
  return String(title);
}

describe("Bilingual SEO metadata, sitemap, robots, and llms.txt", () => {
  it("exports distinct ID and EN titles with hreflang alternates and OG images", () => {
    const idTitle = resolveTitle(idMeta.title);
    const enTitle = resolveTitle(enMeta.title);
    expect(idTitle).toContain("Nadir Nahdi");
    expect(enTitle).toContain("Nadir Nahdi");
    expect(idTitle).not.toBe(enTitle);
    expect(enTitle.length).toBeLessThanOrEqual(65);
    expect(enMeta.openGraph?.images).toBeTruthy();
    expect(enMeta.twitter?.images).toBeTruthy();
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
