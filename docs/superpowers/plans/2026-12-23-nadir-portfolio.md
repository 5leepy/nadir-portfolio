# Nadir Nahdi Portfolio (`nadir.my.id`) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify Nadir Nahdi's calm, bilingual (`ID ⇄ EN`), two-layer personal portfolio (`nadir.my.id`) featuring an editorial default surface, an opt-in `Context Mode` architect layer, an `Anchored Context Shift` bilingual transition, 6 privacy-safe system case studies, and pre-rendered `/` + `/en` SEO routes.

**Architecture:** Next.js App Router (SSG deployed on Vercel) with pre-rendered `/` (Indonesian default) and `/en` (English) routes sharing a single typed bilingual content model and client-side interactive shell (`@base-ui/react` primitives + `motion/react` + progressive `View Transitions API`). Visuals are strictly light-first Warm Editorial Paper (`#FAF9F6`) with a distinct Blueprint Slate layer (`#2F5D8A` / `#F2F6FA`) revealed only when `Context Mode` is toggled ON.

**Tech Stack:** Next.js 15+ (App Router), React 19, TypeScript, Tailwind CSS v4, `@base-ui/react`, `motion`, `@number-flow/react`, `lucide-react`, `sonner`, Vitest + `@testing-library/react`.

**Spec:** [2026-12-23-nadir-portfolio-design.md](file:///c:/Users/n4dee/repo/nadir-portfolio/docs/superpowers/specs/2026-12-23-nadir-portfolio-design.md)

---

## Global Constraints

- **Identity & SEO:** Anchor everywhere as *Nadir Nahdi — IT Systems, Automation & AI-Native Builder (Surabaya · tech.nadir.my.id · 5leepy)* to differentiate from the British filmmaker namesake.
- **Links & Contact:** Primary domain `https://nadir.my.id`, agency `https://tech.nadir.my.id` (NEVER `nahdi.tech`), logbook `https://5leepy.github.io`, GitHub `https://github.com/5leepy`, email `nadir.mnahdi@gmail.com` centralized in `src/lib/site-config.ts`. **Strictly NO WhatsApp or phone number links.**
- **Privacy Redaction:** No LAN/Tailscale IPs (`192.168.*`, `100.100.*`), no credentials, no client pricing/security exploits; printing client anonymized as *"Surabaya Printing Business"*; `Muara` generalized without private client names; `AntriCas` focused on PWA architecture without operator internals.
- **No AI Slop:** Zero purple/cyan gradients, zero 3D blobs/particles, zero scroll-jacking, zero bento-box clutter, and zero banned cliché words (`visionary`, `passionate`, `innovative`, `cutting-edge`, `delve`, `seamless`, `empower`).
- **Palette & Fonts:** Warm Editorial Paper (`#FAF9F6` bg, `#161614` ink, `#57564F` muted, `#E6E3DC` border, `#C2592B` terracotta accent); Context Mode (`#F2F6FA` note surface, `#2F5D8A` blueprint accent); `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Hosting:** Standard Vercel Next.js SSG (do NOT set `output: 'export'`).

## Review Focus

1. **Keyboard shortcut `C` inside text inputs:** Pressing `C` while typing in the `⌘K` search field (or any input/textarea) must NOT toggle `Context Mode` (tested in Task 3 & Task 4).
2. **Invalid `?project=` deep link:** Visiting `/?project=does-not-exist` must keep the drawer closed cleanly without throwing or rendering empty modal chrome (tested in Task 6).
3. **Bilingual switch without `View Transitions API` + query preservation:** Switching `ID ⇄ EN` when `document.startViewTransition` is undefined must still navigate cleanly and preserve `?project=<slug>` when a case study drawer is open (tested in Task 4).
4. **Privacy, domain & anti-slop regressions:** Content files must never contain `nahdi.tech`, `wa.me`, LAN/Tailscale IPs, or banned AI-slop clichés in either locale (tested in Task 2).
5. **Reduced motion compliance:** With `prefers-reduced-motion: reduce`, `AnchoredText` and `ContextNote` must skip blur/translate motion while preserving full readability and toggle state (tested in Task 3).

---

## File Structure Map

```text
nadir-portfolio/
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── vitest.config.ts
├── vitest.setup.ts
├── README.md
├── README.id.md
└── src/
    ├── lib/
    │   └── site-config.ts              # Centralized URLs, email, social handles
    ├── content/
    │   ├── types.ts                    # Locale, RichSegment, CaseStudy, SiteCopy types
    │   ├── copy.ts                     # Bilingual ID (casual-technical) & EN editorial copy + ContextNotes
    │   └── case-studies.ts             # 6 curated privacy-safe case studies (ID & EN)
    ├── components/
    │   ├── providers/
    │   │   └── context-mode-provider.tsx   # Context Mode state, html[data-context-mode], 'C' shortcut
    │   ├── anchored-text.tsx           # RichSegment renderer with Anchored Context Shift transition
    │   ├── context-note.tsx            # Blueprint-styled architect note shown when Context Mode is ON
    │   ├── top-bar.tsx                 # Wordmark, ID⇄EN switch, Context Mode switch, ⌘K trigger
    │   ├── command-palette.tsx         # Base UI Dialog command palette (⌘K / Ctrl+K)
    │   ├── diagrams/
    │   │   └── case-study-diagram.tsx  # 6 minimal inline SVG architecture/flow diagrams
    │   ├── case-study-drawer.tsx       # Base UI Dialog drawer synced with ?project=<slug> + NumberFlow
    │   ├── portfolio-page.tsx          # Composes full page for a given locale
    │   └── sections/
    │       ├── hero-section.tsx
    │       ├── who-am-i-section.tsx    # 4-step loop + Base UI 3-tab AI Principles + honest reflection
    │       ├── work-section.tsx        # 6 curated systems + GitHub experiments footer link
    │       └── ecosystem-section.tsx   # tech.nadir.my.id, 5leepy.github.io, copyable email + GitHub
    └── app/
        ├── globals.css                 # Tailwind v4 + editorial & blueprint CSS tokens + View Transitions
        ├── layout.tsx                  # Google Fonts, ContextModeProvider, Toaster, metadataBase
        ├── page.tsx                    # Pre-rendered Indonesian (/) + hreflang + JSON-LD Person
        ├── en/
        │   └── page.tsx                # Pre-rendered English (/en) + hreflang + JSON-LD Person
        ├── robots.ts
        └── sitemap.ts
```

---

### Task 1: Project Scaffold, Tooling, Design Tokens & Site Config

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`
- Create: `vitest.config.ts`, `vitest.setup.ts`
- Create: `src/lib/site-config.ts`
- Create: `src/app/globals.css`, `src/app/layout.tsx`
- Test: `src/lib/__tests__/site-config.test.ts`

**Interfaces:**
- Produces: `SITE_CONFIG` in `src/lib/site-config.ts` (`siteUrl`, `email`, `githubUrl`, `githubHandle`, `agencyUrl`, `logbookUrl`, `location`, `authorName`), CSS variables `--bg-paper`, `--ink-primary`, `--ink-muted`, `--border-hairline`, `--accent-terracotta`, `--bg-blueprint`, `--accent-blueprint`, and font CSS variables `--font-serif`, `--font-sans`, `--font-mono`.

- [ ] **Step 1: Initialize git repo and scaffold Next.js + TypeScript + Tailwind v4 dependencies**

Initialize git (`git init`), create `package.json` with dependencies (`next`, `react`, `react-dom`, `@base-ui/react`, `motion`, `@number-flow/react`, `lucide-react`, `sonner`) and devDependencies (`typescript`, `@types/react`, `@types/react-dom`, `@types/node`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `eslint`, `eslint-config-next`), and run `npm install`.

- [ ] **Step 2: Configure Next.js, TypeScript, PostCSS, and Vitest**

Create `next.config.ts` (standard Vercel SSG, NO `output: 'export'`), `tsconfig.json` (`@/*` → `./src/*`), `postcss.config.mjs` (`@tailwindcss/postcss`), `vitest.config.ts` (jsdom environment, `@` alias, `setupFiles: ['./vitest.setup.ts']`), `vitest.setup.ts` (`@testing-library/jest-dom/vitest`), and `.gitignore`.

- [ ] **Step 3: Write failing test for `SITE_CONFIG`**

```ts
// src/lib/__tests__/site-config.test.ts
import { describe, expect, it } from "vitest";
import { SITE_CONFIG } from "@/lib/site-config";

describe("SITE_CONFIG", () => {
  it("uses verified public domains and excludes WhatsApp and old agency domain", () => {
    expect(SITE_CONFIG.siteUrl).toBe("https://nadir.my.id");
    expect(SITE_CONFIG.agencyUrl).toBe("https://tech.nadir.my.id");
    expect(SITE_CONFIG.logbookUrl).toBe("https://5leepy.github.io");
    expect(SITE_CONFIG.githubUrl).toBe("https://github.com/5leepy");
    expect(SITE_CONFIG.email).toBe("nadir.mnahdi@gmail.com");
    const serialized = JSON.stringify(SITE_CONFIG).toLowerCase();
    expect(serialized).not.toContain("nahdi.tech");
    expect(serialized).not.toContain("wa.me");
    expect(serialized).not.toContain("whatsapp");
  });
});
```

- [ ] **Step 4: Run test to verify it fails**

Run: `npx vitest run src/lib/__tests__/site-config.test.ts`
Expected: FAIL (module `@/lib/site-config` not found).

- [ ] **Step 5: Implement `src/lib/site-config.ts`, `src/app/globals.css`, and `src/app/layout.tsx`**

- `src/lib/site-config.ts`: export `SITE_CONFIG` matching the test assertions and `authorName: "Nadir Nahdi"`, `githubHandle: "5leepy"`, `location: "Surabaya, Indonesia"`.
- `src/app/globals.css`: define `@import "tailwindcss";`, `@theme inline` mapping `--font-serif`, `--font-sans`, `--font-mono` and color tokens (`#FAF9F6`, `#161614`, `#57564F`, `#E6E3DC`, `#C2592B`, `#F2F6FA`, `#2F5D8A`), `[data-context-mode="on"]` subtle architectural dot-grid background tint, progressive `::view-transition-old(root)` / `::view-transition-new(root)` subtle crossfade (220ms), and `@media (prefers-reduced-motion: reduce)` disabling view-transition animation.
- `src/app/layout.tsx`: load `Instrument_Serif` (400, normal & italic), `Plus_Jakarta_Sans` (400–600), and `JetBrains_Mono` (400–500) via `next/font/google`, attach font CSS variables on `<html>`, wrap children in `<Toaster position="bottom-right" />` (and later `ContextModeProvider` in Task 3), set `metadataBase: new URL(SITE_CONFIG.siteUrl)`.

- [ ] **Step 6: Run test and TypeScript check**

Run: `npx vitest run src/lib/__tests__/site-config.test.ts` and `npx tsc --noEmit`
Expected: PASS, 0 TypeScript errors.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app, design tokens, vitest, and site config"
```

---

### Task 2: Bilingual Content Model, 6 Privacy-Safe Case Studies & Guardrail Tests

**Files:**
- Create: `src/content/types.ts`
- Create: `src/content/copy.ts`
- Create: `src/content/case-studies.ts`
- Test: `src/content/__tests__/content-guardrails.test.ts`

**Interfaces:**
- Produces:
  - `Locale = "id" | "en"`
  - `RichSegment = string | { anchor: string }`
  - `LocalizedText = Record<Locale, string>`
  - `LocalizedRichText = Record<Locale, RichSegment[]>`
  - `CaseStudySlug = "thinkbox" | "antricas" | "papafadhel" | "muara" | "printing-ops" | "field-tinkering"`
  - `CaseStudy` interface (`slug`, `category`, `title`, `summary`, `stackAnchors`, `metrics`, `problem`, `constraints`, `workflow`, `outcome`, `contextNote`, `diagramKey`, `liveUrl?`, `repoUrl?`)
  - `SITE_COPY: SiteCopy` in `src/content/copy.ts`
  - `CASE_STUDIES: readonly CaseStudy[]` and `getCaseStudyBySlug(slug: string | null | undefined): CaseStudy | undefined` in `src/content/case-studies.ts`

- [ ] **Step 1: Write failing guardrail & schema tests**

```ts
// src/content/__tests__/content-guardrails.test.ts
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
  });

  it("provides exactly 6 curated case studies with both ID and EN copy and valid lookup", () => {
    expect(CASE_STUDIES).toHaveLength(6);
    for (const item of CASE_STUDIES) {
      expect(item.title.id.length).toBeGreaterThan(3);
      expect(item.title.en.length).toBeGreaterThan(3);
      expect(item.problem.id.length).toBeGreaterThan(0);
      expect(item.problem.en.length).toBeGreaterThan(0);
      expect(getCaseStudyBySlug(item.slug)?.slug).toBe(item.slug);
    }
    expect(getCaseStudyBySlug("nonexistent")).toBeUndefined();
    expect(getCaseStudyBySlug(null)).toBeUndefined();
  });

  it("includes technical anchors in bilingual rich segments", () => {
    const heroAnchors = SITE_COPY.hero.headline.id.filter(
      (s) => typeof s !== "string"
    );
    expect(heroAnchors.length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/content/__tests__/content-guardrails.test.ts`
Expected: FAIL (modules not found).

- [ ] **Step 3: Create `src/content/types.ts`, `src/content/copy.ts`, and `src/content/case-studies.ts`**

- Author authentic, grounded bilingual copy based on the verified Obsidian notes (`Who Am I (AI Responses)`) and spec:
  - Indonesian (`id`) keeps Nadir's natural casual-technical tone (English technical terms wrapped as `{ anchor: "n8n" }`, `{ anchor: "Docker" }`, `{ anchor: "AGENTS.md" }`, `{ anchor: "GoWA" }`, `{ anchor: "PWA" }`, `{ anchor: "Antigravity" }`, `{ anchor: "AI workflow" }`, etc.).
  - English (`en`) is concise, direct, and non-corporate.
  - `SITE_COPY.whoAmI.aiTabs` includes the 3 tabs from spec: (1) *Context > Prompt Templates* (with the real AdGuard Home *"kalo shopee error bisa ngamuk istriku"* comparison), (2) *Agent Skills & Guardrails* (`AGENTS.md`, `thinkbox-deploy`, RFC 2119 CI boundaries), (3) *Knowing When NOT to Use AI* (deterministic zero-token `GoWA` stock ops & pausing ideas after research).
  - `CASE_STUDIES` includes all 6 curated systems with real metrics (`16 GB`, `20+`, `205 Mbps`, `0` LLM tokens, `4-tier`, etc.) and privacy-safe redaction.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/content/__tests__/content-guardrails.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/content
git commit -m "feat: add bilingual content model, 6 curated case studies, and guardrail tests"
```

---

### Task 3: Core Interactive Primitives (`ContextModeProvider`, `AnchoredText`, `ContextNote`)

**Files:**
- Create: `src/components/providers/context-mode-provider.tsx`
- Create: `src/components/anchored-text.tsx`
- Create: `src/components/context-note.tsx`
- Modify: `src/app/layout.tsx` (wrap children in `ContextModeProvider`)
- Test: `src/components/__tests__/core-primitives.test.tsx`

**Interfaces:**
- Consumes: `Locale`, `RichSegment` from `@/content/types`
- Produces:
  - `ContextModeProvider({ children })` and `useContextMode(): { enabled: boolean; toggle: () => void; setEnabled: (v: boolean) => void }`
  - `AnchoredText({ segments, locale, className? }: { segments: RichSegment[]; locale: Locale; className?: string })`
  - `ContextNote({ label, children, className? }: { label: string; children: React.ReactNode; className?: string })`

- [ ] **Step 1: Write failing tests covering Context Mode toggle, `C` shortcut input guard, `AnchoredText` anchors, and reduced motion**

```tsx
// src/components/__tests__/core-primitives.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider, useContextMode } from "@/components/providers/context-mode-provider";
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
    expect(screen.getByText("AGENTS.md")).toHaveAttribute("data-tech-anchor", "true");
    expect(screen.getByText("n8n")).toHaveAttribute("data-tech-anchor", "true");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/__tests__/core-primitives.test.tsx`
Expected: FAIL (modules not found).

- [ ] **Step 3: Implement `ContextModeProvider`, `AnchoredText`, `ContextNote`, and wire provider in `src/app/layout.tsx`**

- `context-mode-provider.tsx`: default `enabled = false`, sync `document.documentElement.dataset.contextMode = enabled ? "on" : "off"`, listen for `keydown` `"c"`/`"C"` only when `!e.metaKey && !e.ctrlKey && !e.altKey` and target is NOT `INPUT`, `TEXTAREA`, `SELECT`, or `isContentEditable`.
- `anchored-text.tsx`: use `motion.span` from `motion/react` with `useReducedMotion()`. On `locale` change, prose segments run crisp 220ms blur-morph (`opacity: 0 → 1`, `filter: blur(3px) → blur(0px)`, `y: 3 → 0`) when motion is allowed, while `{ anchor }` tokens render with `data-tech-anchor="true"`, `font-mono`, and a subtle terracotta underline/tint pulse without blurring or shifting.
- `context-note.tsx`: reads `useContextMode()`, renders `<AnimatePresence>` + `motion.aside` (blueprint surface `#F2F6FA`, `#2F5D8A` 2px left border, `font-mono` label + text) only when `enabled` is true.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/__tests__/core-primitives.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components src/app/layout.tsx
git commit -m "feat: add ContextModeProvider, AnchoredText, and ContextNote primitives"
```

---

### Task 4: Top Navigation Bar (`ID ⇄ EN` + `Context Mode`) & `⌘K` Command Palette

**Files:**
- Create: `src/components/top-bar.tsx`
- Create: `src/components/command-palette.tsx`
- Test: `src/components/__tests__/navigation.test.tsx`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `SITE_COPY`, `CASE_STUDIES`, `useContextMode`
- Produces:
  - `TopBar({ locale, onOpenPalette }: { locale: Locale; onOpenPalette: () => void })`
  - `CommandPalette({ locale, open, onOpenChange, onSelectProject }: { locale: Locale; open: boolean; onOpenChange: (open: boolean) => void; onSelectProject: (slug: CaseStudySlug) => void })`

- [ ] **Step 1: Write failing tests for language switch (query preservation & fallback without View Transitions) and Command Palette (`⌘K`)**

```tsx
// src/components/__tests__/navigation.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { TopBar } from "@/components/top-bar";
import { CommandPalette } from "@/components/command-palette";

const pushMock = vi.fn();
let currentSearch = "project=thinkbox";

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

  it("filters case studies in CommandPalette and invokes onSelectProject", async () => {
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

    const search = screen.getByRole("textbox");
    await user.type(search, "padel");
    await user.click(screen.getByText(/PAPAFADHEL/i));
    expect(onSelect).toHaveBeenCalledWith("papafadhel");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/__tests__/navigation.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `src/components/top-bar.tsx` and `src/components/command-palette.tsx`**

- `top-bar.tsx`: sticky translucent Warm Paper header with hairline bottom border; `Nadir Nahdi` link; `ID` / `EN` segmented buttons with `motion` `layoutId="locale-pill"` — clicking switches `/` ↔ `/en`, appends `?project=<slug>` if present, and wraps `router.push(...)` inside `document.startViewTransition` when available (and not reduced motion); `@base-ui/react/switch` for `Context Mode` with clear label; `⌘K` button.
- `command-palette.tsx`: built with `@base-ui/react/dialog`; registers global `⌘K` / `Ctrl+K` listener; live filters sections, 6 case studies, quick actions (`Switch Language`, `Toggle Context Mode`, `Copy Email`), and external links (`tech.nadir.my.id`, `5leepy.github.io`, GitHub).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/__tests__/navigation.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/top-bar.tsx src/components/command-palette.tsx src/components/__tests__/navigation.test.tsx
git commit -m "feat: add TopBar with bilingual View Transition switch and Base UI CommandPalette"
```

---

### Task 5: Editorial Sections (`HeroSection`, `WhoAmISection`, `EcosystemSection`)

**Files:**
- Create: `src/components/sections/hero-section.tsx`
- Create: `src/components/sections/who-am-i-section.tsx`
- Create: `src/components/sections/ecosystem-section.tsx`
- Test: `src/components/__tests__/editorial-sections.test.tsx`

**Interfaces:**
- Consumes: `SITE_CONFIG`, `SITE_COPY`, `AnchoredText`, `ContextNote`
- Produces:
  - `HeroSection({ locale }: { locale: Locale })`
  - `WhoAmISection({ locale }: { locale: Locale })`
  - `EcosystemSection({ locale }: { locale: Locale })`

- [ ] **Step 1: Write failing tests for Hero positioning, 3-tab AI Principles switcher, and copy-email feedback**

```tsx
// src/components/__tests__/editorial-sections.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { HeroSection } from "@/components/sections/hero-section";
import { WhoAmISection } from "@/components/sections/who-am-i-section";
import { EcosystemSection } from "@/components/sections/ecosystem-section";

describe("Editorial sections", () => {
  it("renders Nadir's Surabaya AI-native identity in Hero", () => {
    render(
      <ContextModeProvider>
        <HeroSection locale="en" />
      </ContextModeProvider>
    );
    expect(screen.getByText(/Surabaya/i)).toBeInTheDocument();
  });

  it("switches between all 3 AI principle tabs in WhoAmISection", async () => {
    const user = userEvent.setup();
    render(
      <ContextModeProvider>
        <WhoAmISection locale="id" />
      </ContextModeProvider>
    );
    const noAiTab = screen.getByRole("tab", { name: /Kapan Tidak Pakai AI/i });
    await user.click(noAiTab);
    expect(noAiTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText(/GoWA/i)).toBeInTheDocument();
  });

  it("copies email in EcosystemSection without exposing WhatsApp", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const user = userEvent.setup();

    render(
      <ContextModeProvider>
        <EcosystemSection locale="id" />
      </ContextModeProvider>
    );

    await user.click(screen.getByRole("button", { name: /nadir\.mnahdi@gmail\.com/i }));
    expect(writeText).toHaveBeenCalledWith("nadir.mnahdi@gmail.com");
    expect(screen.queryByText(/whatsapp/i)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/__tests__/editorial-sections.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `HeroSection`, `WhoAmISection`, and `EcosystemSection`**

- `hero-section.tsx`: generous vertical breathing room, eyebrow (`Surabaya, ID · IT Systems, Automation & AI-Native Builder`), `Instrument Serif` headline using `<AnchoredText>`, 2-sentence grounded subcopy, restrained links (`#work`, `tech.nadir.my.id`, `5leepy.github.io`), subtle one-line hint for `Context Mode` (`C`), and Hero `<ContextNote>`.
- `who-am-i-section.tsx`: 4-step horizontal strip (*Friksi Lapangan → Cek Constraint → Sparring Kritis bareng AI → Jalan & Kepakai*), calm 3-tab switcher built with `@base-ui/react/tabs` (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) + `motion` `layoutId` active indicator, honest 1-paragraph reflection, and section `<ContextNote>`.
- `ecosystem-section.tsx`: 3-column hairline strip linking `tech.nadir.my.id`, `5leepy.github.io`, and Direct Contact (copyable email button triggering `toast.success(...)` via `sonner` + GitHub `@5leepy` link), plus minimal footer.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/__tests__/editorial-sections.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections src/components/__tests__/editorial-sections.test.tsx
git commit -m "feat: add Hero, WhoAmI (3-tab AI principles), and Ecosystem sections"
```

---

### Task 6: Selected Work, Inline SVG Diagrams & Deep-Linkable `CaseStudyDrawer`

**Files:**
- Create: `src/components/diagrams/case-study-diagram.tsx`
- Create: `src/components/case-study-drawer.tsx`
- Create: `src/components/sections/work-section.tsx`
- Test: `src/components/__tests__/work-and-drawer.test.tsx`

**Interfaces:**
- Consumes: `CASE_STUDIES`, `getCaseStudyBySlug`, `CaseStudySlug`, `AnchoredText`, `ContextNote`, `@number-flow/react`
- Produces:
  - `CaseStudyDiagram({ diagramKey }: { diagramKey: CaseStudySlug })`
  - `CaseStudyDrawer({ locale, study, onClose }: { locale: Locale; study: CaseStudy | undefined; onClose: () => void })`
  - `WorkSection({ locale, onSelectProject }: { locale: Locale; onSelectProject: (slug: CaseStudySlug) => void })`

- [ ] **Step 1: Write failing tests for Work list, Drawer open/close, and invalid `?project=` graceful handling**

```tsx
// src/components/__tests__/work-and-drawer.test.tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContextModeProvider } from "@/components/providers/context-mode-provider";
import { WorkSection } from "@/components/sections/work-section";
import { CaseStudyDrawer } from "@/components/case-study-drawer";
import { getCaseStudyBySlug } from "@/content/case-studies";

describe("WorkSection & CaseStudyDrawer", () => {
  it("lists all 6 curated systems and selects a project on click", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ContextModeProvider>
        <WorkSection locale="id" onSelectProject={onSelect} />
      </ContextModeProvider>
    );

    await user.click(screen.getByRole("button", { name: /Thinkbox/i }));
    expect(onSelect).toHaveBeenCalledWith("thinkbox");
  });

  it("renders nothing when study is undefined (invalid ?project slug) and renders structured sections when valid", () => {
    const { rerender } = render(
      <ContextModeProvider>
        <CaseStudyDrawer locale="id" study={undefined} onClose={vi.fn()} />
      </ContextModeProvider>
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    rerender(
      <ContextModeProvider>
        <CaseStudyDrawer
          locale="id"
          study={getCaseStudyBySlug("thinkbox")}
          onClose={vi.fn()}
        />
      </ContextModeProvider>
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/Thinkbox/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/components/__tests__/work-and-drawer.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `CaseStudyDiagram`, `CaseStudyDrawer`, and `WorkSection`**

- `case-study-diagram.tsx`: 6 crisp, minimal inline SVG architectural flow diagrams (1px hairline strokes in `#161614` / `#57564F` + subtle `#C2592B` or `#2F5D8A` accent nodes) visualizing each system cleanly without clutter.
- `case-study-drawer.tsx`: `@base-ui/react/dialog` right-side sheet (bottom sheet on mobile) displaying Category, Title, numeric specs rendered with `@number-flow/react`, `CaseStudyDiagram`, 4 structured blocks (*Problem*, *Constraints*, *AI / System Workflow*, *Outcome*), `<ContextNote>`, and safe optional external links (`liveUrl` / `repoUrl`).
- `work-section.tsx`: calm hairline-separated list of the 6 curated systems (numbered `01`–`06` in `JetBrains Mono`, category, title, 1-sentence problem/outcome, stack anchors) + subtle footer link to GitHub experiments (`ANOMALI v2`, `ShippyLabel`, `MI-App`, `Kalkulator HPP`).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/components/__tests__/work-and-drawer.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/diagrams src/components/case-study-drawer.tsx src/components/sections/work-section.tsx src/components/__tests__/work-and-drawer.test.tsx
git commit -m "feat: add curated WorkSection, inline SVG diagrams, and CaseStudyDrawer"
```

---

### Task 7: Bilingual Pages (`/` & `/en`), SEO/JSON-LD, Bilingual GitHub README & Full Verification

**Files:**
- Create: `src/components/portfolio-page.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/en/page.tsx`
- Create: `src/app/robots.ts`
- Create: `src/app/sitemap.ts`
- Create: `README.md`, `README.id.md`
- Test: `src/app/__tests__/seo-metadata.test.ts`

**Interfaces:**
- Consumes: `TopBar`, `HeroSection`, `WhoAmISection`, `WorkSection`, `EcosystemSection`, `CaseStudyDrawer`, `CommandPalette`, `getCaseStudyBySlug`, `SITE_CONFIG`
- Produces: Pre-rendered `/` (ID) and `/en` (EN) App Router pages with `hreflang`, OpenGraph metadata, `Person` JSON-LD, `robots.ts`, `sitemap.ts`, and public GitHub READMEs.

- [ ] **Step 1: Write failing SEO metadata & sitemap tests**

```ts
// src/app/__tests__/seo-metadata.test.ts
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/app/__tests__/seo-metadata.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `PortfolioPage`, `src/app/page.tsx`, `src/app/en/page.tsx`, `robots.ts`, `sitemap.ts`, `README.md`, and `README.id.md`**

- `portfolio-page.tsx`: client shell wrapped in `<Suspense>` for `useSearchParams()` — syncs active drawer slug with `?project=<slug>` via `router.replace` (scroll: false), wires `TopBar`, `CommandPalette`, `CaseStudyDrawer`, and all 4 sections.
- `src/app/page.tsx` & `src/app/en/page.tsx`: export locale-specific `metadata` (`title`, `description`, `alternates.canonical`, `alternates.languages`, `openGraph`) and inject a clean JSON-LD `Person` script (`name: "Nadir Nahdi"`, `alternateName: "5leepy"`, `jobTitle: "IT Systems, Automation & AI-Native Builder"`, `address: Surabaya, Indonesia`, `sameAs: [github, logbook, agency]`).
- `README.md` (English with top switcher link to `README.id.md`) & `README.id.md` (Indonesian with top switcher link to `README.md`) documenting architecture, `Context Mode`, `Anchored Context Shift`, local run commands, and Vercel + Cloudflare `nadir.my.id` deployment checklist.

- [ ] **Step 4: Run full test suite, typecheck, and production build**

Run via `context-mode` MCP (`ctx_execute`):
- `npx vitest run`
- `npx tsc --noEmit`
- `npm run build`
Expected: All tests PASS, 0 TypeScript errors, Next.js build succeeds with `/` and `/en` prerendered as static routes.

- [ ] **Step 5: Visual & interactive verification in browser (`browser` subagent)**

Start local production server (`npm run start`), then delegate to the `browser` subagent (`Model: "flash"`) to inspect:
- Desktop (`1440×900`) and Mobile (`375×812`) screenshots on `/` and `/en`
- Toggle `ID ⇄ EN` (verify smooth transition and text update)
- Toggle `Context Mode` ON/OFF (verify blueprint annotations expand cleanly without layout breakage)
- Open a Case Study Drawer (e.g. `Thinkbox`) and `⌘K` Command Palette (verify clean rendering, zero console errors, zero overflow).

- [ ] **Step 6: Final commit & Cloudflare DNS launch checklist**

```bash
git add -A
git commit -m "feat: add bilingual routes, SEO metadata, sitemap, and bilingual README"
```
Deliver exact Vercel + Cloudflare DNS instructions (`A` / `CNAME` record for `nadir.my.id`) to Nadir so he can flip DNS live when ready.
