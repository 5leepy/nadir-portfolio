# Nadir Nahdi — Personal Portfolio (`nadir.my.id`)

**English** · [Bahasa Indonesia](./README.id.md)

![Nadir Nahdi Portfolio Preview](https://nadir.my.id/opengraph-image)

A calm, bilingual (`ID ⇄ EN`), two-layer personal portfolio for **Nadir Nahdi (`@5leepy`)** — IT Systems, Web & Automation Builder based in Surabaya, Indonesia.

- **Live Site:** [nadir.my.id](https://nadir.my.id) ([English](https://nadir.my.id/en))
- **Agency:** [tech.nadir.my.id](https://tech.nadir.my.id)
- **Tech Logbook:** [5leepy.github.io](https://5leepy.github.io)
- **GitHub:** [@5leepy](https://github.com/5leepy)

## Key Ideas

- **Two-Layer Quiet Portfolio (`Context Mode`):** Default surface stays clean and editorial (`#FAF9F6` Warm Paper). Toggling **`Context Mode`** (or pressing `C`) shifts into a blueprint slate layer revealing architecture decisions, AI guardrails, and privacy redaction notes in-place.
- **Anchored Context Shift (`ID ⇄ EN`):** Pre-rendered static routes (`/` for Indonesian, `/en` for English) with `hreflang`, `llms.txt`, and `Person` JSON-LD. Switching language runs a short blur-morph via `motion` + progressive `View Transitions API` while keeping technical anchors (`n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`) anchored.
- **Zero-Backend v1:** 100% static/client-side — zero LLM API costs, zero rate-limit maintenance.
- **Command Palette (`⌘K` / `Ctrl+K`):** Quick jump across sections, 7 curated case studies, language switching, `Context Mode`, and contact actions.

## Stack

- Next.js 15 (App Router, SSG on Vercel) + React 19 + TypeScript
- Tailwind CSS v4
- `@base-ui/react` (Dialog, Tabs, Switch)
- `motion` (`motion/react`) + native CSS View Transitions API
- `@number-flow/react` + `lucide-react` + `sonner`
- `@next/third-parties/google` (GA4) + `@vercel/analytics` + `@vercel/speed-insights`
- Vitest + Testing Library

## Local Development

```bash
npm install
npm run dev
```

Optional environment variable (see `.env.example`, set in Vercel Production):

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Verify tests, types, and production build:

```bash
npm test
npm run typecheck
npm run build
```
