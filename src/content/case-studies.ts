import type { CaseStudy, CaseStudySlug } from "@/content/types";

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "thinkbox",
    index: "01",
    category: {
      id: "Infrastructure & Automation",
      en: "Infrastructure & Automation",
    },
    title: {
      id: "Thinkbox — Homelab 24/7, n8n & Local AI",
      en: "Thinkbox — 24/7 Homelab, n8n & Local AI",
    },
    summary: {
      id: [
        "Laptop ThinkPad bekas (RAM 16 GB) diubah jadi server ",
        { anchor: "Debian 13" },
        " dengan 20+ container ",
        { anchor: "Docker" },
        ", bot kontrol ",
        { anchor: "GoWA" },
        ", dan eksperimen ",
        { anchor: "AI agent" },
        ".",
      ],
      en: [
        "A recycled ThinkPad (16 GB RAM) running ",
        { anchor: "Debian 13" },
        " with 20+ ",
        { anchor: "Docker" },
        " containers, a ",
        { anchor: "GoWA" },
        " ops bot, and ",
        { anchor: "AI agent" },
        " experiments.",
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
        "Butuh lingkungan server pribadi yang hemat listrik untuk otomasi harian, media keluarga, arsip dokumen, dan tempat menguji ",
        { anchor: "Docker" },
        " stack tanpa sewa server mahal tiap bulan.",
      ],
      en: [
        "Needed a low-power personal server for daily automation, family media, document archiving, and testing ",
        { anchor: "Docker" },
        " stacks without recurring heavy cloud bills.",
      ],
    },
    constraints: [
      {
        id: [
          "Hardware apa adanya: ThinkPad E14 Gen 1, RAM 16 GB, thermal laptop yang harus dijaga.",
        ],
        en: [
          "Existing hardware only: ThinkPad E14 Gen 1, 16 GB RAM, strict laptop thermals.",
        ],
      },
      {
        id: [
          "Semua akses internal lewat ",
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
          " with zero LAN IPs or credentials exposed publicly.",
        ],
      },
      {
        id: [
          "Pemisahan hak akses bot kontrol server (Admin vs Member) dengan rate-limiter.",
        ],
        en: [
          "Role separation on server-control commands (Admin vs Member) with rate limiting.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Dikelola dari workspace berbasis ",
          { anchor: "AGENTS.md" },
          ", runbook terstruktur, dan custom skill ",
          { anchor: "thinkbox-deploy" },
          " supaya deploy & health check konsisten.",
        ],
        en: [
          "Operated via an ",
          { anchor: "AGENTS.md" },
          " workspace, structured runbooks, and a custom ",
          { anchor: "thinkbox-deploy" },
          " skill for repeatable deployments.",
        ],
      },
      {
        id: [
          "Alur ",
          { anchor: "n8n" },
          " + ",
          { anchor: "GoWA" },
          " untuk cek disk, restart service, alert Uptime Kuma, auto-backup mingguan, dan perintah download via chat.",
        ],
        en: [
          "Connected ",
          { anchor: "n8n" },
          " + ",
          { anchor: "GoWA" },
          " for disk checks, service restarts, Uptime Kuma alerts, weekly auto-backups, and chat commands.",
        ],
      },
      {
        id: [
          "Eksperimen terpisah di VPS pribadi: ",
          { anchor: "Hermes Agent" },
          " + model open-weight (",
          { anchor: "Gemma 4" },
          ") sambil menjaga batas TPM dan biaya.",
        ],
        en: [
          "Parallel VPS experiment: ",
          { anchor: "Hermes Agent" },
          " + open-weight models (",
          { anchor: "Gemma 4" },
          ") while tracking TPM limits and cost.",
        ],
      },
    ],
    outcome: {
      id: [
        "Server berjalan stabil 24/7 sebagai tulang punggung otomasi pribadi sekaligus sandbox nyata buat belajar ops, jaringan, dan ",
        { anchor: "AI workflow" },
        " tanpa risiko di server produksi.",
      ],
      en: [
        "Runs reliably 24/7 as the backbone for personal automation and a real-world sandbox for ops, networking, and ",
        { anchor: "AI workflows" },
        ".",
      ],
    },
    humanVsAi: {
      human: {
        id: "Memilih ThinkPad bekas (16 GB) dibanding cloud mahal, menetapkan aturan role Admin/Member, serta mengaudit disk & keamanan lokal.",
        en: "Chose a recycled 16 GB ThinkPad over recurring cloud costs, defined Admin/Member bot rules, and audited disk/security limits.",
      },
      ai: {
        id: "Merapikan runbook, menyusun custom skill thinkbox-deploy, dan membantu debugging Docker/Caddy/n8n lintas sesi.",
        en: "Structured runbooks, authored the thinkbox-deploy skill, and assisted Docker/Caddy/n8n troubleshooting across sessions.",
      },
    },
    contextNote: {
      label: {
        id: "THINKBOX GUARDRAIL",
        en: "THINKBOX GUARDRAIL",
      },
      body: {
        id: [
          "Seluruh alamat IP lokal, subnet, dan token webhook sengaja dibersihkan dari studi kasus ini. Dokumentasi aslinya dikunci di repo privat dengan aturan ",
          { anchor: "read-only" },
          " sebelum mutasi.",
        ],
        en: [
          "All local IPs, subnets, and webhook tokens are stripped from this public case study. Real runbooks stay in a private repo guarded by ",
          { anchor: "read-only" },
          " audits first.",
        ],
      },
    },
    diagramKey: "thinkbox",
  },
  {
    slug: "antricas",
    index: "02",
    category: {
      id: "Operational PWA & Bots",
      en: "Operational PWA & Bots",
    },
    title: {
      id: "AntriCas & EV Fleet Queue Ops",
      en: "AntriCas & EV Fleet Queue Ops",
    },
    summary: {
      id: [
        "Koordinasi antrean armada taksi listrik & charging station berbasis ",
        { anchor: "PWA" },
        " mobile-first dan transfer ",
        { anchor: "QR" },
        " lokal.",
      ],
      en: [
        "Mobile-first ",
        { anchor: "PWA" },
        " and local ",
        { anchor: "QR" },
        " transfer architecture for EV taxi fleet queues and charging stations.",
      ],
    },
    stackAnchors: ["Next.js", "TypeScript", "PWA", "QR Scanner", "lz-string"],
    metrics: [
      { value: 1, suffix: "-tap", label: { id: "Panggil Antrean", en: "Call Next Queue" } },
      { value: 0, suffix: "", label: { id: "Setup Berat", en: "Heavy Backend Req." } },
    ],
    problem: {
      id: [
        "Di lapangan, koordinasi antrean driver EV dan giliran pengisian daya di SPKLU sering mengandalkan chat manual yang rawan terlewat saat jam ramai.",
      ],
      en: [
        "On the ground, EV driver dispatch and charging-station turns rely heavily on manual group chats that become noisy during peak hours.",
      ],
    },
    constraints: [
      {
        id: [
          "Operator lapangan kerja pakai HP satu tangan—tombol aksi utama harus besar, kontras, dan cepat.",
        ],
        en: [
          "Field operators work one-handed on phones—primary actions must be large, crisp, and fast.",
        ],
      },
      {
        id: [
          "Jaringan di basement/parkiran bisa tidak stabil, sehingga state lokal dan sinkronisasi ringan jadi krusial.",
        ],
        en: [
          "Basement and station signals drop unpredictably, so lightweight local-first state matters.",
        ],
      },
      {
        id: [
          "Detail internal operator dan endpoint privat tidak ditampilkan di studi kasus publik.",
        ],
        en: [
          "Internal operator specifics and private endpoints stay redacted from the public write-up.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Merancang ",
          { anchor: "AntriCas" },
          " sebagai ",
          { anchor: "PWA" },
          " lokal dengan kompresi state via ",
          { anchor: "lz-string" },
          " dan serah terima antrean pakai ",
          { anchor: "QR" },
          " antar perangkat operator.",
        ],
        en: [
          "Designed ",
          { anchor: "AntriCas" },
          " as a local-first ",
          { anchor: "PWA" },
          " using ",
          { anchor: "lz-string" },
          " state compression and ",
          { anchor: "QR" },
          " handoff across operator devices.",
        ],
      },
      {
        id: [
          "Menyandingkan eksperimen dashboard antrean real-time dengan pola UX chat yang sudah akrab dipakai driver sehari-hari.",
        ],
        en: [
          "Paired the queue dashboard experiment with the familiar chat habits drivers already rely on daily.",
        ],
      },
    ],
    outcome: {
      id: [
        "Alur panggil dan pantau antrean jadi lebih visual dan terstruktur—mengurangi salah urutan tanpa memaksa driver belajar aplikasi yang rumit.",
      ],
      en: [
        "Made queue visibility and call-outs faster and clearer without forcing drivers to learn complex new software.",
      ],
    },
    humanVsAi: {
      human: {
        id: "Memetakan friksi nyata antrean SPKLU & kerja satu tangan operator, lalu memilih pola QR lokal tahan sinyal lemah.",
        en: "Mapped real EV station bottlenecks and one-handed operator habits, choosing low-signal-safe QR state handoff.",
      },
      ai: {
        id: "Mempercepat implementasi PWA mobile-first, kompresi state lz-string, dan tata letak tombol kontras tinggi.",
        en: "Accelerated mobile-first PWA scaffolding, lz-string state compression, and high-contrast control layout.",
      },
    },
    contextNote: {
      label: {
        id: "ARCHITECTURE NOTE",
        en: "ARCHITECTURE NOTE",
      },
      body: {
        id: [
          "Studi kasus ini fokus ke arsitektur ",
          { anchor: "PWA" },
          " dan keputusan UX lapangan. Logika privat operasional dan nama internal armada sengaja dihilangkan demi keamanan.",
        ],
        en: [
          "Focused strictly on ",
          { anchor: "PWA" },
          " architecture and field UX trade-offs. Private operational logic and internal fleet identifiers are intentionally omitted.",
        ],
      },
    },
    diagramKey: "antricas",
    liveUrl: "https://antrian-greensm.vercel.app",
    repoUrl: "https://github.com/5leepy/antrian-hp",
  },
  {
    slug: "papafadhel",
    index: "03",
    category: {
      id: "Community Product",
      en: "Community Product",
    },
    title: {
      id: "PAPAFADHEL Padel — Americano 21 PWA",
      en: "PAPAFADHEL Padel — Americano 21 PWA",
    },
    summary: {
      id: [
        "Aplikasi komunitas padel dengan algoritma rotasi 4-tier yang adil dan scoreboard courtside layar penuh berbasis ",
        { anchor: "Supabase" },
        " & ",
        { anchor: "motion" },
        ".",
      ],
      en: [
        "Padel community app featuring a fair 4-tier rotation algorithm and a full-screen courtside scoreboard powered by ",
        { anchor: "Supabase" },
        " & ",
        { anchor: "motion" },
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
        "Mencatat skor dan membagi rotasi partner/lawan secara manual di grup chat sering bikin pemain nunggu dobel, pasangan itu-itu saja, dan layar HP mati di pinggir lapangan.",
      ],
      en: [
        "Tracking scores and rotating partners manually caused double-rests, repeated matchups, and phone screens locking mid-match courtside.",
      ],
    },
    constraints: [
      {
        id: [
          "Dipakai langsung di tepi lapangan: orientasi vertikal/horizontal, layar tidak boleh redup (",
          { anchor: "Wake Lock" },
          "), input cepat tap +1 / swipe -1.",
        ],
        en: [
          "Used courtside in real matches: portrait/landscape layouts, ",
          { anchor: "Wake Lock" },
          " active, tap +1 / swipe -1 scoring.",
        ],
      },
      {
        id: [
          "Grup 8+ pemain termasuk pemain telat harus tetap seimbang tanpa bikin rotasi terkunci.",
        ],
        en: [
          "8+ players including late joiners must rotate fairly without locking pairings.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Diskusi dan audit log sesi nyata bareng ",
          { anchor: "Antigravity" },
          " untuk mendeteksi kenapa pasangan sempat stuck, lalu merancang rotasi 4-tier (anti-double-rest, batas 2 match beruntun, auto-mix, dan balancing tipis).",
        ],
        en: [
          "Audited real match logs with ",
          { anchor: "Antigravity" },
          " to catch pairing lockups, then tuned a 4-tier rotation (anti-double-rest, max 2 consecutive games, auto-mix, subtle strength balance).",
        ],
      },
      {
        id: [
          "Menambahkan pengunci PIN sesi, antrean skor tahan koneksi goyang, serta halaman podium & arsip.",
        ],
        en: [
          "Added session PIN locks, offline-tolerant score queuing, plus podium and session archives.",
        ],
      },
    ],
    outcome: {
      id: [
        "Dipakai rutin komunitas padel di Surabaya—mengubah manajemen turnamen santai dari rekap WA manual jadi scoreboard digital yang ringan dan seru dipakai.",
      ],
      en: [
        "Used live by the Surabaya padel community—turning chaotic chat tallies into a responsive courtside scoreboard.",
      ],
    },
    humanVsAi: {
      human: {
        id: "Menemukan pola pasangan yang stuck dari sesi main asli, menetapkan batas 2 match beruntun, dan menguji kenyamanan di pinggir lapangan.",
        en: "Spotted real pairing lockups from live games, set the 2-game cap, and validated usability courtside.",
      },
      ai: {
        id: "Membantu merumuskan & mensimulasikan logika rotasi 4-tier, PIN sesi, serta transisi scoreboard.",
        en: "Helped formulate and simulate the 4-tier rotation logic, session PIN locks, and scoreboard motion.",
      },
    },
    contextNote: {
      label: {
        id: "SIMULATION FIRST",
        en: "SIMULATION FIRST",
      },
      body: {
        id: [
          "Algoritma pairing tidak langsung diklaim beres—setiap revisi disimulasikan dulu dengan log pertandingan kemarin untuk menguji seberapa merata distribusi partner & waktu istirahatnya.",
        ],
        en: [
          "Every rotation tweak was simulated against real past match logs before shipping to check partner variety and rest fairness.",
        ],
      },
    },
    diagramKey: "papafadhel",
    liveUrl: "https://papafadhel-padel.vercel.app",
  },
  {
    slug: "muara",
    index: "04",
    category: {
      id: "Full-Stack Business App",
      en: "Full-Stack Business App",
    },
    title: {
      id: "Muara — MUA Operations Suite",
      en: "Muara — MUA Operations Suite",
    },
    summary: {
      id: [
        "Platform manajemen bisnis MUA (jadwal, invoice, alur WA, offline-first) yang dibangun dengan ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Drizzle" },
        ", ",
        { anchor: "Neon" },
        ", dan kontrak ",
        { anchor: "AGENTS.md" },
        " RFC 2119.",
      ],
      en: [
        "MUA business operations platform (calendar, invoicing, WA workflow, offline-first) built with ",
        { anchor: "Next.js" },
        ", ",
        { anchor: "Drizzle" },
        ", ",
        { anchor: "Neon" },
        ", and RFC 2119 ",
        { anchor: "AGENTS.md" },
        " guardrails.",
      ],
    },
    stackAnchors: ["Next.js", "Drizzle", "Neon Postgres", "NextAuth", "AGENTS.md"],
    metrics: [
      { value: 0, suffix: "", label: { id: "AI Slop Leaks", en: "Boundary Violations" } },
      { value: 1, suffix: "st", label: { id: "Offline-First Sync", en: "Offline-First UX" } },
    ],
    problem: {
      id: [
        "Bisnis jasa kreatif seperti MUA sering kewalahan melacak jadwal booking, termin pembayaran, pembuatan invoice rapi, dan briefing tim yang tercecer di chat.",
      ],
      en: [
        "Service businesses like makeup studios juggle scattered bookings, partial payments, invoices, and team briefings across chat threads.",
      ],
    },
    constraints: [
      {
        id: [
          "Tampilan mobile harus rapi dan ringan; bug kecil seperti tombol 'Salin Rekening' ikut ter-export ke gambar PNG invoice harus benar-benar bersih.",
        ],
        en: [
          "Mobile views must stay crisp; subtle bugs like UI buttons accidentally leaking into exported PNG invoices must be eliminated.",
        ],
      },
      {
        id: [
          "Pengembangan bareng banyak sesi ",
          { anchor: "AI agent" },
          " butuh kontrak arsitektur ketat agar kode tidak melar atau tabrakan.",
        ],
        en: [
          "Multi-session ",
          { anchor: "AI agent" },
          " development requires strict architectural contracts so modules never collide.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Arsitektur full-stack ",
          { anchor: "Next.js" },
          " + ",
          { anchor: "Drizzle" },
          " ORM + ",
          { anchor: "Neon Postgres" },
          " dengan skema terstruktur.",
        ],
        en: [
          "Full-stack ",
          { anchor: "Next.js" },
          " + ",
          { anchor: "Drizzle" },
          " ORM + ",
          { anchor: "Neon Postgres" },
          " foundation with clean relational schema.",
        ],
      },
      {
        id: [
          "Merancang ",
          { anchor: "AGENTS.md" },
          " Level-0 memakai kata kunci RFC 2119 (MUST / MUST NOT) dan script CI ",
          { anchor: "verify-worker-boundaries.mjs" },
          ".",
        ],
        en: [
          "Authored a Level-0 ",
          { anchor: "AGENTS.md" },
          " protocol using RFC 2119 keywords (MUST / MUST NOT) enforced by ",
          { anchor: "verify-worker-boundaries.mjs" },
          ".",
        ],
      },
    ],
    outcome: {
      id: [
        "Menjadi fondasi produk SaaS yang tumbuh bertahap—membuktikan bahwa disiplin governance membuat kerja bareng ",
        { anchor: "AI agent" },
        " tetap bersih dalam jangka panjang.",
      ],
      en: [
        "Serves as a clean evolving product foundation—proving disciplined governance keeps ",
        { anchor: "AI agent" },
        "-built code maintainable.",
      ],
    },
    humanVsAi: {
      human: {
        id: "Menangkap bug UX nyata (tombol salin ikut ter-export ke PNG invoice) dan mengunci kontrak arsitektur lintas modul.",
        en: "Caught real UX flaws (copy button leaking into exported invoice PNGs) and set cross-module boundaries.",
      },
      ai: {
        id: "Menulis skema Drizzle/Neon, fitur offline-first, dan CI verifier sesuai aturan AGENTS.md RFC 2119.",
        en: "Implemented Drizzle/Neon schemas, offline-first flows, and CI verifiers under RFC 2119 AGENTS.md rules.",
      },
    },
    contextNote: {
      label: {
        id: "AI GOVERNANCE",
        en: "AI GOVERNANCE",
      },
      body: {
        id: [
          "Nama bisnis klien privat disamarkan. Nilai jual rekayasanya ada di boundary check otomatis yang mencegah ",
          { anchor: "AI agent" },
          " menyentuh file di luar wilayah tugasnya.",
        ],
        en: [
          "Private client details are generalized. The engineering highlight is automated boundary enforcement preventing ",
          { anchor: "AI agents" },
          " from drifting out of scope.",
        ],
      },
    },
    diagramKey: "muara",
  },
  {
    slug: "printing-ops",
    index: "05",
    category: {
      id: "Pragmatic No-AI Automation",
      en: "Pragmatic No-AI Automation",
    },
    title: {
      id: "Zero-Token Printing Stock Ops",
      en: "Zero-Token Printing Stock Ops",
    },
    summary: {
      id: [
        "Monitoring bahan baku usaha percetakan di Surabaya via ",
        { anchor: "GoWA" },
        " dan dashboard read-only—sengaja dibuat ",
        { anchor: "tanpa LLM" },
        " agar 0 biaya token.",
      ],
      en: [
        "Raw-material stock monitoring for a Surabaya printing business via ",
        { anchor: "GoWA" },
        " and a read-only dashboard—deliberately built ",
        { anchor: "zero-LLM" },
        " for zero token cost.",
      ],
    },
    stackAnchors: ["GoWA", "Webhook", "Parser", "Dashboard", "Docker"],
    metrics: [
      { value: 0, suffix: " tok", label: { id: "Biaya Token AI", en: "LLM Token Cost" } },
      { value: 100, suffix: "%", label: { id: "Deterministik", en: "Deterministic" } },
    ],
    problem: {
      id: [
        "Operator percetakan butuh mencatat pemakaian bahan baku langsung dari HP tanpa membuka aplikasi ERP yang ribet, sementara pemilik butuh peringatan sebelum stok habis.",
      ],
      en: [
        "Print-shop staff needed fast stock logging from phones without clunky ERP screens, while owners needed alerts before stock ran dry.",
      ],
    },
    constraints: [
      {
        id: [
          "Tidak boleh ada halusinasi angka stok dan tidak perlu biaya langganan API LLM bulanan.",
        ],
        en: [
          "Zero tolerance for hallucinated stock counts and no monthly LLM API budget needed.",
        ],
      },
      {
        id: [
          "Webhook ",
          { anchor: "GoWA" },
          " berjalan paralel (multi-URL) agar tidak mengganggu otomasi ",
          { anchor: "n8n" },
          " yang sudah ada.",
        ],
        en: [
          "Multi-URL ",
          { anchor: "GoWA" },
          " webhooks must coexist alongside existing ",
          { anchor: "n8n" },
          " automations without conflicts.",
        ],
      },
      {
        id: [
          "Identitas klien disamarkan sebagai Surabaya Printing Business.",
        ],
        en: [
          "Client identity is anonymized as a Surabaya Printing Business.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Format teks standar WhatsApp masuk melalui ",
          { anchor: "GoWA" },
          " → parser deterministik memvalidasi kode barang & jumlah → simpan riwayat transaksi.",
        ],
        en: [
          "Standardized WhatsApp messages flow through ",
          { anchor: "GoWA" },
          " → deterministic parser validates SKU & quantity → logs transaction history.",
        ],
      },
      {
        id: [
          "Dashboard web read-only menampilkan stok terkini, riwayat, ekspor CSV, dan alert WA otomatis saat mencapai batas minimum.",
        ],
        en: [
          "Read-only web dashboard shows live inventory, history, CSV export, and automated WA low-stock alerts.",
        ],
      },
    ],
    outcome: {
      id: [
        "Solusi paling ramping untuk lantai produksi: nol biaya token, respons instan, dan tetap memakai aplikasi chat yang sudah dipakai tim setiap hari.",
      ],
      en: [
        "Leanest possible shop-floor fit: zero token bills, instant responses, and zero retraining beyond the chat app staff already use.",
      ],
    },
    humanVsAi: {
      human: {
        id: "Sengaja menolak pakai LLM demi akurasi stok 100% dan nol biaya token bulanan bagi pemilik percetakan.",
        en: "Deliberately rejected LLMs for 100% stock accuracy and zero monthly token spend for the print shop.",
      },
      ai: {
        id: "Membantu scaffold parser webhook GoWA, skema transaksi, dashboard read-only, dan alert otomatis.",
        en: "Scaffolded the GoWA webhook parser, transaction schema, read-only dashboard, and automated alerts.",
      },
    },
    contextNote: {
      label: {
        id: "WHY NO AI HERE",
        en: "WHY NO AI HERE",
      },
      body: {
        id: [
          "Justru di portofolio AI, proyek ",
          { anchor: "zero-LLM" },
          " ini penting: membuktikan kita pakai AI karena memang cocok, bukan karena ikut tren.",
        ],
        en: [
          "In an AI-focused portfolio, a ",
          { anchor: "zero-LLM" },
          " build proves judgment—picking AI when it fits, not by default.",
        ],
      },
    },
    diagramKey: "printing-ops",
  },
  {
    slug: "field-tinkering",
    index: "06",
    category: {
      id: "Hardware & Networking",
      en: "Hardware & Networking",
    },
    title: {
      id: "Beyond Software — Field & Hardware Tinkering",
      en: "Beyond Software — Field & Hardware Tinkering",
    },
    summary: {
      id: [
        "Custom launcher head unit Android Honda HR-V, optimasi router & ",
        { anchor: "AdGuard" },
        " (125 → 205 Mbps), instalasi ",
        { anchor: "UniFi" },
        "/CCTV, sampai eksperimen ",
        { anchor: "ESP32" },
        ".",
      ],
      en: [
        "Custom Android head-unit launcher (Honda HR-V), router & ",
        { anchor: "AdGuard" },
        " tuning (125 → 205 Mbps), ",
        { anchor: "UniFi" },
        "/CCTV field work, and ",
        { anchor: "ESP32" },
        " IoT experiments.",
      ],
    },
    stackAnchors: ["Android T3", "ZTE F670L", "AdGuard", "UniFi", "Hikvision", "ESP32"],
    metrics: [
      { value: 205, suffix: " Mbps", label: { id: "Peak (dari 125 Mbps)", en: "Peak (from 125 Mbps)" } },
      { value: 100, suffix: "%", label: { id: "Rollback Ready", en: "Rollback Ready" } },
    ],
    problem: {
      id: [
        "Banyak masalah teknis nyata nggak berhenti di browser—mulai dari jaringan Wi-Fi rumah yang Double NAT, head unit mobil yang lemot, sampai SOP mesin absensi kantor.",
      ],
      en: [
        "Real technical problems rarely stay inside a browser—Double NAT home Wi-Fi, sluggish car head units, and office attendance-terminal SOPs all need hands-on debugging.",
      ],
    },
    constraints: [
      {
        id: [
          "Perangkat harus tetap aman di-rollback (backup & script rollback disiapkan sebelum ubah launcher mobil).",
        ],
        en: [
          "Every hardware tweak needs a clean rollback path (backups and restore scripts before touching the car launcher).",
        ],
      },
      {
        id: [
          "Optimasi DNS/Wi-Fi rumah tidak boleh mengganggu aplikasi penting keluarga.",
        ],
        en: [
          "Home DNS/Wi-Fi tuning must never break everyday household apps.",
        ],
      },
    ],
    workflow: [
      {
        id: [
          "Menggandeng ",
          { anchor: "AI" },
          " sebagai partner diagnosa topologi nyata: membaca konfigurasi, menguji asumsi port/WAN, hingga dokumentasi 3 file runbook jaringan.",
        ],
        en: [
          "Used ",
          { anchor: "AI" },
          " to diagnose real network topology: tracing WAN/port assumptions and writing 3 clean network runbooks.",
        ],
      },
      {
        id: [
          "Merakit custom launcher & script kontrol untuk Android head unit Allwinner T3 (Honda HR-V 2018), serta riset perangkat ",
          { anchor: "ESP32" },
          " & mesin absensi ",
          { anchor: "Hikvision" },
          ".",
        ],
        en: [
          "Built a custom launcher and control/rollback scripts for an Allwinner T3 head unit (Honda HR-V 2018), plus ",
          { anchor: "ESP32" },
          " and ",
          { anchor: "Hikvision" },
          " terminal setups.",
        ],
      },
    ],
    outcome: {
      id: [
        "Throughput internet naik dari ~125 ke 205 Mbps tanpa bridge mode, head unit mobil lebih lega, dan seluruh langkah terdokumentasi di logbook publik.",
      ],
      en: [
        "Home throughput jumped from ~125 to 205 Mbps without bridge mode, the car unit runs cleaner, and key lessons live in the public logbook.",
      ],
    },
    humanVsAi: {
      human: {
        id: "Menyambungkan perangkat langsung ke jaringan, menetapkan syarat aman keluarga (Shopee tidak boleh error), dan menyiapkan rollback.",
        en: "Hooked up hardware directly, enforced household safety rules (apps stay unbroken), and kept rollback scripts ready.",
      },
      ai: {
        id: "Partner diagnosa Double NAT/DNS, membantu merapikan script kontrol Android T3, dan menyusun runbook jaringan.",
        en: "Partnered on Double NAT/DNS diagnostics, Android T3 control scripts, and clean network runbooks.",
      },
    },
    contextNote: {
      label: {
        id: "MINDSET NOTE",
        en: "MINDSET NOTE",
      },
      body: {
        id: [
          "Dari ngoprek CVT motor, USB panel mobil, sampai ",
          { anchor: "Docker" },
          " dan ",
          { anchor: "Next.js" },
          "—polanya selalu sama: pegang barangnya, cek batasnya, pahami lewat praktik.",
        ],
        en: [
          "From tuning CVT parts and car wiring to ",
          { anchor: "Docker" },
          " and ",
          { anchor: "Next.js" },
          "—the learning loop is identical: inspect the real thing, test limits, ship the fix.",
        ],
      },
    },
    diagramKey: "field-tinkering",
    liveUrl: "https://5leepy.github.io",
  },
];

export function getCaseStudyBySlug(
  slug: string | null | undefined
): CaseStudy | undefined {
  if (!slug) return undefined;
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export type { CaseStudySlug };
