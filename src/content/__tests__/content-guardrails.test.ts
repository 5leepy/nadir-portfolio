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

describe("Content guardrails (privacy, domain, anti-slop)", () => {
  const fullPayload = JSON.stringify({ SITE_COPY, CASE_STUDIES });
  const lowerPayload = fullPayload.toLowerCase();

  it("contains zero banned AI-slop clichés", () => {
    for (const word of BANNED_SLOP) {
      expect(lowerPayload).not.toContain(word);
    }
  });

  it("contains zero private IPs, WhatsApp links, or wrong agency domain", () => {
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
  });

  it("provides exactly 6 curated case studies with both ID and EN copy, humanVsAi, and valid lookup", () => {
    expect(CASE_STUDIES).toHaveLength(6);
    for (const item of CASE_STUDIES) {
      expect(item.title.id.length).toBeGreaterThan(3);
      expect(item.title.en.length).toBeGreaterThan(3);
      expect(item.problem.id.length).toBeGreaterThan(0);
      expect(item.problem.en.length).toBeGreaterThan(0);
      expect(item.humanVsAi.human.id.length).toBeGreaterThan(5);
      expect(item.humanVsAi.ai.en.length).toBeGreaterThan(5);
      expect(getCaseStudyBySlug(item.slug)?.slug).toBe(item.slug);
    }
    expect(getCaseStudyBySlug("nonexistent")).toBeUndefined();
    expect(getCaseStudyBySlug(null)).toBeUndefined();
  });

  it("includes LinkedIn trajectory milestones and certifications without CV fluff", () => {
    expect(SITE_COPY.whoAmI.trajectory).toHaveLength(5);
    expect(SITE_COPY.whoAmI.certifications.length).toBeGreaterThanOrEqual(4);
    for (const step of SITE_COPY.whoAmI.trajectory) {
      expect(step.aiTakeaway.id.length).toBeGreaterThan(5);
      expect(step.aiTakeaway.en.length).toBeGreaterThan(5);
    }
  });

  it("includes technical anchors in bilingual rich segments", () => {
    const heroAnchors = SITE_COPY.hero.headline.id.filter(
      (s) => typeof s !== "string"
    );
    expect(heroAnchors.length).toBeGreaterThan(0);
  });
});
