import type { SiteCopy } from "@/content/types";

export const SITE_COPY: SiteCopy = {
  nav: {
    availability: {
      id: "Terbuka untuk diskusi peran & proyek",
      en: "Available for select roles & projects",
    },
    contextMode: {
      id: "Context Mode",
      en: "Context Mode",
    },
    contextModeShort: {
      id: "Context",
      en: "Context",
    },
    contextModeHint: {
      id: "Ringkas ⇄ Di Balik Layar",
      en: "Summary ⇄ Behind the Work",
    },
    railSections: [
      { id: "capabilities", num: "01", label: { id: "What I Do", en: "What I Do" } },
      { id: "work", num: "02", label: { id: "Selected Work", en: "Selected Work" } },
      { id: "experience", num: "03", label: { id: "Experience", en: "Experience" } },
      { id: "ecosystem", num: "04", label: { id: "Elsewhere", en: "Elsewhere" } },
    ],
    linksHub: {
      id: "links.nadir.my.id",
      en: "links.nadir.my.id",
    },
    linkedin: {
      id: "LinkedIn",
      en: "LinkedIn",
    },
    paletteHint: {
      id: "Buka command palette",
      en: "Open command palette",
    },
    paletteTitle: {
      id: "Lompat Cepat",
      en: "Quick Jump",
    },
    palettePlaceholder: {
      id: "Cari proyek, bagian, atau aksi...",
      en: "Search projects, sections, or actions...",
    },
    paletteEmpty: {
      id: "Nggak ada hasil yang cocok.",
      en: "No matching items.",
    },
    sectionsGroup: {
      id: "Bagian",
      en: "Sections",
    },
    projectsGroup: {
      id: "Sistem & Karya",
      en: "Selected Work",
    },
    actionsGroup: {
      id: "Aksi",
      en: "Actions",
    },
    linksGroup: {
      id: "Ekosistem",
      en: "Ecosystem",
    },
    switchLangAction: {
      id: "Ganti bahasa ke English",
      en: "Switch language to Bahasa Indonesia",
    },
    toggleContextAction: {
      id: "Toggle Context Mode (C)",
      en: "Toggle Context Mode (C)",
    },
    copyEmailAction: {
      id: "Salin email nadir.mnahdi@gmail.com",
      en: "Copy email nadir.mnahdi@gmail.com",
    },
  },
  hero: {
    eyebrow: {
      id: "Surabaya, ID · IT Systems, Web & Automation",
      en: "Surabaya, ID · IT Systems, Web & Automation",
    },
    headline: {
      id: [
        "Beresin masalah operasional nyata—dari ",
        { anchor: "IT infra" },
        " & ",
        { anchor: "web app" },
        ", sampai ",
        { anchor: "automation." },
      ],
      en: [
        "Solving real operational problems—across ",
        { anchor: "IT infra" },
        ", ",
        { anchor: "web apps" },
        ", and practical ",
        { anchor: "automation." },
      ],
    },
    subcopy: {
      id: [
        "Berangkat dari kerja lapangan jaringan, CCTV, dan operasional harian. Aku membangun sistem yang masuk akal secara biaya, stabil di ",
        { anchor: "Linux" },
        "/",
        { anchor: "Docker" },
        " maupun browser, dan memanfaatkan ",
        { anchor: "AI" },
        " secara pragmatis saat memang mempercepat kerja.",
      ],
      en: [
        "Grounded in hands-on field work across networking, CCTV, and daily operations. I build cost-sensible systems that hold up on ",
        { anchor: "Linux" },
        "/",
        { anchor: "Docker" },
        " and in the browser—using ",
        { anchor: "AI" },
        " pragmatically where it genuinely speeds things up.",
      ],
    },
    primaryCta: {
      id: "Lihat Karya",
      en: "Selected Work",
    },
    secondaryLinks: {
      agency: {
        id: "tech.nadir.my.id",
        en: "tech.nadir.my.id",
      },
      logbook: {
        id: "5leepy.github.io",
        en: "5leepy.github.io",
      },
      linksHub: {
        id: "links.nadir.my.id",
        en: "links.nadir.my.id",
      },
    },
    contextHint: {
      id: [
        "Tekan ",
        { anchor: "C" },
        " untuk nyalakan ",
        { anchor: "Context Mode" },
        " (Ringkas ⇄ Di Balik Layar).",
      ],
      en: [
        "Press ",
        { anchor: "C" },
        " to toggle ",
        { anchor: "Context Mode" },
        " (Summary ⇄ Behind the Work).",
      ],
    },
    portraitCaption: {
      id: "Nadir Nahdi · Surabaya · @5leepy",
      en: "Nadir Nahdi · Surabaya · @5leepy",
    },
    portraitAlt: {
      id: "Potret Nadir Nahdi, praktisi IT Systems, Web & Automation di Surabaya",
      en: "Portrait of Nadir Nahdi, IT Systems, Web & Automation Builder in Surabaya",
    },
  },
  capabilities: {
    eyebrow: {
      id: "What I Do",
      en: "What I Do",
    },
    title: {
      id: "Tiga Hal yang Biasa Aku Tangani",
      en: "Three Areas I Work Across",
    },
    proofLabel: {
      id: "Bukti Lapangan",
      en: "Field Proof",
    },
    items: [
      {
        id: "infra",
        title: {
          id: "IT Infrastructure & Field Ops",
          en: "IT Infrastructure & Field Ops",
        },
        summary: {
          id: [
            "Desain, instalasi, dan troubleshooting jaringan ",
            { anchor: "Ubiquiti" },
            "/WiFi, CCTV ",
            { anchor: "Hikvision" },
            ", server ",
            { anchor: "Linux" },
            "/",
            { anchor: "Docker" },
            ", sampai SOP perangkat kantor.",
          ],
          en: [
            "Designing, installing, and troubleshooting ",
            { anchor: "Ubiquiti" },
            "/WiFi networks, ",
            { anchor: "Hikvision" },
            " CCTV, ",
            { anchor: "Linux" },
            "/",
            { anchor: "Docker" },
            " servers, and office hardware SOPs.",
          ],
        },
        stackAnchors: ["Ubiquiti", "CCTV", "Debian", "Docker", "Tailscale"],
        fieldProof: {
          id: "4 tahun Field Technician on-site + server ThinkPad 24/7 (20+ container) & optimasi router 125 → 205 Mbps.",
          en: "4 years on-site Field Technician + 24/7 ThinkPad server (20+ containers) & 125 → 205 Mbps router tuning.",
        },
      },
      {
        id: "web",
        title: {
          id: "Web & Internal Apps",
          en: "Web & Internal Apps",
        },
        summary: {
          id: [
            "Membangun website bisnis, dashboard operasional, dan ",
            { anchor: "PWA" },
            " mobile-first dengan ",
            { anchor: "Next.js" },
            ", ",
            { anchor: "TypeScript" },
            ", serta database ",
            { anchor: "Postgres" },
            ".",
          ],
          en: [
            "Building business sites, internal dashboards, and mobile-first ",
            { anchor: "PWA" },
            "s with ",
            { anchor: "Next.js" },
            ", ",
            { anchor: "TypeScript" },
            ", and ",
            { anchor: "Postgres" },
            ".",
          ],
        },
        stackAnchors: ["Next.js", "TypeScript", "PWA", "Supabase", "Drizzle"],
        fieldProof: {
          id: "PAPAFADHEL Padel (live), AntriCas EV Queue PWA, Muara MUA Suite, plus situs klien & proposal B2B.",
          en: "PAPAFADHEL Padel (live), AntriCas EV Queue PWA, Muara MUA Suite, plus client sites & B2B microsites.",
        },
      },
      {
        id: "automation",
        title: {
          id: "Automation & Practical AI",
          en: "Automation & Practical AI",
        },
        summary: {
          id: [
            "Merangkai alur kerja ",
            { anchor: "n8n" },
            ", bot ",
            { anchor: "GoWA" },
            " WhatsApp, pipeline katalog ",
            { anchor: "AI" },
            ", dan solusi deterministik saat ",
            { anchor: "tanpa LLM" },
            " justru lebih akurat.",
          ],
          en: [
            "Connecting ",
            { anchor: "n8n" },
            " workflows, ",
            { anchor: "GoWA" },
            " WhatsApp bots, ",
            { anchor: "AI" },
            " catalog pipelines, and deterministic parsers when ",
            { anchor: "zero-LLM" },
            " wins.",
          ],
        },
        stackAnchors: ["n8n", "GoWA", "Gemini API", "Google Drive", "Agents"],
        fieldProof: {
          id: "154+ visual katalog Al Hijaz Carpet, stok percetakan 0-token WA, dan bot kontrol server homelab.",
          en: "154+ Al Hijaz Carpet catalog visuals, zero-token print-shop WA stock tracker, and homelab ops bot.",
        },
      },
    ],
  },
  work: {
    eyebrow: {
      id: "Selected Work",
      en: "Selected Work",
    },
    title: {
      id: "Tujuh Sistem & Proyek Nyata",
      en: "Seven Real Systems & Client Builds",
    },
    intro: {
      id: [
        "Filter sesuai kebutuhanmu—sebagian punya repo publik, sebagian proyek klien tanpa source code publik tapi terdokumentasi rapi di studi kasus.",
      ],
      en: [
        "Filter by focus area—some ship with public repos, others are B2B or operational builds documented as case studies without exposing private code.",
      ],
    },
    filters: [
      { id: "all", label: { id: "Semua", en: "All" } },
      { id: "infra", label: { id: "IT & Infra", en: "IT & Infra" } },
      { id: "web", label: { id: "Web Apps", en: "Web Apps" } },
      { id: "automation", label: { id: "Automation", en: "Automation" } },
    ],
    myRoleLabel: {
      id: "Peranku",
      en: "My Role",
    },
    tradeOffLabel: {
      id: "Keputusan Kunci",
      en: "Key Trade-off",
    },
    openCaseStudy: {
      id: "Detail",
      en: "Details",
    },
    moreExperimentsLabel: {
      id: "Eksperimen lain di GitHub:",
      en: "More experiments on GitHub:",
    },
    moreExperimentsLinks: [
      {
        name: "ANOMALI v2",
        desc: {
          id: "News reader PWA berbasis topik",
          en: "Topic-focused PWA news reader",
        },
        url: "https://anomali-gray.vercel.app",
      },
      {
        name: "ShippyLabel",
        desc: {
          id: "Cetak label thermal client-side",
          en: "Client-side thermal shipping labels",
        },
        url: "https://github.com/5leepy/shippy",
      },
      {
        name: "MI-App",
        desc: {
          id: "Asesmen & laporan PDF otomatis",
          en: "Assessment & automated PDF reports",
        },
      },
      {
        name: "Kalkulator HPP",
        desc: {
          id: "Zero-dependency buat bakery rumahan",
          en: "Zero-dependency bakery costing tool",
        },
      },
    ],
    viewGithub: {
      id: "Lihat arsip @5leepy",
      en: "Browse @5leepy on GitHub",
    },
    drawer: {
      problem: {
        id: "Masalah",
        en: "Problem",
      },
      constraints: {
        id: "Batasan Nyata",
        en: "Real Constraints",
      },
      workflow: {
        id: "Solusi & Alur Kerja",
        en: "Solution & Workflow",
      },
      behindTheWork: {
        id: "Peran & Keputusan Kunci",
        en: "Role & Key Trade-off",
      },
      outcome: {
        id: "Hasil",
        en: "Outcome",
      },
      liveLink: {
        id: "Buka Live Demo",
        en: "Open Live Demo",
      },
      caseStudyLink: {
        id: "Baca Studi Kasus Lengkap",
        en: "Read Full Case Study",
      },
      repoLink: {
        id: "Lihat Repo GitHub",
        en: "View GitHub Repo",
      },
      close: {
        id: "Tutup",
        en: "Close",
      },
    },
  },
  whoAmI: {
    eyebrow: {
      id: "Experience & Approach",
      en: "Experience & Approach",
    },
    title: {
      id: "Jalur Kerja Nyata & Cara Memakai AI",
      en: "Field Experience & Practical Approach",
    },
    intro: {
      id: [
        "Bukan jalur akademis yang lurus—campuran kerja lapangan, infrastruktur IT, komunikasi klien, dan software. Ini yang bikin aku terbiasa mengecek ",
        { anchor: "constraint" },
        " asli dulu sebelum memilih alat atau menulis kode.",
      ],
      en: [
        "Not a straight academic track—a mix of field ops, IT infrastructure, client communication, and software. It trained me to check real ",
        { anchor: "constraints" },
        " first before picking tools or writing code.",
      ],
    },
    trajectoryLabel: {
      id: "Pengalaman Kerja",
      en: "Work Experience",
    },
    trajectoryImpactLabel: {
      id: "Tanggung Jawab Nyata",
      en: "On-the-Ground Scope",
    },
    trajectory: [
      {
        period: "2022–Now",
        role: {
          id: "Technical Project Lead",
          en: "Technical Project Lead",
        },
        org: "Nahdi Technology Solutions",
        realImpact: {
          id: "Memimpin proyek end-to-end: konsultasi klien, desain jaringan/otomasi, instalasi on-site, sampai handover & dukungan pasca-pasang.",
          en: "End-to-end delivery from client consultation and network/automation design to on-site installation and handover.",
        },
      },
      {
        period: "2021–2025",
        role: {
          id: "Field Technician (Ubiquiti, CCTV & WiFi)",
          en: "Field Technician (Ubiquiti, CCTV & WiFi)",
        },
        org: "PT Saudara Utama Solusindo",
        realImpact: {
          id: "Instalasi dan troubleshooting jaringan WiFi Ubiquiti, CCTV, serta perangkat IT di lokasi rumah maupun bisnis area Surabaya.",
          en: "Installed and troubleshot Ubiquiti WiFi, CCTV, and IT hardware on-site across Surabaya residential and business sites.",
        },
      },
      {
        period: "2018–2019",
        role: {
          id: "Certified Drone Operator",
          en: "Certified Drone Operator",
        },
        org: "PT Brantas Abipraya (Persero)",
        realImpact: {
          id: "Menjalankan operasi drone bersertifikat dan dokumentasi udara terukur di proyek konstruksi Sulawesi Selatan.",
          en: "Operated certified aerial mapping and site documentation drones on civil construction projects in South Sulawesi.",
        },
      },
      {
        period: "2014–2015",
        role: {
          id: "Sales Executive",
          en: "Sales Executive",
        },
        org: "PT Liek Motor Toyota",
        realImpact: {
          id: "Terbiasa menggali kebutuhan pelanggan non-teknis, presentasi solusi sesuai budget, dan menjaga komunikasi sampai deal selesai.",
          en: "Built practical habits in client discovery, matching options to budget, and clear follow-through.",
        },
      },
      {
        period: "2011–2014",
        role: {
          id: "Wedding Photographer",
          en: "Wedding Photographer",
        },
        org: "Happy Wedding Service",
        realImpact: {
          id: "Mengasah kepekaan visual, komposisi, dan eksekusi cepat di bawah tekanan acara langsung.",
          en: "Trained visual framing, attention to detail, and calm execution under live-event deadlines.",
        },
      },
    ],
    certificationsLabel: {
      id: "Sertifikasi Terpilih",
      en: "Selected Certifications",
    },
    certifications: [
      {
        name: "Prompt Design in Vertex AI",
        issuer: "Google Cloud",
      },
      {
        name: "Build a Smart Cloud App with Vibe Coding & MCP",
        issuer: "Google Cloud",
      },
      {
        name: "Google Cloud Compute Skill Badge",
        issuer: "Google Cloud",
      },
      {
        name: "Geolocation Drone Aerial Video (Litchi)",
        issuer: "Field Aerial Ops",
      },
    ],
    aiEyebrow: {
      id: "How I Use AI Pragmatically",
      en: "How I Use AI Pragmatically",
    },
    aiTitle: {
      id: "AI sebagai Multiplier, Bukan Pengganti Logika",
      en: "AI as a Multiplier, Not Autopilot",
    },
    aiTabs: [
      {
        id: "context-over-prompt",
        label: {
          id: "Context > Prompt",
          en: "Context > Prompt",
        },
        headline: {
          id: [
            "Kasih konteks lapangan, bukan template ",
            { anchor: "prompt" },
            " kaku.",
          ],
          en: [
            "Give real-world context, not rigid ",
            { anchor: "prompt" },
            " scripts.",
          ],
        },
        description: {
          id: [
            "Jawaban teknis jauh lebih akurat saat kita ceritakan batasan nyata di rumah/kantor dibanding copas mantra panjang.",
          ],
          en: [
            "Technical output improves drastically when you state real operational limits instead of copy-pasting long prompt templates.",
          ],
        },
        leftCard: {
          badge: {
            id: "Template Kaku",
            en: "Rigid Template",
          },
          title: {
            id: "Dikte aturan buta",
            en: "Blind rule dictation",
          },
          code: {
            id: `"Act as a senior network engineer.\nBlock all ad & tracker lists aggressively.\nGive me 15 strict DNS rules."`,
            en: `"Act as a senior network engineer.\nBlock all ad & tracker lists aggressively.\nGive me 15 strict DNS rules."`,
          },
          note: {
            id: "Bersih di atas kertas, tapi rawan bikin aplikasi belanja harian di rumah ikut error.",
            en: "Clean on paper, yet breaks everyday shopping apps on the home Wi-Fi.",
          },
        },
        rightCard: {
          badge: {
            id: "Konteks Nyata",
            en: "Real Context",
          },
          title: {
            id: "Batasan asli di rumah",
            en: "Actual household constraint",
          },
          code: {
            id: `"Pasang AdGuard Home buat Wi-Fi rumah.\nBatasannya simpel:\nkalo shopee error bisa ngamuk istriku."`,
            en: `"Setting up AdGuard Home for home Wi-Fi.\nOne hard constraint:\nif Shopee breaks, my wife gets mad."`,
          },
          note: {
            id: "Langsung mengarah ke allowlist aman dulu, baru blokir tracker bertahap.",
            en: "Immediately steers toward safe allowlists first before tightening filters.",
          },
        },
      },
      {
        id: "agent-guardrails",
        label: {
          id: "Guardrails & Read-Only",
          en: "Guardrails & Read-Only",
        },
        headline: {
          id: [
            "Diskusi ",
            { anchor: "read-only" },
            " dulu, baru eksekusi dengan pagar jelas.",
          ],
          en: [
            "Audit ",
            { anchor: "read-only" },
            " first, then execute inside clear bounds.",
          ],
        },
        description: {
          id: [
            "Saat coding atau mengelola server dengan ",
            { anchor: "AI agent" },
            ", aku kunci batas file/SOP lewat ",
            { anchor: "AGENTS.md" },
            " dan verifikasi manual supaya kode tetap bisa dipahami dan dirawat.",
          ],
          en: [
            "When coding or running ops with ",
            { anchor: "AI agents" },
            ", I lock module boundaries and SOPs via ",
            { anchor: "AGENTS.md" },
            " and verify changes myself so everything stays maintainable.",
          ],
        },
        leftCard: {
          badge: {
            id: "AGENTS.md · muara-v2",
            en: "AGENTS.md · muara-v2",
          },
          title: {
            id: "Batas modul di-enforce CI",
            en: "CI-enforced module boundaries",
          },
          code: {
            id: `# Level-0 Protocol (RFC 2119)\n- MUST stay read-only when auditing\n- MUST NOT cross module boundaries\n- Checked by verify-worker-boundaries.mjs`,
            en: `# Level-0 Protocol (RFC 2119)\n- MUST stay read-only when auditing\n- MUST NOT cross module boundaries\n- Checked by verify-worker-boundaries.mjs`,
          },
          note: {
            id: "Mencegah perubahan melebar ke modul yang tidak diminta.",
            en: "Stops stray edits from leaking across unrelated modules.",
          },
        },
        rightCard: {
          badge: {
            id: "SKILL.md · thinkbox-deploy",
            en: "SKILL.md · thinkbox-deploy",
          },
          title: {
            id: "SOP deploy server konsisten",
            en: "Repeatable server deploy SOP",
          },
          code: {
            id: `1. Attach stack to media-network\n2. Register Uptime Kuma HTTP check\n3. Reload reverse proxy & verify logs\n4. Zero LAN secrets in git`,
            en: `1. Attach stack to media-network\n2. Register Uptime Kuma HTTP check\n3. Reload reverse proxy & verify logs\n4. Zero LAN secrets in git`,
          },
          note: {
            id: "Standar server tetap terjaga tanpa perlu mengulang instruksi dari nol.",
            en: "Keeps server conventions consistent without repeating setup rules.",
          },
        },
      },
      {
        id: "when-not-to-use-ai",
        label: {
          id: "Kapan Tidak Pakai AI",
          en: "When NOT to Use AI",
        },
        headline: {
          id: [
            "Tahu kapan sengaja ",
            { anchor: "tanpa LLM" },
            " lebih menang.",
          ],
          en: [
            "Knowing when going ",
            { anchor: "zero-LLM" },
            " is the smarter call.",
          ],
        },
        description: {
          id: [
            "Kalau input bisa distandarkan dan angka tidak boleh meleset, script deterministik selalu lebih cepat, stabil, dan nol biaya token.",
          ],
          en: [
            "When input can be standardized and numbers cannot drift, deterministic code is faster, calmer, and costs zero tokens.",
          ],
        },
        leftCard: {
          badge: {
            id: "Pakai AI (Tepat Guna)",
            en: "Use AI (Right Fit)",
          },
          title: {
            id: "Visual, dokumen tak terstruktur, riset",
            en: "Visuals, messy docs, research",
          },
          code: {
            id: `• 154+ foto ruang katalog Al Hijaz Carpet\n• Rekap foto nota & surat jalan buram\n• Bedah trade-off arsitektur & debugging`,
            en: `• 154+ Al Hijaz Carpet room catalog visuals\n• Reading messy receipt & delivery-note scans\n• Architecture trade-offs & debugging`,
          },
          note: {
            id: "Menghemat jam kerja besar dengan review manusia sebelum hasil tayang.",
            en: "Saves real hours while keeping human approval before anything ships.",
          },
        },
        rightCard: {
          badge: {
            id: "Tanpa AI (Sengaja)",
            en: "No AI (Deliberate)",
          },
          title: {
            id: "Stok percetakan via GoWA",
            en: "Print-shop stock via GoWA",
          },
          code: {
            id: `Input WA: "PAKAI KERTAS-A 5"\nParser: Regex + DB transaction\nToken cost: 0 | Halusinasi: 0%\nAlert: Otomatis WA saat stok menipis`,
            en: `WA Input: "USE PAPER-A 5"\nParser: Regex + DB transaction\nToken cost: 0 | Hallucination: 0%\nAlert: Instant WA on low stock`,
          },
          note: {
            id: "Untuk operasional harian, kepastian 100% jauh lebih penting daripada chatbot pintar.",
            en: "For daily shop-floor ops, 100% predictability beats a chatty bot.",
          },
        },
      },
    ],
    reflectionLabel: {
      id: "Prinsip Sederhana",
      en: "Simple Principle",
    },
    reflection: {
      id: [
        "Teknologi paling bagus bukan yang terdengar paling canggih, tapi yang paling masuk akal secara biaya, gampang dirawat, dan beneran kepakai oleh orang di lapangan.",
      ],
      en: [
        "The best technology is rarely the flashiest—it is the one that fits the budget, stays easy to maintain, and actually gets used by people on the ground.",
      ],
    },
  },
  ecosystem: {
    eyebrow: {
      id: "Elsewhere & Contact",
      en: "Elsewhere & Contact",
    },
    title: {
      id: "Terhubung & Eksplor Lebih Jauh",
      en: "Elsewhere & Contact",
    },
    agency: {
      title: {
        id: "Nahdi Tech",
        en: "Nahdi Tech",
      },
      body: {
        id: [
          "Layanan otomasi bisnis B2B—seperti katalog produk (Al Hijaz Carpet), rekap nota otomatis, dan alur ",
          { anchor: "n8n" },
          " untuk perusahaan di Surabaya & sekitarnya.",
        ],
        en: [
          "B2B operational automation—product catalog pipelines (Al Hijaz Carpet), receipt recap, and ",
          { anchor: "n8n" },
          " workflows based in Surabaya.",
        ],
      },
      cta: {
        id: "tech.nadir.my.id",
        en: "tech.nadir.my.id",
      },
    },
    logbook: {
      title: {
        id: "Tech Logbook",
        en: "Tech Logbook",
      },
      body: {
        id: [
          "Catatan troubleshooting jujur soal ",
          { anchor: "WSL" },
          ", ",
          { anchor: "Docker" },
          " homelab, optimasi jaringan, dan cara kerja bareng AI.",
        ],
        en: [
          "Honest troubleshooting notes on ",
          { anchor: "WSL" },
          ", ",
          { anchor: "Docker" },
          " homelabbing, networking, and working with AI.",
        ],
      },
      cta: {
        id: "5leepy.github.io",
        en: "5leepy.github.io",
      },
    },
    contact: {
      title: {
        id: "Kontak Langsung",
        en: "Direct Contact",
      },
      body: {
        id: [
          "Terbuka untuk diskusi posisi IT, web, maupun proyek otomasi. Hubungi lewat email, ",
          { anchor: "LinkedIn" },
          ", atau cek tautan lengkap di ",
          { anchor: "links.nadir.my.id" },
          ".",
        ],
        en: [
          "Available to discuss IT, web, or automation roles and projects. Reach out via email, ",
          { anchor: "LinkedIn" },
          ", or see all links at ",
          { anchor: "links.nadir.my.id" },
          ".",
        ],
      },
      copyButton: {
        id: "Salin email",
        en: "Copy email",
      },
      copiedToast: {
        id: "Email disalin ke clipboard.",
        en: "Email copied to clipboard.",
      },
      githubCta: {
        id: "github.com/5leepy",
        en: "github.com/5leepy",
      },
      linkedinCta: {
        id: "linkedin.com/in/nadirnahdi",
        en: "linkedin.com/in/nadirnahdi",
      },
      linksHubCta: {
        id: "links.nadir.my.id",
        en: "links.nadir.my.id",
      },
    },
    footerNote: {
      id: "Surabaya, Indonesia · IT Systems, Web & Automation.",
      en: "Surabaya, Indonesia · IT Systems, Web & Automation.",
    },
  },
};
