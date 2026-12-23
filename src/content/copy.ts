import type { SiteCopy } from "@/content/types";

export const SITE_COPY: SiteCopy = {
  nav: {
    contextMode: {
      id: "Context Mode",
      en: "Context Mode",
    },
    contextModeShort: {
      id: "X-Ray",
      en: "X-Ray",
    },
    contextModeHint: {
      id: "Buka catatan Human vs AI & jalur belajar",
      en: "Reveal Human vs AI & trajectory notes",
    },
    railSections: [
      { id: "who-am-i", num: "01", label: { id: "Who Am I", en: "Who Am I" } },
      { id: "ai-craft", num: "02", label: { id: "How I Use AI", en: "How I Use AI" } },
      { id: "work", num: "03", label: { id: "Systems", en: "Systems" } },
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
      en: "Systems & Builds",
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
      id: "Surabaya, ID · IT Systems, Automation & AI-Native Builder",
      en: "Surabaya, ID · IT Systems, Automation & AI-Native Builder",
    },
    headline: {
      id: [
        "Membangun sistem yang beneran kepakai—dari friksi lapangan, ",
        { anchor: "homelab" },
        " 24/7, sampai ",
        { anchor: "AI workflow." },
      ],
      en: [
        "Building systems that actually get used—from field friction and a 24/7 ",
        { anchor: "homelab" },
        " to pragmatic ",
        { anchor: "AI workflows." },
      ],
    },
    subcopy: {
      id: [
        "Bukan jalur akademis yang rapi. Aku terbiasa kerja di persimpangan operasional lapangan, infrastruktur ",
        { anchor: "self-hosted" },
        ", dan pengembangan ",
        { anchor: "software" },
        " bareng ",
        { anchor: "AI agent" },
        "—dengan fokus pada biaya masuk akal dan hasil yang stabil.",
      ],
      en: [
        "Not a tidy academic path. I work at the intersection of field operations, ",
        { anchor: "self-hosted" },
        " infrastructure, and ",
        { anchor: "AI agent" },
        "-assisted ",
        { anchor: "software" },
        "—always optimizing for realistic cost and tools people actually use.",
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
        " atau nyalakan ",
        { anchor: "Context Mode" },
        " untuk buka X-Ray pembagian kerja Human vs AI.",
      ],
      en: [
        "Press ",
        { anchor: "C" },
        " or flip ",
        { anchor: "Context Mode" },
        " to open the Human vs AI X-Ray layer.",
      ],
    },
    portraitCaption: {
      id: "Nadir Nahdi · Surabaya · @5leepy",
      en: "Nadir Nahdi · Surabaya · @5leepy",
    },
    portraitAlt: {
      id: "Potret Nadir Nahdi, IT Systems, Automation & AI-Native Builder di Surabaya",
      en: "Portrait of Nadir Nahdi, IT Systems, Automation & AI-Native Builder in Surabaya",
    },
    contextNote: {
      label: {
        id: "HOW THIS SITE IS BUILT",
        en: "HOW THIS SITE IS BUILT",
      },
      body: {
        id: [
          "Dibangun bareng ",
          { anchor: "Antigravity" },
          " sebagai halaman statis ",
          { anchor: "zero-backend" },
          " (Next.js SSG + ",
          { anchor: "@base-ui/react" },
          " + ",
          { anchor: "motion" },
          "). Ada test guardrail otomatis buat blokir bahasa klise, IP internal, dan nomor pribadi sebelum build lewat.",
        ],
        en: [
          "Built with ",
          { anchor: "Antigravity" },
          " as a ",
          { anchor: "zero-backend" },
          " static site (Next.js SSG + ",
          { anchor: "@base-ui/react" },
          " + ",
          { anchor: "motion" },
          "). Automated guardrail tests block cliché copy, internal IPs, and private phone numbers on every build.",
        ],
      },
    },
  },
  whoAmI: {
    eyebrow: {
      id: "Who Am I",
      en: "Who Am I",
    },
    title: {
      id: "Dari Tidak Tahu → Tahu",
      en: "From Not Knowing to Shipping",
    },
    intro: {
      id: [
        "Aku nggak harus paham seluruh teori dulu sebelum mulai. Hampir semua proyekku lahir dari masalah nyata di depan mata—dibongkar, diuji ",
        { anchor: "constraint" },
        "-nya, lalu dirapikan sampai benar-benar jalan.",
      ],
      en: [
        "I rarely wait to master all the theory before starting. Most of my projects begin with a real operational snag—inspect the ",
        { anchor: "constraints" },
        " first, test hands-on, and keep refining until it survives real use.",
      ],
    },
    steps: [
      {
        num: "01",
        title: {
          id: "Friksi Lapangan",
          en: "Real Friction",
        },
        body: {
          id: [
            "Mulai dari kerjaan berantakan yang kerasa langsung—antrean armada ",
            { anchor: "EV" },
            ", stok percetakan, atau jadwal komunitas.",
          ],
          en: [
            "Start from messy daily work—",
            { anchor: "EV" },
            " fleet queues, print-shop stock tracking, or community match rotations.",
          ],
        },
      },
      {
        num: "02",
        title: {
          id: "Cek Constraint",
          en: "Map Constraints",
        },
        body: {
          id: [
            "Sebelum ngoding, cek batas nyata: RAM perangkat, biaya ",
            { anchor: "token" },
            ", aturan jaringan, sampai kebiasaan user.",
          ],
          en: [
            "Check hard limits before writing code: available RAM, ",
            { anchor: "token" },
            " cost, network rules, and human habits.",
          ],
        },
      },
      {
        num: "03",
        title: {
          id: "Sparring Kritis bareng AI",
          en: "Critical AI Sparring",
        },
        body: {
          id: [
            "Selalu mulai ",
            { anchor: "read-only" },
            ". Ajak AI debat asumsi, uji silang antar model, dan pangkas ",
            { anchor: "AI slop" },
            " lebih awal.",
          ],
          en: [
            "Start ",
            { anchor: "read-only" },
            ". Use AI to challenge assumptions, cross-check across models, and cut ",
            { anchor: "AI slop" },
            " early.",
          ],
        },
      },
      {
        num: "04",
        title: {
          id: "Jalan & Kepakai",
          en: "Ship & Iterate",
        },
        body: {
          id: [
            "Bangun versi paling ramping, tes di lingkungan asli, lalu perbaiki berdasarkan friksi beneran di lapangan.",
          ],
          en: [
            "Ship the leanest working version, test in the real environment, and iterate only on friction that actually shows up.",
          ],
        },
      },
    ],
    trajectoryLabel: {
      id: "Jalur Lintas-Bidang",
      en: "The Unconventional Path",
    },
    trajectoryAiLabel: {
      id: "Bekal di AI Workflow",
      en: "AI Workflow Edge",
    },
    trajectory: [
      {
        period: "2022–Now",
        role: {
          id: "Technical Project Lead & AI Builder",
          en: "Technical Project Lead & AI Builder",
        },
        org: "Nahdi Technology Solutions",
        aiTakeaway: {
          id: "Menggabungkan konsultasi klien, arsitektur sistem, dan eksekusi bareng AI agent—mulai dari audit read-only sampai deploy terukur.",
          en: "Combines client discovery, system architecture, and AI-agent execution—from read-only audits to disciplined shipping.",
        },
      },
      {
        period: "2021–2025",
        role: {
          id: "Field Technician (Ubiquiti, CCTV & WiFi)",
          en: "Field Technician (Ubiquiti, CCTV & WiFi)",
        },
        org: "PT Saudara Utama Solusindo",
        aiTakeaway: {
          id: "Refleks selalu cek constraint fisik, jaringan, dan kondisi lapangan dulu sebelum percaya asumsi manis dari AI.",
          en: "Trained the reflex to inspect physical, network, and site constraints before trusting clean AI assumptions.",
        },
      },
      {
        period: "2018–2019",
        role: {
          id: "Certified Drone Operator",
          en: "Certified Drone Operator",
        },
        org: "PT Brantas Abipraya (Persero)",
        aiTakeaway: {
          id: "Disiplin checklist dan rollback: sama seperti terbang, jangan langsung lepas landas eksekusi AI sebelum batas aman terkunci.",
          en: "Pre-flight discipline and rollback mindset—never let an AI agent run mutations without clear safety bounds.",
        },
      },
      {
        period: "2014–2015",
        role: {
          id: "Sales Executive",
          en: "Sales Executive",
        },
        org: "PT Liek Motor Toyota",
        aiTakeaway: {
          id: "Terbiasa dengerin masalah nyata orang non-teknis—bantu nerjemahin keluhan harian jadi konteks yang tajam buat AI.",
          en: "Habit of listening to non-technical people—turning messy complaints into sharp real-world context for AI.",
        },
      },
      {
        period: "2011–2014",
        role: {
          id: "Wedding Photographer",
          en: "Wedding Photographer",
        },
        org: "Happy Wedding Service",
        aiTakeaway: {
          id: "Melatih mata visual dan kepekaan UX: gampang mengenali hasil yang kaku atau terasa 'AI slop' dan langsung memangkasnya.",
          en: "Built an eye for framing and restraint—fast to spot stiff layouts or 'AI slop' and cut them early.",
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
      id: "How I Use AI",
      en: "How I Use AI",
    },
    aiTitle: {
      id: "Bukan Mantra Prompt. Cara Kerja.",
      en: "Not Prompt Tricks. Actual Workflow.",
    },
    aiTabsLabel: {
      id: "Cara Nyata Menggunakan AI",
      en: "How I Actually Use AI",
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
            "Berhenti koleksi template ",
            { anchor: "prompt" },
            " kaku. Kasih konteks dunia nyata.",
          ],
          en: [
            "Stop hoarding rigid ",
            { anchor: "prompt" },
            " templates. Feed real-world context.",
          ],
        },
        description: {
          id: [
            "Kualitas jawaban AI jauh lebih ditentukan oleh cerita situasi dan batasan rumah/kantor kita, bukan kalimat mantra panjang.",
          ],
          en: [
            "AI output quality depends far more on real situational constraints than clever incantations copied from social media.",
          ],
        },
        leftCard: {
          badge: {
            id: "Template Kaku",
            en: "Rigid Template",
          },
          title: {
            id: "Dikte langkah A–Z",
            en: "Dictating every step",
          },
          code: {
            id: `"Act as a senior network engineer with 20 years experience.\nBlock all ad and tracker lists aggressively.\nGive me 15 strict rules for DNS filtering."`,
            en: `"Act as a senior network engineer with 20 years experience.\nBlock all ad and tracker lists aggressively.\nGive me 15 strict rules for DNS filtering."`,
          },
          note: {
            id: "Hasilnya bersih secara teori, tapi rawan bikin aplikasi belanja dan layanan harian di rumah ikut error.",
            en: "Clean on paper, but breaks everyday shopping apps and home services in practice.",
          },
        },
        rightCard: {
          badge: {
            id: "Konteks Nyata",
            en: "Real Context",
          },
          title: {
            id: "Kondisi asli di rumah",
            en: "Actual household constraint",
          },
          code: {
            id: `"Mau pasang AdGuard Home buat Wi-Fi rumah.\nBatasannya simpel:\nkalo shopee error bisa ngamuk istriku."`,
            en: `"Setting up AdGuard Home for our home Wi-Fi.\nOne hard rule:\nif Shopee breaks, my wife gets mad."`,
          },
          note: {
            id: "AI langsung paham trade-off nyata: whitelist domain penting dulu, baru blokir tracker secara bertahap.",
            en: "Immediately steers the setup toward safe blocklists and allowlisting essential domains first.",
          },
        },
      },
      {
        id: "agent-guardrails",
        label: {
          id: "Agent Skills & Guardrails",
          en: "Agent Skills & Guardrails",
        },
        headline: {
          id: [
            "Ikat ",
            { anchor: "AI agent" },
            " dengan aturan jelas—bukan autopilot.",
          ],
          en: [
            "Bind ",
            { anchor: "AI agents" },
            " with clear rules—never run on autopilot.",
          ],
        },
        description: {
          id: [
            "Di proyek aktif seperti ",
            { anchor: "muara-v2" },
            " dan ",
            { anchor: "thinkbox" },
            ", aku memisahkan mode diskusi ",
            { anchor: "read-only" },
            " dari eksekusi, plus file kontrak ",
            { anchor: "AGENTS.md" },
            " dan custom skill.",
          ],
          en: [
            "In active repos like ",
            { anchor: "muara-v2" },
            " and ",
            { anchor: "thinkbox" },
            ", I separate ",
            { anchor: "read-only" },
            " discussion from edits using ",
            { anchor: "AGENTS.md" },
            " contracts and custom skills.",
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
            id: `# Level-0 AI Agent Protocol (RFC 2119)\n- MUST stay read-only when asked to audit\n- MUST NOT cross worker boundaries\n- Verified via verify-worker-boundaries.mjs`,
            en: `# Level-0 AI Agent Protocol (RFC 2119)\n- MUST stay read-only when asked to audit\n- MUST NOT cross worker boundaries\n- Verified via verify-worker-boundaries.mjs`,
          },
          note: {
            id: "Bukan sekadar dokumentasi manusia—aturan yang mencegah agent melebar dan ngerusak modul lain.",
            en: "Not passive docs—machine-checked guardrails that keep agents from drifting across modules.",
          },
        },
        rightCard: {
          badge: {
            id: "SKILL.md · thinkbox-deploy",
            en: "SKILL.md · thinkbox-deploy",
          },
          title: {
            id: "SOP deploy homelab berulang",
            en: "Repeatable homelab deploy SOP",
          },
          code: {
            id: `1. Attach stack to external media-network\n2. Register internal HTTP health monitor\n3. Reload reverse proxy safely & verify logs\n4. Keep zero public LAN secrets in git`,
            en: `1. Attach stack to external media-network\n2. Register internal HTTP health monitor\n3. Reload reverse proxy safely & verify logs\n4. Keep zero public LAN secrets in git`,
          },
          note: {
            id: "Satu skill ringkas membuat agent paham standar server 24/7 tanpa perlu ngulang instruksi dari nol.",
            en: "A focused skill lets the agent follow server standards every time without repeating instructions.",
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
            " justru lebih menang.",
          ],
          en: [
            "Knowing when going ",
            { anchor: "zero-LLM" },
            " is the smarter engineering call.",
          ],
        },
        description: {
          id: [
            "Kalau input bisa distandarkan dan kesalahan nggak boleh terjadi, parser deterministik jauh lebih cepat, murah, dan tenang dirawat.",
          ],
          en: [
            "When input can be standardized and mistakes are costly, deterministic parsers are faster, cheaper, and calmer to maintain.",
          ],
        },
        leftCard: {
          badge: {
            id: "Pakai LLM (Cocok)",
            en: "Use LLM (Right Fit)",
          },
          title: {
            id: "Tugas ambigu & eksploratif",
            en: "Ambiguous, exploratory work",
          },
          code: {
            id: `• Riset regulasi & bandingkan arsitektur\n• Edit gambar katalog via Gemini + n8n\n• Diskusi bug & review edge case kode\n• Rangkuman log & dokumentasi teknis`,
            en: `• Regulatory research & architecture trade-offs\n• Product image edits via Gemini + n8n\n• Debugging & code edge-case reviews\n• Log summaries & technical documentation`,
          },
          note: {
            id: "Di sini AI menghemat waktu besar dan membuka sudut pandang yang belum kepikiran.",
            en: "Here AI saves real hours and surfaces blind spots quickly.",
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
            id: `Input WA: "PAKAI KERTAS-A 5"\nParser: Regex + DB transaction\nToken cost: 0 | Halusinasi: 0%\nAlert: Otomatis WA saat stok minimum`,
            en: `WA Input: "USE PAPER-A 5"\nParser: Regex + DB transaction\nToken cost: 0 | Hallucination: 0%\nAlert: Instant WA on low stock`,
          },
          note: {
            id: "Untuk operator lantai produksi, kepastian 100% dan nol biaya token jauh lebih berharga daripada chatbot pintar.",
            en: "For shop-floor operators, 100% predictability and zero token bills beat a chatty bot.",
          },
        },
      },
    ],
    reflectionLabel: {
      id: "Catatan Jujur",
      en: "Honest Note",
    },
    reflection: {
      id: [
        "Sisi yang masih terus kulatih itu bukan nambah eksperimen baru—tapi ngerem cabang paralel dan lebih disiplin memilih ",
        { anchor: "mana masalah yang layak dibangun" },
        ", bukan sekadar bisa dibangun. Di luar kode, aku juga berani mem-pause ide setelah riset lapangan bilang trade-off-nya nggak masuk akal.",
      ],
      en: [
        "The muscle I am still actively training is not starting more experiments—it is curbing parallel branches and getting sharper at choosing ",
        { anchor: "what is worth building" },
        ", not just what can be built. I am happy to pause an idea once field research shows the trade-offs do not hold up.",
      ],
    },
    contextNote: {
      label: {
        id: "UI & VOICE DECISION",
        en: "UI & VOICE DECISION",
      },
      body: {
        id: [
          "Tiga tab di atas dipilih daripada bento grid ramai supaya fokus baca tetap tenang. Dibangun dengan ",
          { anchor: "@base-ui/react" },
          " Tabs unstyled + indikator ",
          { anchor: "layoutId" },
          " dari ",
          { anchor: "motion" },
          ", dengan konten asli dari catatan Obsidian dan logbook ",
          { anchor: "5leepy.github.io" },
          ".",
        ],
        en: [
          "A 3-tab switcher replaces a noisy bento grid so reading stays calm. Built on unstyled ",
          { anchor: "@base-ui/react" },
          " Tabs + a ",
          { anchor: "motion" },
          " ",
          { anchor: "layoutId" },
          " indicator, sourced directly from my Obsidian notes and ",
          { anchor: "5leepy.github.io" },
          " logbook.",
        ],
      },
    },
  },
  work: {
    eyebrow: {
      id: "Selected Systems & Builds",
      en: "Selected Systems & Builds",
    },
    title: {
      id: "Enam Masalah Nyata yang Pernah Dipecahkan",
      en: "Six Real Systems & Field Builds",
    },
    intro: {
      id: [
        "Bukan proyek dummy tutorial. Klik salah satu item untuk buka studi kasus lengkapnya—lengkap dengan ",
        { anchor: "constraint" },
        ", alur sistem, dan keputusan ",
        { anchor: "AI workflow" },
        ".",
      ],
      en: [
        "No tutorial clones. Click any system to open the full case study—covering real ",
        { anchor: "constraints" },
        ", system flow, and ",
        { anchor: "AI workflow" },
        " trade-offs.",
      ],
    },
    openCaseStudy: {
      id: "Buka studi kasus",
      en: "Read case study",
    },
    humanLabel: {
      id: "Human Decision",
      en: "Human Decision",
    },
    aiRoleLabel: {
      id: "AI / Agent Role",
      en: "AI / Agent Role",
    },
    moreExperimentsLabel: {
      id: "Eksperimen lain di GitHub:",
      en: "More experiments on GitHub:",
    },
    moreExperimentsLinks: [
      {
        name: "ANOMALI v2",
        desc: {
          id: "News reader PWA anti-algoritma",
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
        id: "Alur Sistem & AI",
        en: "System & AI Workflow",
      },
      humanVsAi: {
        id: "Pembagian Kerja: Human vs AI",
        en: "Division of Work: Human vs AI",
      },
      outcome: {
        id: "Hasil",
        en: "Outcome",
      },
      liveLink: {
        id: "Buka Live Demo",
        en: "Open Live Demo",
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
    contextNote: {
      label: {
        id: "PRIVACY & CURATION",
        en: "PRIVACY & CURATION",
      },
      body: {
        id: [
          "Dari 57 repo GitHub + beberapa proyek lokal, cuma 6 sistem lintas domain yang dikurasi di sini. IP internal, kredensial, harga klien, dan nama bisnis sensitif disamarkan; setiap drawer tersinkron dengan query ",
          { anchor: "?project=" },
          " biar bisa di-share langsung.",
        ],
        en: [
          "Curated to 6 cross-domain systems from 57 GitHub repos plus local workspaces. Internal IPs, credentials, client pricing, and sensitive names are redacted; every drawer syncs with ",
          { anchor: "?project=" },
          " for direct sharing.",
        ],
      },
    },
  },
  ecosystem: {
    eyebrow: {
      id: "Ecosystem & Contact",
      en: "Ecosystem & Contact",
    },
    title: {
      id: "Terhubung Tanpa Berisik",
      en: "Elsewhere & Contact",
    },
    agency: {
      title: {
        id: "Nahdi Tech",
        en: "Nahdi Tech",
      },
      body: {
        id: [
          "Layanan otomasi operasional & ",
          { anchor: "AI workflow" },
          " untuk bisnis di Surabaya, Sidoarjo, dan Gresik.",
        ],
        en: [
          "Operational automation and practical ",
          { anchor: "AI workflow" },
          " services for businesses across Surabaya, Sidoarjo, and Gresik.",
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
          "Catatan jujur soal ",
          { anchor: "WSL" },
          ", ",
          { anchor: "Docker" },
          " homelab, optimasi jaringan rumah, dan kerja bareng AI.",
        ],
        en: [
          "Honest troubleshooting notes on ",
          { anchor: "WSL" },
          ", ",
          { anchor: "Docker" },
          " homelabbing, home networking, and working with AI.",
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
          "Diskusi soal sistem, otomasi, atau kolaborasi? Kirim email langsung atau cek kode publik di ",
          { anchor: "GitHub" },
          ".",
        ],
        en: [
          "Want to talk systems, automation, or collaboration? Drop an email or browse public code on ",
          { anchor: "GitHub" },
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
      id: "Dibangun tenang dengan Next.js, @base-ui/react, motion & Antigravity — nol biaya API di v1.",
      en: "Calmly built with Next.js, @base-ui/react, motion & Antigravity — zero API cost in v1.",
    },
    contextNote: {
      label: {
        id: "ZERO-BACKEND v1",
        en: "ZERO-BACKEND v1",
      },
      body: {
        id: [
          "Semua data kontak dipusatkan di ",
          { anchor: "src/lib/site-config.ts" },
          " biar gampang diganti ke alamat domain ",
          { anchor: "nadir.my.id" },
          " nanti. Tanpa nomor telepon publik dan tanpa live LLM backend di v1.",
        ],
        en: [
          "All contact info lives in ",
          { anchor: "src/lib/site-config.ts" },
          " for a clean swap to a custom ",
          { anchor: "nadir.my.id" },
          " inbox later. No public phone number and no live LLM backend in v1.",
        ],
      },
    },
  },
};
