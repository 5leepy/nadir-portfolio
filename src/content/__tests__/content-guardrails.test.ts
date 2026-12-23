import { describe, expect, it } from "vitest";
import { SITE_COPY } from "@/content/copy";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/case-studies";

const BANNED_SLOP = [
  "visionary",
  "passionate",
  "innovative",
  "cutting-edge",
  "delve",
  "seamless",
  "empower",
];

describe("Content guardrails (privacy, domain, anti-slop, zero meta)", () => {
  const fullPayload = JSON.stringify({ SITE_COPY, CASE_STUDIES });
  const lowerPayload = fullPayload.toLowerCase();

  it("contains zero banned AI-slop clichés", () => {
    for (const word of BANNED_SLOP) {
      expect(lowerPayload).not.toContain(word);
    }
  });

  it("contains zero private IPs, phone numbers, home address, dead demos, or meta website footnotes", () => {
    expect(lowerPayload).not.toContain("192.168.");
    expect(lowerPayload).not.toContain("100.100.");
    expect(lowerPayload).not.toContain("nahdi.tech");
    expect(lowerPayload).not.toContain("wa.me");
    expect(lowerPayload).not.toContain("indah grafika");
    expect(lowerPayload).not.toContain("0821");
    expect(lowerPayload).not.toContain("62821");
    expect(lowerPayload).not.toContain("trowani");
    expect(lowerPayload).not.toContain("krembangan");
    expect(lowerPayload).not.toContain("filmmaker");
    expect(lowerPayload).not.toContain("antrian-greensm.vercel.app");
    expect(lowerPayload).not.toContain("open to work");
    expect(lowerPayload).not.toContain("how this site is built");
    expect(lowerPayload).not.toContain("ui & voice decision");
    expect(lowerPayload).not.toContain("zero-backend v1");
  });

  it("provides 7 curated case studies including Al Hijaz Carpet, removes dead AntriCas demo, and validates behindTheWork", () => {
    expect(CASE_STUDIES).toHaveLength(7);
    for (const item of CASE_STUDIES) {
      expect(item.domains.length).toBeGreaterThan(0);
      expect(item.title.id.length).toBeGreaterThan(3);
      expect(item.title.en.length).toBeGreaterThan(3);
      expect(item.behindTheWork.myRole.id.length).toBeGreaterThan(5);
      expect(item.behindTheWork.tradeOff.en.length).toBeGreaterThan(5);
      expect(getCaseStudyBySlug(item.slug)?.slug).toBe(item.slug);
    }
    expect(getCaseStudyBySlug("alhijaz")?.liveUrl).toBe(
      "https://tech.nadir.my.id/studi-kasus/alhijaz-carpet"
    );
    expect(getCaseStudyBySlug("antricas")?.liveUrl).toBeUndefined();
    expect(getCaseStudyBySlug("nonexistent")).toBeUndefined();
    expect(getCaseStudyBySlug(null)).toBeUndefined();
  });

  it("includes 3 balanced capabilities, 5 real work milestones, and 4 certifications", () => {
    expect(SITE_COPY.capabilities.items).toHaveLength(3);
    expect(SITE_COPY.whoAmI.trajectory).toHaveLength(5);
    expect(SITE_COPY.whoAmI.certifications.length).toBeGreaterThanOrEqual(4);
    for (const step of SITE_COPY.whoAmI.trajectory) {
      expect(step.realImpact.id.length).toBeGreaterThan(5);
      expect(step.realImpact.en.length).toBeGreaterThan(5);
    }
  });

  it("includes technical anchors in bilingual hero segments", () => {
    const heroAnchors = SITE_COPY.hero.headline.id.filter(
      (s) => typeof s !== "string"
    );
    expect(heroAnchors.length).toBeGreaterThan(0);
  });
});
