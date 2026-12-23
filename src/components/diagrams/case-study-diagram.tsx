import type { CaseStudySlug } from "@/content/types";

interface CaseStudyDiagramProps {
  diagramKey: CaseStudySlug;
}

const BOX = "fill-white stroke-[#CFCBC2]";
const BOX_ACCENT = "fill-[#F6EBE5] stroke-[#C2592B]";
const BOX_BLUEPRINT = "fill-[#F2F6FA] stroke-[#2F5D8A]";
const LINE = "stroke-[#8C8A82]";
const TEXT = "fill-[#161614] font-mono text-[10px]";
const TEXT_MUTED = "fill-[#57564F] font-mono text-[8.5px]";
const TEXT_ACCENT = "fill-[#C2592B] font-mono text-[9px] font-medium";

export function CaseStudyDiagram({ diagramKey }: CaseStudyDiagramProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-hairline bg-paper-elevated/55 p-3 sm:p-4">
      <svg
        viewBox="0 0 520 148"
        className="h-auto w-full"
        aria-hidden="true"
        role="presentation"
      >
        <defs>
          <marker
            id={`arrow-${diagramKey}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0,1 L7,4 L0,7" fill="none" stroke="#8C8A82" strokeWidth="1.2" />
          </marker>
        </defs>

        {diagramKey === "thinkbox" && (
          <>
            <rect x="14" y="42" width="112" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="70" y="67" textAnchor="middle" className={TEXT}>ThinkPad E14</text>
            <text x="70" y="83" textAnchor="middle" className={TEXT_MUTED}>Debian 13 · 16GB</text>

            <line x1="126" y1="71" x2="156" y2="71" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="160" y="34" width="128" height="74" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="224" y="62" textAnchor="middle" className={TEXT}>Docker (20+)</text>
            <text x="224" y="78" textAnchor="middle" className={TEXT_ACCENT}>media-network</text>
            <text x="224" y="93" textAnchor="middle" className={TEXT_MUTED}>Dockge managed</text>

            <line x1="288" y1="50" x2="334" y2="30" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />
            <line x1="288" y1="71" x2="334" y2="71" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />
            <line x1="288" y1="92" x2="334" y2="112" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="338" y="12" width="166" height="32" rx="5" className={BOX} strokeWidth="1" />
            <text x="421" y="31" textAnchor="middle" className={TEXT}>n8n + GoWA Bot</text>

            <rect x="338" y="55" width="166" height="32" rx="5" className={BOX} strokeWidth="1" />
            <text x="421" y="74" textAnchor="middle" className={TEXT}>Caddy + Tailscale</text>

            <rect x="338" y="98" width="166" height="32" rx="5" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="421" y="117" textAnchor="middle" className={TEXT}>AGENTS.md + Skill</text>
          </>
        )}

        {diagramKey === "alhijaz" && (
          <>
            <rect x="14" y="42" width="106" height="62" rx="6" className={BOX} strokeWidth="1" />
            <text x="67" y="68" textAnchor="middle" className={TEXT}>1 Tile Swatch</text>
            <text x="67" y="84" textAnchor="middle" className={TEXT_MUTED}>50×50 cm raw</text>

            <line x1="120" y1="73" x2="146" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="150" y="34" width="128" height="78" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="214" y="61" textAnchor="middle" className={TEXT}>n8n + Gemini</text>
            <text x="214" y="77" textAnchor="middle" className={TEXT_ACCENT}>4 room presets</text>
            <text x="214" y="93" textAnchor="middle" className={TEXT_MUTED}>44 series batch</text>

            <line x1="278" y1="73" x2="304" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="308" y="42" width="98" height="62" rx="6" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="357" y="68" textAnchor="middle" className={TEXT}>Drive Review</text>
            <text x="357" y="84" textAnchor="middle" className={TEXT_MUTED}>team sign-off</text>

            <line x1="406" y1="73" x2="428" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="432" y="42" width="76" height="62" rx="6" className={BOX} strokeWidth="1" />
            <text x="470" y="68" textAnchor="middle" className={TEXT}>154+</text>
            <text x="470" y="84" textAnchor="middle" className={TEXT_MUTED}>Live Catalog</text>
          </>
        )}

        {diagramKey === "antricas" && (
          <>
            <rect x="16" y="44" width="108" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="70" y="70" textAnchor="middle" className={TEXT}>Operator</text>
            <text x="70" y="85" textAnchor="middle" className={TEXT_MUTED}>1-Hand Mobile</text>

            <line x1="124" y1="73" x2="152" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="156" y="40" width="122" height="66" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="217" y="66" textAnchor="middle" className={TEXT}>Local PWA</text>
            <text x="217" y="81" textAnchor="middle" className={TEXT_ACCENT}>lz-string state</text>
            <text x="217" y="95" textAnchor="middle" className={TEXT_MUTED}>low-signal safe</text>

            <line x1="278" y1="73" x2="306" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="310" y="44" width="84" height="58" rx="6" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="352" y="70" textAnchor="middle" className={TEXT}>QR Sync</text>
            <text x="352" y="85" textAnchor="middle" className={TEXT_MUTED}>scan/share</text>

            <line x1="394" y1="73" x2="418" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="422" y="44" width="84" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="464" y="70" textAnchor="middle" className={TEXT}>Queue</text>
            <text x="464" y="85" textAnchor="middle" className={TEXT_MUTED}>Live Order</text>
          </>
        )}

        {diagramKey === "papafadhel" && (
          <>
            <rect x="14" y="44" width="102" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="65" y="70" textAnchor="middle" className={TEXT}>8+ Players</text>
            <text x="65" y="85" textAnchor="middle" className={TEXT_MUTED}>late-join safe</text>

            <line x1="116" y1="73" x2="142" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="146" y="34" width="134" height="78" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="213" y="61" textAnchor="middle" className={TEXT}>4-Tier Engine</text>
            <text x="213" y="77" textAnchor="middle" className={TEXT_ACCENT}>anti-double-rest</text>
            <text x="213" y="93" textAnchor="middle" className={TEXT_MUTED}>auto-mix + balance</text>

            <line x1="280" y1="73" x2="306" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="310" y="44" width="102" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="361" y="69" textAnchor="middle" className={TEXT}>Scoreboard</text>
            <text x="361" y="84" textAnchor="middle" className={TEXT_MUTED}>tap/swipe · wake</text>

            <line x1="412" y1="73" x2="434" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="438" y="44" width="70" height="58" rx="6" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="473" y="70" textAnchor="middle" className={TEXT}>Podium</text>
            <text x="473" y="85" textAnchor="middle" className={TEXT_MUTED}>Supabase</text>
          </>
        )}

        {diagramKey === "muara" && (
          <>
            <rect x="14" y="42" width="118" height="62" rx="6" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="73" y="67" textAnchor="middle" className={TEXT}>AGENTS.md</text>
            <text x="73" y="83" textAnchor="middle" className={TEXT_MUTED}>RFC 2119 MUST/NOT</text>

            <line x1="132" y1="73" x2="160" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="164" y="36" width="128" height="74" rx="6" className={BOX} strokeWidth="1" />
            <text x="228" y="62" textAnchor="middle" className={TEXT}>Next.js + Drizzle</text>
            <text x="228" y="78" textAnchor="middle" className={TEXT_MUTED}>Neon Postgres</text>
            <text x="228" y="94" textAnchor="middle" className={TEXT_MUTED}>Offline-first sync</text>

            <line x1="292" y1="73" x2="320" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="324" y="42" width="90" height="62" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="369" y="67" textAnchor="middle" className={TEXT}>CI Check</text>
            <text x="369" y="83" textAnchor="middle" className={TEXT_ACCENT}>boundaries</text>

            <line x1="414" y1="73" x2="438" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="442" y="42" width="66" height="62" rx="6" className={BOX} strokeWidth="1" />
            <text x="475" y="69" textAnchor="middle" className={TEXT}>MUA</text>
            <text x="475" y="84" textAnchor="middle" className={TEXT_MUTED}>Ops UI</text>
          </>
        )}

        {diagramKey === "printing-ops" && (
          <>
            <rect x="14" y="44" width="106" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="67" y="69" textAnchor="middle" className={TEXT}>WA Message</text>
            <text x="67" y="84" textAnchor="middle" className={TEXT_MUTED}>standard format</text>

            <line x1="120" y1="73" x2="146" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="150" y="44" width="92" height="58" rx="6" className={BOX} strokeWidth="1" />
            <text x="196" y="69" textAnchor="middle" className={TEXT}>GoWA Hook</text>
            <text x="196" y="84" textAnchor="middle" className={TEXT_MUTED}>multi-URL</text>

            <line x1="242" y1="73" x2="268" y2="73" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="272" y="34" width="120" height="78" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="332" y="61" textAnchor="middle" className={TEXT}>Regex Parser</text>
            <text x="332" y="77" textAnchor="middle" className={TEXT_ACCENT}>0 LLM tokens</text>
            <text x="332" y="93" textAnchor="middle" className={TEXT_MUTED}>100% deterministic</text>

            <line x1="392" y1="56" x2="418" y2="40" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />
            <line x1="392" y1="90" x2="418" y2="106" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="422" y="18" width="84" height="38" rx="5" className={BOX} strokeWidth="1" />
            <text x="464" y="40" textAnchor="middle" className={TEXT}>Dashboard</text>

            <rect x="422" y="90" width="84" height="38" rx="5" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="464" y="112" textAnchor="middle" className={TEXT}>WA Alert</text>
          </>
        )}

        {diagramKey === "field-tinkering" && (
          <>
            <rect x="14" y="20" width="126" height="46" rx="6" className={BOX} strokeWidth="1" />
            <text x="77" y="40" textAnchor="middle" className={TEXT}>ISP Modem + Router</text>
            <text x="77" y="55" textAnchor="middle" className={TEXT_MUTED}>Double NAT removed</text>

            <line x1="140" y1="43" x2="176" y2="43" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="180" y="20" width="144" height="46" rx="6" className={BOX_ACCENT} strokeWidth="1" />
            <text x="252" y="40" textAnchor="middle" className={TEXT}>AdGuard Safe Lists</text>
            <text x="252" y="55" textAnchor="middle" className={TEXT_ACCENT}>apps stay unbroken</text>

            <line x1="324" y1="43" x2="360" y2="43" className={LINE} strokeWidth="1" markerEnd={`url(#arrow-${diagramKey})`} />

            <rect x="364" y="20" width="140" height="46" rx="6" className={BOX} strokeWidth="1" />
            <text x="434" y="40" textAnchor="middle" className={TEXT}>125 → 205 Mbps</text>
            <text x="434" y="55" textAnchor="middle" className={TEXT_MUTED}>no bridge mode</text>

            <rect x="14" y="88" width="154" height="42" rx="6" className={BOX_BLUEPRINT} strokeWidth="1" />
            <text x="91" y="107" textAnchor="middle" className={TEXT}>Android T3 Head Unit</text>
            <text x="91" y="121" textAnchor="middle" className={TEXT_MUTED}>launcher + rollback</text>

            <rect x="184" y="88" width="154" height="42" rx="6" className={BOX} strokeWidth="1" />
            <text x="261" y="107" textAnchor="middle" className={TEXT}>UniFi / Hikvision</text>
            <text x="261" y="121" textAnchor="middle" className={TEXT_MUTED}>field setup &amp; SOP</text>

            <rect x="354" y="88" width="150" height="42" rx="6" className={BOX} strokeWidth="1" />
            <text x="429" y="107" textAnchor="middle" className={TEXT}>ESP32 IoT Lab</text>
            <text x="429" y="121" textAnchor="middle" className={TEXT_MUTED}>solar valve concept</text>
          </>
        )}
      </svg>
    </div>
  );
}
