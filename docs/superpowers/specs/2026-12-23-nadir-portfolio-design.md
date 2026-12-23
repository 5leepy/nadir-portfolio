# Nadir Nahdi Portfolio — Design Document

**Date:** 2026-12-23  
**Project:** `nadir-portfolio` (Personal Hub for `nadir.my.id`)  
**Owner:** Nadir Nahdi (Surabaya, Indonesia — `5leepy` / Nahdi Tech Solutions)  
**Status:** Approved (2026-12-23)

---

## 1. Intent & The Why

Build a personal portfolio for **Nadir Nahdi** that answers two things honestly and memorably:
1. **Who Nadir is** — an **IT Systems, Automation & AI-Native Builder** from Surabaya whose credibility comes from solving real operational friction (EV fleet queues, 24/7 recycled-ThinkPad homelab, WhatsApp automation, MUA business ops, community padel matchmaking, hardware/network tinkering) rather than a tidy academic path.
2. **How Nadir really uses AI** — not generic prompt templates or hype, but **context engineering** (`AGENTS.md`, custom `SKILL.md`, CI-enforced guardrails), **critical sparring** (anti-yes-man, read-only before coding, cross-AI critique), **pragmatic workflow automation** (n8n, GoWA, local AI / open-weight models on VPS), and **knowing when NOT to use AI** (deterministic zero-token tools when reliability and zero cost win).

**SEO & Identity Differentiation:** There is a well-known British filmmaker also named Nadir Nahdi. The hero, metadata, and structured copy must immediately anchor this site as **Nadir Nahdi — IT Systems, Automation & AI-Native Builder (Surabaya · tech.nadir.my.id · 5leepy)**.

---

## 2. Goals, Non-Goals & Anti-Goals ("No AI Slop")

### Goals
- **Calm, informative, zero-noise surface:** A visitor (business client or engineer) can understand who Nadir is and what he builds in 30 seconds without visual fatigue.
- **Intentional "oh wow" craft:** Memorable interactions live *where the user chooses to engage* — specifically the bilingual `ID ⇄ EN` transition, the `Context Mode` architect layer, and clean case-study deep dives.
- **Authentic bilingual voice (`ID ⇄ EN`):**
  - Indonesian copy uses Nadir's natural **casual-technical voice** — conversational Indonesian where technical terms (`n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`, `VPS`, `workflow`, `constraint`) stay in English.
  - English copy is crisp, grounded, and non-corporate.
- **Privacy-safe curation:** Showcase real systems without leaking client names, pricing, internal LAN/Tailscale IPs, or security/operational vulnerabilities.

### Non-Goals (v1)
- No live LLM chatbot / backend API key requirement in v1 (keep v1 100% static/client-side, zero API cost, zero rate-limit maintenance; architecture stays clean if a live endpoint is ever added later).
- No full CMS or blog engine (the technical logbook stays on `5leepy.github.io`; agency services stay on `tech.nadir.my.id`).
- No exhaustive dump of all 57 GitHub repos (curate 6 strong cross-domain systems + optional collapsible archive link).
- No WhatsApp number or personal phone link exposed on the site.
- **Separate follow-up project (Phase 2, after v1 ships):** Auditing all GitHub repos, archiving clutter, and upgrading key repositories with bilingual (ID/EN) READMEs.

### Anti-Goals (Strict "No AI Slop" Rules)
- **No generic AI/SaaS tropes:** No purple/cyan neon gradients, no glowing glassmorphism orbs, no floating 3D Spline blobs, no fake live counters, no crowded bento grids.
- **No noisy motion:** No scroll-jacking, no gratuitous parallax, no animations fighting for attention while reading.
- **No cliché copy:** Ban words like *"visionary"*, *"passionate"*, *"innovative"*, *"cutting-edge"*, *"delve"*, *"seamless"*, *"empower"*. Every claim must tie to a concrete system or real constraint.

---

## 3. Approaches Considered

