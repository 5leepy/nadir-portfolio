# Nadir Nahdi — Portfolio Pribadi (`nadir.my.id`)

[English](./README.md) · **Bahasa Indonesia**

![Preview Portfolio Nadir Nahdi](https://nadir.my.id/opengraph-image)

Portfolio pribadi dua-lapis yang tenang, bilingual (`ID ⇄ EN`), untuk **Nadir Nahdi (`@5leepy`)** — IT Systems, Web & Automation Builder asal Surabaya, Indonesia.

- **Website:** [nadir.my.id](https://nadir.my.id) ([English](https://nadir.my.id/en))
- **Agency:** [tech.nadir.my.id](https://tech.nadir.my.id)
- **Tech Logbook:** [5leepy.github.io](https://5leepy.github.io)
- **GitHub:** [@5leepy](https://github.com/5leepy)

## Konsep Utama

- **Two-Layer Quiet Portfolio (`Context Mode`):** Tampilan awal bersih dan lega (*Warm Editorial Paper* `#FAF9F6`). Saat **`Context Mode`** dinyalakan (atau tekan `C`), halaman berubah tipis ke nuansa *blueprint* dan membuka catatan arsitektur, aturan `AGENTS.md`, serta alasan teknis di balik tiap bagian.
- **Anchored Context Shift (`ID ⇄ EN`):** Route statis `/` (Bahasa Indonesia kasual-teknis) dan `/en` (English) lengkap dengan `hreflang`, `llms.txt`, dan schema `Person`. Saat ganti bahasa, teks bertransisi halus lewat `motion` + progressive `View Transitions API` sementara istilah teknis (`n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`) tetap diam sebagai jangkar.
- **Zero-Backend v1:** Nol biaya API LLM, super cepat, dan aman di-cache.
- **Command Palette (`⌘K` / `Ctrl+K`):** Lompat cepat ke 7 studi kasus terkurasi, switch bahasa, toggle `Context Mode`, atau salin email.

## Stack

- Next.js 15 (App Router, SSG di Vercel) + React 19 + TypeScript
- Tailwind CSS v4
- `@base-ui/react` (Dialog, Tabs, Switch)
- `motion` (`motion/react`) + CSS View Transitions API
- `@number-flow/react` + `lucide-react` + `sonner`
- `@next/third-parties/google` (GA4) + `@vercel/analytics` + `@vercel/speed-insights`
- Vitest + Testing Library

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Environment variable opsional (lihat `.env.example`, dipasang di Vercel Production):

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Menjalankan tes, cek tipe, dan production build:

```bash
npm test
npm run typecheck
npm run build
```
