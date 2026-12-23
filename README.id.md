# Nadir Nahdi — Portfolio Pribadi (`nadir.my.id`)

[English](./README.md) · **Bahasa Indonesia**

Portfolio pribadi dua-lapis yang tenang, bilingual (`ID ⇄ EN`), untuk **Nadir Nahdi (`@5leepy`)** — IT Systems, Automation & AI-Native Builder asal Surabaya, Indonesia.

- **Agency:** [tech.nadir.my.id](https://tech.nadir.my.id)
- **Tech Logbook:** [5leepy.github.io](https://5leepy.github.io)
- **GitHub:** [@5leepy](https://github.com/5leepy)

## Konsep Utama

- **Two-Layer Quiet Portfolio (`Context Mode`):** Tampilan awal bersih dan lega (*Warm Editorial Paper* `#FAF9F6`). Saat **`Context Mode`** dinyalakan (atau tekan `C`), halaman berubah tipis ke nuansa *blueprint* dan membuka catatan arsitektur, aturan `AGENTS.md`, serta alasan teknis di balik tiap bagian.
- **Anchored Context Shift (`ID ⇄ EN`):** Route statis `/` (Bahasa Indonesia kasual-teknis) dan `/en` (English) lengkap dengan `hreflang` dan schema `Person`. Saat ganti bahasa, teks bertransisi halus lewat `motion` + progressive `View Transitions API` sementara istilah teknis (`n8n`, `Docker`, `AGENTS.md`, `GoWA`, `PWA`) tetap diam sebagai jangkar.
- **Zero-Backend v1:** Nol biaya API LLM, super cepat, dan aman di-cache.
- **Command Palette (`⌘K` / `Ctrl+K`):** Lompat cepat ke 6 studi kasus terkurasi, switch bahasa, toggle `Context Mode`, atau salin email.

## Stack

- Next.js (App Router, SSG di Vercel) + React 19 + TypeScript
- Tailwind CSS v4
- `@base-ui/react` (Dialog, Tabs, Switch)
- `motion` (`motion/react`) + CSS View Transitions API
- `@number-flow/react` + `lucide-react` + `sonner`
- Vitest + Testing Library

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Menjalankan tes, cek tipe, dan production build:

```bash
npm test
npm run typecheck
npm run build
```

## Checklist Rilis (Vercel + Cloudflare DNS `nadir.my.id`)

1. Push repo ini ke GitHub (`5leepy/nadir-portfolio`).
2. Import repo ke Vercel (otomatis terdeteksi sebagai Next.js).
3. Tambahkan domain `nadir.my.id` (dan redirect `www.nadir.my.id`) di Vercel → Domains.
4. Di dashboard Cloudflare DNS untuk `nadir.my.id`, pasang record `A` / `CNAME` sesuai instruksi Vercel (mulai dengan `DNS only` / awan abu-abu biar SSL cepat aktif, lalu opsional pindah ke proxied dengan mode `Full (strict)`).
5. Pastikan record DNS `tech.nadir.my.id` yang sudah ada tidak berubah.