| Approach | Summary | Trade-offs | Verdict |
| :--- | :--- | :--- | :--- |
| **1. Quiet Field Manual** | Clean editorial monograph + 1 interactive 3-tab AI workflow comparison + expandable project list. | Very calm and readable, but lacks a single signature mechanic that unifies the whole page around "context". | Borrowed its typography restraint and *Anchored Context Shift* bilingual transition. |
| **2. Two-Layer Quiet Portfolio** | Ultra-clean, quiet editorial surface by default + a single top-bar **`Context Mode`** switch that reveals architectural/AI-workflow annotations in-place across the page, paired with the **`ID ⇄ EN`** Anchored Context Shift transition. | Keeps default view 100% calm for non-technical visitors while letting curious/technical visitors peel back the "how it's built & how AI was used" layer. Risk: visitors might miss `Context Mode` if the hint is invisible (mitigated by a subtle, tasteful one-line cue). | **Selected** |
| **3. Calm System Map** | Interactive node diagram mapping Antigravity ↔ Thinkbox Homelab ↔ Live Products as the page centerpiece. | Great 5-second overview on desktop, but cramped on mobile and risks looking like a busy dashboard. | Dropped as centerpiece; simplified to a clean text/diagram block inside the Homelab case study. |

---

## 4. Information Architecture & Core Features

Single-page personal hub (with deep-linkable case study drawer/modal via URL hash or query param so individual projects can be shared) structured in **4 calm sections**:

### Top Navigation Bar (Sticky, minimal, single hairline border)
- Left: `Nadir Nahdi` (wordmark)
- Right:
  - **`ID ⇄ EN` Toggle** — Segmented pill switch with `motion` `layoutId` indicator.
  - **`Context Mode` Switch** — `OFF` by default. Toggling `ON` shifts the page into Architect/Context View (subtle hairline blueprint grid/tint + inline/margin `font-mono` annotations).
  - **`⌘K` Trigger** — Minimal icon/kbd button opening a lightweight Command Palette (jump to sections, switch language, toggle Context Mode, open external links, copy email).

### Section 1: Hero (Above the Fold)
- Eyebrow: `Surabaya, ID · IT Systems, Automation & AI-Native Builder`
- Headline: Short, grounded statement (e.g., ID: *"Membangun sistem yang beneran kepakai—dari friksi lapangan, homelab 24/7, sampai AI workflow."* / EN: *"Building systems that actually get used—from field friction and a 24/7 homelab to pragmatic AI workflows."*)
- Subcopy (2 sentences): Honest intro capturing the blend of field operations, self-hosted infrastructure, and AI-assisted software building.
- Subtle primary links: `Lihat Karya / Selected Work` + `tech.nadir.my.id` + `5leepy.github.io`.
- *When `Context Mode` is ON:* Reveals a crisp mono annotation explaining the positioning choice (e.g., why this site avoids CV buzzwords and separates itself from the British filmmaker with the same name).

### Section 2: Who Am I — *"Dari Tidak Tahu → Tahu" / "From Not Knowing to Shipping"*
- **Part A — The 4-Step Loop** (horizontal 4-column editorial strip on desktop, clean stacked list on mobile):
  1. **Friksi Lapangan / Real Friction** — Start from an actual messy operational problem, not a tech trend.
  2. **Cek Constraint / Map Constraints First** — Check hardware limits, token cost, network rules, and user habits before writing a line of code.
  3. **Sparring Kritis bareng AI / Critical AI Sparring** — Read-only discussion first, challenge assumptions, cross-check across models, cut *AI slop* early.
  4. **Jalan & Kepakai / Ship & Iterate** — Build the leanest working version, test in the real environment, and keep what survives contact with real users.
- **Part B — How I Actually Use AI (Calm 3-Tab Switcher):**
  - Tab 1: **Context > Prompt Templates** — Side-by-side real example (*Rigid prompt template vs. Real-world context*, including the authentic AdGuard Home constraint: *"kalo shopee error bisa ngamuk istriku"*).
  - Tab 2: **Agent Skills & Guardrails** — How `AGENTS.md`, custom `SKILL.md` (`thinkbox-deploy`), and CI-enforced RFC 2119 boundaries (`muara-v2`) turn AI from an unpredictable chatbot into a reliable engineering partner.
  - Tab 3: **Knowing When NOT to Use AI** — Real case of the printing raw-material stock monitor via WhatsApp (`GoWA` deterministic parser, zero LLM token cost, 100% predictable for shop-floor staff) and pausing ideas after regulatory research.
- **Honest Reflection (1 short paragraph):** Acknowledging the ongoing discipline of choosing *what is worth building* over *what can be built*.

