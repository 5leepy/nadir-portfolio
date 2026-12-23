# Nadir Nahdi — Personal Portfolio (`nadir.my.id`)

**English** · [Bahasa Indonesia](./README.id.md)

A calm, bilingual (`ID ⇄ EN`), two-layer personal portfolio for **Nadir Nahdi (`@5leepy`)** — IT Systems, Automation & AI-Native Builder based in Surabaya, Indonesia.

- **Agency:** [tech.nadir.my.id](https://tech.nadir.my.id)
- **Tech Logbook:** [5leepy.github.io](https://5leepy.github.io)
- **GitHub:** [@5leepy](https://github.com/5leepy)

## Key Ideas

- **Two-Layer Quiet Portfolio (`Context Mode`):** Default surface stays clean and editorial (`#FAF9F6` Warm Paper). Toggling **`Context Mode`** (or pressing `C`) shifts into a blueprint slate layer revealing architecture decisions, AI guardrails, and privacy redaction notes in-place.
- **Anchored Context Shift (`ID ⇄ EN`):** Pre-rendered static routes (`/` for Indonesian, `/en` for English) with `hreflang` and `Person` JSON-LD. Switching language runs a short blur-morph via `motion` + progressive `View Transitions API` while keeping technical anchors (`n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`) anchored.
- **Zero-Backend v1:** 100% static/client-side — zero LLM API costs, zero rate-limit maintenance.
- **Command Palette (`⌘K` / `Ctrl+K`):** Quick jump across sections, 6 curated case studies, language switching, `Context Mode`, and contact actions.

## Stack

- Next.js (App Router, SSG on Vercel) + React 19 + TypeScript
- Tailwind CSS v4
- `@base-ui/react` (Dialog, Tabs, Switch)
- `motion` (`motion/react`) + native CSS View Transitions API
- `@number-flow/react` + `lucide-react` + `sonner`
- Vitest + Testing Library

## Local Development

```bash
npm install
npm run dev
```

Verify tests, types, and production build:

```bash
npm test
npm run typecheck
npm run build
```

## Launch Checklist (Vercel + Cloudflare DNS for `nadir.my.id`)

1. Push this repository to GitHub (`5leepy/nadir-portfolio`).
2. Import the repository into Vercel (framework auto-detected as Next.js, default build).
3. Add domain `nadir.my.id` (and `www.nadir.my.id` redirect) in Vercel → Domains.
4. In Cloudflare DNS for `nadir.my.id`, add the `A` / `CNAME` records shown by Vercel (`DNS only` / grey cloud initially for clean TLS issuance, then switch to proxied if desired with SSL/TLS mode set to `Full (strict)`).
5. Confirm `tech.nadir.my.id` keeps its existing DNS record untouched.
