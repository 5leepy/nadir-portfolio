import type { CaseStudy, CaseStudySlug } from "@/content/types";

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "thinkbox",
    index: "01",
    domains: ["infra", "automation"],
    category: {
      id: "IT Infra & Automation",
      en: "IT Infra & Automation",
    },
    title: {
      id: "Thinkbox — Homelab 24/7, Docker & n8n Ops",
      en: "Thinkbox — 24/7 Homelab, Docker & n8n Ops",
    },
    summary: {
      id: [
        "Laptop ThinkPad bekas (RAM 16 GB) diubah jadi server ",
        { anchor: "Debian 13" },
        " dengan 20+ container ",
        { anchor: "Docker" },
        ", bot kontrol ",
        { anchor: "GoWA" },
        ", dan auto-backup mingguan.",
      ],
      en: [
        "A recycled ThinkPad (16 GB RAM) running ",
        { anchor: "Debian 13" },
        " with 20+ ",
        { anchor: "Docker" },
        " containers, a ",
        { anchor: "GoWA" },
        " ops bot, and automated weekly backups.",
      ],
    },
    stackAnchors: ["Debian 13", "Docker", "n8n", "GoWA", "Caddy", "Tailscale"],
    metrics: [
      { value: 16, suffix: " GB", label: { id: "RAM Laptop", en: "Host RAM" } },
      { value: 20, suffix: "+", label: { id: "Container Aktif", en: "Active Containers" } },
      { value: 24, suffix: "/7", label: { id: "Uptime Rumah", en: "Always-On" } },
    ],
    problem: {
      id: [
        "Butuh lingkungan server pribadi yang hemat listrik untuk otomasi harian, arsip dokumen, media keluarga, dan sandbox menguji ",
        { anchor: "Docker" },
        " stack tanpa sewa server mahal tiap bulan.",
      ],
      en: [
        "Needed a low-power personal server for daily automation, document archiving, family media, and testing ",
        { anchor: "Docker" },
        " stacks without heavy monthly cloud bills.",
      ],
    },
    constraints: [
      {
        id: [
          "Hardware apa adanya: ThinkPad E14 Gen 1, RAM 16 GB, suhu laptop harus tetap terjaga.",
        ],
        en: [
          "Existing hardware only: ThinkPad E14 Gen 1, 16 GB RAM, strict laptop thermals.",
        ],
      },
      {
        id: [
          "Akses internal lewat ",
          { anchor: "Caddy" },
          " + ",
          { anchor: "Tailscale" },
          " tanpa mengekspos IP atau kredensial ke publik.",
        ],
        en: [
          "Internal access via ",
          { anchor: "Caddy" },
          " + ",
          { anchor: "Tailscale" },
          " with zero LAN IPs or secrets exposed publicly.",
        ],
      },
      {
        id: [
          "Pemisahan hak akses bot kontrol server (Admin vs Member) lengkap dengan rate-limiter.",
        ],
        en: [
          "Role separation on server-control commands (Admin vs Member) with rate limiting.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Migrasi host ke ",
          { anchor: "Debian 13" },
          " headless, mengelola 20+ stack via Dockge pada jaringan internal bersama, dan memantau kesehatan via Uptime Kuma + Beszel.",
        ],
        en: [
          "Migrated host to headless ",
          { anchor: "Debian 13" },
          ", orchestrating 20+ stacks via Dockge on a shared network with Uptime Kuma + Beszel monitoring.",
        ],
      },
      {
        id: [
          "Merangkai ",
          { anchor: "n8n" },
          " + ",
          { anchor: "GoWA" },
          " untuk cek disk, restart service, alert Uptime Kuma, dan notifikasi backup mingguan langsung ke WhatsApp.",
        ],
        en: [
          "Connected ",
          { anchor: "n8n" },
          " + ",
          { anchor: "GoWA" },
          " for disk checks, service restarts, Uptime Kuma alerts, and weekly backup notifications via WhatsApp.",
        ],
      },
      {
        id: [
          "Mendokumentasikan runbook dan skill deploy (",
          { anchor: "AGENTS.md" },
          ") agar perawatan dan pembaruan stack selalu konsisten.",
        ],
        en: [
          "Documented runbooks and a deploy SOP (",
          { anchor: "AGENTS.md" },
          ") so updates and maintenance stay predictable.",
        ],
      },
    ],
    outcome: {
      id: [
        "Server berjalan stabil 24/7 sebagai tulang punggung otomasi harian sekaligus lingkungan latihan nyata untuk ops Linux, jaringan, dan backup.",
      ],
      en: [
        "Runs steadily 24/7 as the backbone for daily automation and a real-world lab for Linux ops, networking, and backups.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Arsitektur Linux/Docker, kontrol akses bot, audit thermal/disk, dan runbook perawatan.",
        en: "Linux/Docker architecture, bot access rules, thermal/disk audits, and maintenance runbooks.",
      },
      tradeOff: {
        id: "Memaksimalkan ThinkPad 16 GB bekas dibanding bayar VPS bulanan—hemat biaya, tapi disiplin manajemen RAM & storage.",
        en: "Repurposed an existing 16 GB ThinkPad over monthly VPS spend—low cost, strict RAM & storage discipline.",
      },
    },
    diagramKey: "thinkbox",
  },
  {
    slug: "alhijaz",
    index: "02",
    domains: ["automation"],
    category: {
      id: "B2B Automation · Client Case Study",
      en: "B2B Automation · Client Case Study",
    },
    title: {
      id: "Al Hijaz Carpet — Otomasi 154+ Visual Katalog B2B",
      en: "Al Hijaz Carpet — Automating 154+ B2B Catalog Visuals",
    },
    summary: {
      id: [
        "Mengubah 1 foto kepingan sampel ubin 50×50 cm menjadi 154+ visualisasi ruang kantor (44 seri) lewat alur ",
        { anchor: "n8n" },
        " + ",
        { anchor: "Google Drive" },
        " review tim.",
      ],
      en: [
        "Turned single 50×50 cm tile swatches into 154+ office room visualizations across 44 product lines via an ",
        { anchor: "n8n" },
        " + ",
        { anchor: "Google Drive" },
        " team approval workflow.",
      ],
    },
    stackAnchors: ["n8n", "Gemini Image", "Google Drive", "Human-in-the-Loop"],
    metrics: [
      { value: 44, suffix: " seri", label: { id: "Seri Carpet Tiles", en: "Carpet Tile Lines" } },
      { value: 154, suffix: "+", label: { id: "Visual Ruangan", en: "Room Visuals Live" } },
      { value: 4, suffix: " tipe", label: { id: "Skenario Ruang", en: "Office Scenarios" } },
    ],
    problem: {
      id: [
        "Pembeli B2B untuk karpet ubin 50×50 cm butuh melihat motif terpasang di ruang rapat, ruang direktur, area kerja, dan koridor—sementara menggelar puluhan seri untuk foto lokasi fisik terlalu mahal dan lambat.",
      ],
      en: [
        "B2B buyers of 50×50 cm carpet tiles need to see patterns installed across meeting rooms, executive suites, work floors, and corridors—yet staging physical shoots for dozens of lines was slow and expensive.",
      ],
    },
    constraints: [
      {
        id: [
          "Proporsi motif garis, skala ubin 50×50 cm, dan pencahayaan ruangan harus tetap realistis agar tidak menyesatkan pembeli B2B.",
        ],
        en: [
          "Tile scale, line geometry, and room lighting must stay realistic so B2B buyers are never misled.",
        ],
      },
      {
        id: [
          "Tim editor klien tidak perlu belajar software baru—seluruh hasil wajib mendarat rapi di folder ",
          { anchor: "Google Drive" },
          " untuk diseleksi sebelum tayang.",
        ],
        en: [
          "Client editors should not have to learn new tools—outputs land directly in ",
          { anchor: "Google Drive" },
          " review folders for final approval.",
        ],
      },
      {
        id: [
          "Proyek klien komersial (Jakarta & Surabaya): source code tetap privat, hasil nyatanya bisa dilihat langsung di katalog publik klien.",
        ],
        en: [
          "Commercial B2B engagement (Jakarta & Surabaya): source stays private while final catalog outputs are live publicly.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Tim klien cukup mengunggah foto kepingan sampel ubin mentah 50×50 cm per seri ke folder input.",
        ],
        en: [
          "Client team uploads raw 50×50 cm swatch photos per series into a shared input folder.",
        ],
      },
      {
        id: [
          "Pipeline ",
          { anchor: "n8n" },
          " + ",
          { anchor: "Gemini" },
          " memperluas 1 sampel menjadi 4 skenario ruang kantor secara konsisten (Ruang Rapat, Ruang Direktur, Area Kerja, Koridor).",
        ],
        en: [
          "An ",
          { anchor: "n8n" },
          " + ",
          { anchor: "Gemini" },
          " pipeline expands each swatch into 4 consistent office room views (Meeting Room, Director Room, Open Office, Corridor).",
        ],
      },
      {
        id: [
          "Semua output masuk ke folder seleksi ",
          { anchor: "Google Drive" },
          " sehingga kendali kualitas tetap 100% di tangan tim klien sebelum tayang di website dan penawaran WhatsApp.",
        ],
        en: [
          "Every image lands in a ",
          { anchor: "Google Drive" },
          " approval folder so the client's team keeps 100% quality sign-off before publishing.",
        ],
      },
    ],
    outcome: {
      id: [
        "44 seri Carpet Tiles diproduksi konsisten menjadi 154+ foto ruangan siap katalog yang kini tayang resmi di situs klien—tanpa sewa studio fisik.",
      ],
      en: [
        "44 carpet tile lines shipped as 154+ consistent catalog-ready room visuals now live on the client's site—without renting physical shoot locations.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Pemetaan alur kerja bersama klien, desain pipeline otomasi, uji sampel, dan integrasi Google Drive.",
        en: "Client workflow discovery, automation pipeline design, sample testing, and Google Drive integration.",
      },
      tradeOff: {
        id: "Memasang folder review manusia sebelum tayang—bukan auto-publish—agar akurasi motif dan kualitas visual tetap terjaga.",
        en: "Built a human approval folder instead of auto-publishing so pattern accuracy stays guaranteed.",
      },
    },
    diagramKey: "alhijaz",
    liveUrl: "https://tech.nadir.my.id/studi-kasus/alhijaz-carpet",
    liveLinkKind: "case-study",
  },
  {
    slug: "field-tinkering",
    index: "03",
    domains: ["infra"],
    category: {
      id: "IT Infrastructure & Field Hardware",
      en: "IT Infrastructure & Field Hardware",
    },
    title: {
      id: "Field & Network Infrastructure (Ubiquiti, CCTV, Router & Hardware)",
      en: "Field & Network Infrastructure (Ubiquiti, CCTV, Router & Hardware)",
    },
    summary: {
      id: [
        "Instalasi jaringan ",
        { anchor: "Ubiquiti" },
        " & CCTV ",
        { anchor: "Hikvision" },
        ", optimasi router rumah 125 → 205 Mbps + ",
        { anchor: "AdGuard" },
        ", sampai custom launcher head unit HR-V.",
      ],
      en: [
        "On-site ",
        { anchor: "Ubiquiti" },
        " & ",
        { anchor: "Hikvision" },
        " CCTV deployments, 125 → 205 Mbps home router + ",
        { anchor: "AdGuard" },
        " tuning, and custom car head-unit software.",
      ],
    },
    stackAnchors: ["Ubiquiti", "Hikvision", "ZTE F670L", "AdGuard", "Android T3"],
    metrics: [
      { value: 4, suffix: "+ yr", label: { id: "Pengalaman Lapangan", en: "Field Experience" } },
      { value: 205, suffix: " Mbps", label: { id: "Peak (dari 125)", en: "Peak (from 125)" } },
      { value: 100, suffix: "%", label: { id: "Rollback Ready", en: "Rollback Ready" } },
    ],
    problem: {
      id: [
        "Masalah IT di dunia nyata sering berada di level fisik dan jaringan—mulai dari WiFi bisnis putus-putus, Double NAT router ISP, konfigurasi mesin absensi kantor, sampai perangkat Android embedded yang lemot.",
      ],
      en: [
        "Real IT problems often live at the physical and network layer—unstable office WiFi, ISP Double NAT, attendance-terminal SOPs, and sluggish embedded Android units.",
      ],
    },
    constraints: [
      {
        id: [
          "Setiap modifikasi perangkat wajib punya jalur kembali aman (backup & script rollback disiapkan sebelum ubah sistem).",
        ],
        en: [
          "Every hardware change needs a clean rollback path (backups and restore scripts ready beforehand).",
        ],
      },
      {
        id: [
          "Optimasi jaringan & DNS filtering tidak boleh mengganggu aplikasi penting pengguna harian.",
        ],
        en: [
          "Network & DNS tuning must never disrupt critical everyday apps.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Menangani desain topologi, pemasangan, dan troubleshooting ",
          { anchor: "Ubiquiti" },
          " (UDM/AP), CCTV ",
          { anchor: "Hikvision" },
          ", serta penyusunan SOP operasional mesin absensi kantor.",
        ],
        en: [
          "Handled topology design, installation, and troubleshooting for ",
          { anchor: "Ubiquiti" },
          " (UDM/AP), ",
          { anchor: "Hikvision" },
          " CCTV, and office attendance-terminal SOPs.",
        ],
      },
      {
        id: [
          "Mengeliminasi Double NAT di router ZTE F670L + TP-Link tanpa bridge mode, memasang ",
          { anchor: "AdGuard" },
          " dengan allowlist aman, serta membuat custom launcher & script kontrol untuk Android head unit Honda HR-V.",
        ],
        en: [
          "Removed Double NAT on ZTE F670L + TP-Link without bridge mode, tuned ",
          { anchor: "AdGuard" },
          " safely, and built a custom launcher + rollback scripts for a Honda HR-V Android head unit.",
        ],
      },
    ],
    outcome: {
      id: [
        "Jaringan klien & rumah berjalan stabil (throughput naik 125 → 205 Mbps), SOP perangkat terdokumentasi rapi, dan catatan teknisnya dibagikan di logbook publik.",
      ],
      en: [
        "Reliable client and home networks (throughput up from 125 to 205 Mbps), clean device SOPs, and public troubleshooting write-ups.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Survey lokasi, instalasi fisik, diagnosa jaringan/hardware langsung, dan penyusunan SOP/runbook.",
        en: "Site surveys, physical installation, direct network/hardware diagnostics, and SOP documentation.",
      },
      tradeOff: {
        id: "Mengoptimalkan perangkat ISP yang ada tanpa bridge mode agar mudah dirawat—plus selalu menyiapkan script rollback.",
        en: "Optimized existing ISP hardware without bridge mode for easier maintenance—always paired with rollback scripts.",
      },
    },
    diagramKey: "field-tinkering",
    liveUrl: "https://5leepy.github.io",
    liveLinkKind: "case-study",
  },
  {
    slug: "papafadhel",
    index: "04",
    domains: ["web"],
    category: {
      id: "Web App · Community PWA",
      en: "Web App · Community PWA",
    },
    title: {
      id: "PAPAFADHEL Padel — Americano 21 PWA",
      en: "PAPAFADHEL Padel — Americano 21 PWA",
    },
    summary: {
      id: [
        "Aplikasi komunitas padel dengan algoritma rotasi 4-tier yang adil dan scoreboard courtside layar penuh berbasis ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Supabase" },
        " & ",
        { anchor: "Wake Lock" },
        ".",
      ],
      en: [
        "Padel community app featuring a fair 4-tier rotation engine and full-screen courtside scoreboard built with ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Supabase" },
        " & ",
        { anchor: "Wake Lock" },
        ".",
      ],
    },
    stackAnchors: ["Next.js", "Supabase", "PWA", "Motion", "Wake Lock"],
    metrics: [
      { value: 4, suffix: "-tier", label: { id: "Logika Rotasi", en: "Rotation Tiers" } },
      { value: 21, suffix: " pts", label: { id: "Format Americano", en: "Americano Cap" } },
    ],
    problem: {
      id: [
        "Mencatat skor dan membagi rotasi partner secara manual di grup chat sering bikin pemain menunggu dobel, pasangan berulang, dan layar HP mati di pinggir lapangan.",
      ],
      en: [
        "Manual score tracking and partner rotation in group chats caused double rests, repeated pairings, and phone screens locking courtside.",
      ],
    },
    constraints: [
      {
        id: [
          "Dipakai langsung di tepi lapangan: orientasi vertikal/horizontal, layar tetap menyala (",
          { anchor: "Wake Lock" },
          "), input cepat tap +1 / swipe -1.",
        ],
        en: [
          "Used live courtside: portrait/landscape layouts, ",
          { anchor: "Wake Lock" },
          " active, tap +1 / swipe -1 scoring.",
        ],
      },
      {
        id: [
          "Grup 8+ pemain termasuk pemain telat harus tetap seimbang tanpa mengunci pasangan.",
        ],
        en: [
          "8+ players including late arrivals must rotate fairly without locking pairs.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Mengaudit log sesi pertandingan nyata untuk mendeteksi penyebab pasangan stuck, lalu merancang rotasi 4-tier (anti-double-rest, batas 2 match beruntun, auto-mix, dan balancing tipis).",
        ],
        en: [
          "Audited real match logs to find pairing lockups, then tuned a 4-tier rotation (anti-double-rest, 2-game cap, auto-mix, subtle balance).",
        ],
      },
      {
        id: [
          "Menambahkan pengunci PIN sesi, antrean skor tahan koneksi goyang, serta podium & arsip pertandingan.",
        ],
        en: [
          "Added session PIN locks, offline-tolerant score queuing, plus podium and session archives.",
        ],
      },
    ],
    outcome: {
      id: [
        "Dipakai rutin oleh komunitas padel di Surabaya—mengubah rekap WA manual jadi papan skor digital yang ringan dan responsif.",
      ],
      en: [
        "Used weekly by the Surabaya padel community—turning manual chat tallies into a fast courtside scoreboard.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Desain UX courtside, analisa log pertandingan nyata, tuning algoritma rotasi, dan rilis PWA.",
        en: "Courtside UX design, live match-log analysis, rotation algorithm tuning, and PWA deployment.",
      },
      tradeOff: {
        id: "Menguji setiap revisi pairing lewat simulasi log sesi sebelumnya dulu dibanding langsung rilis ke lapangan.",
        en: "Simulated every pairing tweak against real past logs before shipping to avoid mid-game fairness bugs.",
      },
    },
    diagramKey: "papafadhel",
    liveUrl: "https://papafadhel-padel.vercel.app",
    liveLinkKind: "demo",
  },
  {
    slug: "antricas",
    index: "05",
    domains: ["web"],
    category: {
      id: "Web App · Operational PWA",
      en: "Web App · Operational PWA",
    },
    title: {
      id: "AntriCas & EV Fleet Queue Ops",
      en: "AntriCas & EV Fleet Queue Ops",
    },
    summary: {
      id: [
        "Arsitektur ",
        { anchor: "PWA" },
        " mobile-first dan transfer state ",
        { anchor: "QR" },
        " lokal untuk koordinasi antrean driver EV & charging station.",
      ],
      en: [
        "Mobile-first ",
        { anchor: "PWA" },
        " and local ",
        { anchor: "QR" },
        " state-handoff architecture for EV driver dispatch and charging-station queues.",
      ],
    },
    stackAnchors: ["Next.js", "TypeScript", "PWA", "QR Scanner", "lz-string"],
    metrics: [
      { value: 1, suffix: "-tap", label: { id: "Panggil Antrean", en: "Call Next Queue" } },
      { value: 0, suffix: "", label: { id: "Backend Berat", en: "Heavy Backend Req." } },
    ],
    problem: {
      id: [
        "Di lapangan, koordinasi antrean driver EV dan giliran pengisian daya sering mengandalkan chat manual yang rawan terlewat saat jam sibuk.",
      ],
      en: [
        "On the ground, EV driver dispatch and charging turns rely on manual group chats that get noisy during peak hours.",
      ],
    },
    constraints: [
      {
        id: [
          "Operator lapangan bekerja satu tangan di HP—tombol panggil utama harus besar, kontras, dan cepat.",
        ],
        en: [
          "Field operators work one-handed on phones—primary call actions must be large, crisp, and fast.",
        ],
      },
      {
        id: [
          "Sinyal di basement/parkiran sering goyang, sehingga state lokal yang ringan menjadi kunci.",
        ],
        en: [
          "Basement and station signals drop unpredictably, making lightweight local-first state essential.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Membangun ",
          { anchor: "AntriCas" },
          " sebagai ",
          { anchor: "PWA" },
          " lokal dengan kompresi state ",
          { anchor: "lz-string" },
          " dan serah terima antrean lewat ",
          { anchor: "QR" },
          " antar perangkat operator.",
        ],
        en: [
          "Built ",
          { anchor: "AntriCas" },
          " as a local-first ",
          { anchor: "PWA" },
          " with ",
          { anchor: "lz-string" },
          " state compression and ",
          { anchor: "QR" },
          " handoff across devices.",
        ],
      },
      {
        id: [
          "Memadukan tampilan papan antrean visual dengan pola komunikasi chat yang sudah akrab dipakai driver.",
        ],
        en: [
          "Paired visual queue tracking with familiar chat patterns drivers already use daily.",
        ],
      },
    ],
    outcome: {
      id: [
        "Menghasilkan prototipe operasional yang rapi dan tahan sinyal lemah; source code publik tersedia di GitHub untuk studi arsitektur.",
      ],
      en: [
        "Produced a lean, low-signal-safe operational prototype; public source code is available on GitHub.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Pemetaan alur antrean lapangan, desain UI satu tangan, dan implementasi PWA local-first.",
        en: "Field queue mapping, one-handed mobile UI design, and local-first PWA implementation.",
      },
      tradeOff: {
        id: "Memilih state lokal + transfer QR daripada backend real-time berat agar tetap jalan saat sinyal parkiran lemah.",
        en: "Picked local state + QR handoff over a heavy live backend so operators keep moving in low-signal basements.",
      },
    },
    diagramKey: "antricas",
    repoUrl: "https://github.com/5leepy/antrian-hp",
  },
  {
    slug: "muara",
    index: "06",
    domains: ["web", "automation"],
    category: {
      id: "Web App · Full-Stack",
      en: "Web App · Full-Stack",
    },
    title: {
      id: "Muara — MUA Operations Suite",
      en: "Muara — MUA Operations Suite",
    },
    summary: {
      id: [
        "Aplikasi manajemen bisnis jasa (jadwal, invoice, alur WA, offline-first) dengan ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Drizzle" },
        ", ",
        { anchor: "Neon Postgres" },
        ", dan batas modul CI.",
      ],
      en: [
        "Service-business operations suite (bookings, invoicing, WA workflow, offline-first) built with ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Drizzle" },
        ", ",
        { anchor: "Neon Postgres" },
        ", and CI boundary checks.",
      ],
    },
    stackAnchors: ["Next.js", "Drizzle", "Neon Postgres", "NextAuth", "AGENTS.md"],
    metrics: [
      { value: 0, suffix: "", label: { id: "Pelanggaran Modul", en: "Boundary Violations" } },
      { value: 1, suffix: "st", label: { id: "Offline-First Sync", en: "Offline-First UX" } },
    ],
    problem: {
      id: [
        "Bisnis jasa kreatif sering kesulitan melacak jadwal booking, termin pembayaran, invoice rapi, dan briefing tim yang tercecer di chat.",
      ],
      en: [
        "Creative service businesses juggle scattered bookings, partial payments, invoices, and team briefings across chat threads.",
      ],
    },
    constraints: [
      {
        id: [
          "Tampilan mobile harus bersih dan hasil ekspor PNG invoice tidak boleh bocor elemen UI seperti tombol salin.",
        ],
        en: [
          "Mobile screens must stay crisp and exported invoice PNGs must never leak stray UI buttons.",
        ],
      },
      {
        id: [
          "Codebase multi-modul membutuhkan kontrak arsitektur yang dijaga CI agar perubahan tetap terisolasi.",
        ],
        en: [
          "Multi-module codebase requires CI-checked architectural contracts so changes stay isolated.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Membangun fondasi full-stack ",
          { anchor: "Next.js" },
          " + ",
          { anchor: "Drizzle" },
          " ORM + ",
          { anchor: "Neon Postgres" },
          " dengan sinkronisasi offline-first.",
        ],
        en: [
          "Built a full-stack ",
          { anchor: "Next.js" },
          " + ",
          { anchor: "Drizzle" },
          " ORM + ",
          { anchor: "Neon Postgres" },
          " foundation with offline-first sync.",
        ],
      },
      {
        id: [
          "Menetapkan aturan ",
          { anchor: "AGENTS.md" },
          " RFC 2119 yang diverifikasi otomatis lewat script CI ",
          { anchor: "verify-worker-boundaries.mjs" },
          ".",
        ],
        en: [
          "Enforced RFC 2119 ",
          { anchor: "AGENTS.md" },
          " module rules automatically via ",
          { anchor: "verify-worker-boundaries.mjs" },
          " in CI.",
        ],
      },
    ],
    outcome: {
      id: [
        "Menjadi fondasi produk operasional bisnis yang rapi, tahan regresi, dan siap dikembangkan bertahap.",
      ],
      en: [
        "Serves as a clean, regression-resistant business ops foundation ready to grow incrementally.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Desain alur bisnis, QA UX mobile/invoice, skema database, dan kontrak boundary CI.",
        en: "Business flow design, mobile/invoice UX QA, database schema, and CI boundary governance.",
      },
      tradeOff: {
        id: "Investasi awal menulis boundary check CI—sedikit lebih ketat di depan, tapi menjaga codebase tetap bersih jangka panjang.",
        en: "Upfront CI boundary checks add minor friction early while keeping the codebase clean long-term.",
      },
    },
    diagramKey: "muara",
  },
  {
    slug: "printing-ops",
    index: "07",
    domains: ["automation"],
    category: {
      id: "Automation · Zero-LLM",
      en: "Automation · Zero-LLM",
    },
    title: {
      id: "Zero-Token Printing Stock Ops",
      en: "Zero-Token Printing Stock Ops",
    },
    summary: {
      id: [
        "Monitoring stok bahan baku usaha percetakan Surabaya via ",
        { anchor: "GoWA" },
        " dan dashboard read-only—sengaja ",
        { anchor: "tanpa LLM" },
        " agar 0 biaya token.",
      ],
      en: [
        "Raw-material stock tracking for a Surabaya print shop via ",
        { anchor: "GoWA" },
        " and a read-only dashboard—deliberately ",
        { anchor: "zero-LLM" },
        " for zero token bills.",
      ],
    },
    stackAnchors: ["GoWA", "Webhook", "Parser", "Dashboard", "Docker"],
    metrics: [
      { value: 0, suffix: " tok", label: { id: "Biaya Token AI", en: "LLM Token Cost" } },
      { value: 100, suffix: "%", label: { id: "Deterministik", en: "Deterministic" } },
    ],
    problem: {
      id: [
        "Operator percetakan butuh mencatat pemakaian bahan baku langsung dari HP tanpa membuka ERP rumit, sementara pemilik butuh peringatan dini sebelum stok habis.",
      ],
      en: [
        "Print-shop staff needed quick stock logging from phones without complex ERP screens, while owners needed alerts before materials ran dry.",
      ],
    },
    constraints: [
      {
        id: [
          "Angka stok tidak boleh meleset dan usaha tidak perlu dibebani biaya API bulanan.",
        ],
        en: [
          "Stock counts cannot drift and the business should not carry recurring LLM API fees.",
        ],
      },
      {
        id: [
          "Webhook ",
          { anchor: "GoWA" },
          " multi-URL berjalan paralel bersama ",
          { anchor: "n8n" },
          " tanpa bentrok.",
        ],
        en: [
          "Multi-URL ",
          { anchor: "GoWA" },
          " webhooks coexist cleanly alongside existing ",
          { anchor: "n8n" },
          " flows.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Pesan WA berformat standar masuk lewat ",
          { anchor: "GoWA" },
          " → parser deterministik memvalidasi SKU & jumlah → mencatat transaksi stok.",
        ],
        en: [
          "Standardized WhatsApp entries flow through ",
          { anchor: "GoWA" },
          " → deterministic parser validates SKU & quantity → logs stock ledger.",
        ],
      },
      {
        id: [
          "Dashboard web read-only menampilkan stok terkini, riwayat, ekspor CSV, dan alert WA otomatis saat menyentuh batas minimum.",
        ],
        en: [
          "Read-only web dashboard shows live stock, history, CSV export, and automated WA low-stock alerts.",
        ],
      },
    ],
    outcome: {
      id: [
        "Solusi operasional yang cepat, nol biaya token, dan langsung masuk ke kebiasaan chat tim produksi.",
      ],
      en: [
        "Fast, zero-token operational tracking that fits straight into the staff's existing chat routine.",
      ],
    },
    behindTheWork: {
      myRole: {
        id: "Pemetaan alur produksi percetakan, desain format input WA, parser transaksi, dan dashboard.",
        en: "Print-shop workflow mapping, WA input format design, transaction parser, and read-only dashboard.",
      },
      tradeOff: {
        id: "Sengaja menolak pakai LLM demi akurasi stok 100% dan Rp0 biaya token bulanan.",
        en: "Deliberately skipped LLMs for 100% deterministic accuracy and zero recurring token spend.",
      },
    },
    diagramKey: "printing-ops",
  },
];

export function getCaseStudyBySlug(
  slug: string | null | undefined
): CaseStudy | undefined {
  if (!slug) return undefined;
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export type { CaseStudySlug };