### Section 3: Selected Systems & Builds (6 Curated Case Studies)
Displayed as a calm, generous editorial list (or 2-column spacious grid with hairline dividers — no cramped bento boxes). Each item shows: **Category tag · Title · 1-sentence real problem & outcome · Key stack anchors**. Clicking opens a **Case Study Drawer** (`@base-ui/react` Dialog/Drawer) with structured sections: *Problem → Constraints → AI / System Workflow → Outcome* (and live link where public).

| # | System | Category | Privacy / Redaction Rule | Highlighted AI / System Angle |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Thinkbox — 24/7 Homelab, n8n & Local AI** | Infrastructure & Automation | Hide LAN/Tailscale IPs, credentials, and private hostnames. | Recycled ThinkPad (16GB RAM, Debian 13, 20+ Docker containers), WhatsApp server-control bot (`GoWA` + `n8n`), automated backups & Uptime Kuma alerts, managed via `AGENTS.md` & custom `thinkbox-deploy` skill, plus VPS experiments (Hermes Agent + Gemma 4). |
| 2 | **EV Fleet & Charging Queue Ops** (`AntriCas` & Queue Dashboard) | Operational PWA & Bots | Keep client/operator internals & security details high-level; no internal endpoints or exploits. | Mobile-first PWA & WhatsApp queue coordination for EV taxi drivers and SPKLU charging stations (QR local-first transfer, real-time queue visibility). |
| 3 | **PAPAFADHEL Padel — Americano 21 PWA** | Community Product | Public community app (safe to link live demo). | 4-tier fair rotation algorithm (anti-double-rest, auto-mix, strength balancing) + full-screen courtside scoreboard (tap/swipe, Screen Wake Lock, Supabase, Motion). |
| 4 | **Muara / MUA Operations Suite** | Full-Stack Business App | Generalize private client details; focus on product & engineering. | Next.js + Drizzle + Neon Postgres, offline-first sync, invoicing & WhatsApp workflow, plus **Level-0 RFC 2119 `AGENTS.md`** with CI-enforced worker boundaries. |
| 5 | **Zero-Token Printing Stock Ops** | Pragmatic No-AI Automation | Anonymize business name to *"Surabaya Printing Business"*; no pricing/client data. | Deliberately built **without LLM** using `GoWA` WhatsApp input + read-only stock dashboard + low-stock WA alerts — proving when deterministic software beats AI. |
| 6 | **Beyond Software — Field & Hardware Tinkering** | Hardware & Networking | No personal/family IPs or credentials. | Custom Android Head Unit launcher + rollback scripts (Honda HR-V 2018), ZTE F670L router & Double-NAT/AdGuard optimization (125 → 205 Mbps), UniFi/Hikvision field setups, and ESP32 IoT experiments. |

*(Optional clean footer link under the 6 items: "More experiments on GitHub (`ANOMALI v2`, `ShippyLabel`, `MI-App`, `Kalkulator HPP`) →")*

### Section 4: Ecosystem & Contact
- Clean 3-column link strip:
  - **Nahdi Tech (`tech.nadir.my.id`)** — AI & operational workflow automation for businesses (Surabaya–Sidoarjo–Gresik).
  - **Tech Logbook (`5leepy.github.io`)** — Honest troubleshooting notes on WSL, Homelab Docker, and working with AI.
  - **Direct Contact** — Copyable email button (`nadir.mnahdi@gmail.com`, centralized in config so it can easily swap to a custom `nadir.my.id` address later, with subtle `sonner` toast) + GitHub (`@5leepy`). **No WhatsApp number.**

---

## 5. Signature Interactions (High-Craft, Non-Noisy)

1. **`ID ⇄ EN` "Anchored Context Shift":**
   - Bilingual dictionary structured into text segments + `<TechAnchor>` tokens (e.g., `n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`, `Antigravity`).
   - On toggle: prose segments run a short, crisp staggered blur-dissolve (`~220ms`, GPU-composited `opacity` + `filter: blur(3px)` + subtle `y: 4px → 0`, wrapped in `document.startViewTransition` where supported), while `<TechAnchor>` spans stay visually anchored with a brief, subtle accent underline/tint pulse.
   - Instant fallback (no blur/motion) when `prefers-reduced-motion: reduce` is active.
   - **Routing & SEO (Builder Call):** Pre-render `/` (Indonesian default) and `/en` (English) as static Next.js routes with `hreflang` alternates and per-locale `<title>` / OpenGraph metadata (preventing hydration flashes and ensuring Google indexes the English positioning copy cleanly against the British filmmaker namesake), while keeping the `ID ⇄ EN` switch smooth via client-side navigation + `View Transitions API` / `motion`.

2. **`Context Mode` Layer (`OFF` by default):**
   - Single tactile toggle in the header (and `C` keyboard shortcut when not typing).
   - When toggled `ON`:
     - Background shifts subtly from warm editorial paper to a crisp architectural drafting tint (very faint dot/hairline grid).
     - Hidden `<ContextNote>` callouts smoothly expand (`motion` layout/height transition) next to or below key blocks, rendered in `JetBrains Mono` with a thin left accent bar — showing the real behind-the-scenes decisions (*"Built with Antigravity + Base UI, zero LLM API cost"*, *"Why this section uses a 3-tab switcher instead of a bento grid"*, etc.).

---

## 6. Visual Direction & Tech Stack (Builder Calls)

*The following are proposed defaults for Nadir's approval:*

### Visual Palette & Typography
- **Theme:** Light-first **Warm Editorial Paper** (`#FAF9F6` surface, `#161614` ink, `#57564F` muted ink, `#E6E3DC` hairline borders) + **1 muted terracotta/burnt-amber accent** (`#C2592B`) for interactive emphasis.
- **`Context Mode` Accent:** Muted **blueprint indigo/slate** (`#2F5D8A` border/label on `#F2F6FA` note surface) so the "behind-the-scenes" layer feels physically distinct from the editorial surface. *(Dark mode intentionally omitted in v1 unless Nadir requests it, to keep the two visual states—Editorial vs. Context Mode—unmistakable and razor-sharp.)*
- **Typography:**
  - Display headings: **`Instrument Serif`** (or `Newsreader`) for unmistakable editorial warmth (anti-SaaS-template look).
  - Body UI: **`Plus Jakarta Sans`** (clean, crisp Indonesian & English legibility).
  - Technical anchors & `Context Mode`: **`JetBrains Mono`**.

### Libraries & Hosting (Tasteful, Non-Generic & Builder Calls)
- **Framework & Hosting (Builder Call):** Next.js (App Router, standard SSG deployed on **Vercel** for `nadir.my.id`, with Cloudflare DNS flip at final launch — **not** strict `output: 'export'`, keeping `next/image`, dynamic OG routes, and future v2 AI Route Handlers unlocked) + TypeScript + Tailwind CSS v4.
- **Case Study Visuals (Builder Call):** Typographic layout + clean inline SVG architecture/flow diagrams in v1 (calm aesthetic, zero PII/redaction risk from raw screenshots), with an optional clean image slot for curated visuals later.
- **Public Repository:** This portfolio repository will be published cleanly on GitHub (`5leepy`) with a bilingual-ready README.
- **UI Primitives:** **`@base-ui/react`** (unstyled, accessible Dialog/Drawer, Tabs, Switch — avoids generic default-shadcn look).
- **Motion:** **`motion`** (`motion/react`) + native **CSS View Transitions API** (progressive enhancement).
- **Tactile Numbers:** **`@number-flow/react`** (for clean numeric specs like `16 GB`, `20+`, `205 Mbps` without cheesy counting-up scripts).
- **Icons & Feedback:** **`lucide-react`** (1.5px stroke, sparse use) + **`sonner`** (minimal copy-to-clipboard / shortcut feedback).
- **Command Palette:** Lightweight custom palette built on `@base-ui/react` Dialog (avoids extra heavy dependencies).

---

## 7. What Is Left to the Builder
- Exact file/folder organization under `src/` (e.g., `src/content/i18n.ts`, `src/components/context-mode/`, `src/components/case-study-drawer.tsx`).
- Exact animation spring constants, spacing scale, and responsive breakpoints (must pass mobile 375px and desktop 1440px visual inspection).
- SEO metadata (`metadata` export, OpenGraph tags, `robots.txt`, `sitemap.xml`) anchoring "Nadir Nahdi — Surabaya · IT Systems, Automation & AI-Native Builder".
- Accessibility verification (keyboard navigation, ARIA roles on Base UI primitives, color contrast ≥ 4.5:1, `prefers-reduced-motion`).
