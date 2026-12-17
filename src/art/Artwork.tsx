import type { ProjectId } from '../data/content'

/**
 * Concept artwork for the demonstration projects. Everything is drawn in SVG so it
 * scales crisply, stays tiny, and needs no stock imagery. All brands shown here are fictional.
 */
type P = { label?: string; fit?: 'slice' | 'meet' }

const D = "'Bricolage Grotesque Variable', system-ui, sans-serif"
const S = "'Instrument Sans Variable', system-ui, sans-serif"

function Svg({ w, h, label, fit = 'slice', children }: { w: number; h: number; label: string; fit?: 'slice' | 'meet'; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="block h-full w-full" preserveAspectRatio={`xMidYMid ${fit}`}>
      {children}
    </svg>
  )
}

function BrowserBar({ url, w }: { url: string; w: number }) {
  return (
    <g>
      <rect width={w} height="36" fill="#DDDFE1" />
      <circle cx="18" cy="18" r="4.5" fill="#B9BCC0" /><circle cx="33" cy="18" r="4.5" fill="#B9BCC0" /><circle cx="48" cy="18" r="4.5" fill="#B9BCC0" />
      <rect x="72" y="8" width={Math.min(300, w - 100)} height="20" rx="10" fill="#F4F5F6" />
      <text x="86" y="22" fontSize="11" fill="#6B6B6B" fontFamily={S}>{url}</text>
    </g>
  )
}

/* 1 — Apex Industrial Systems: industrial machinery website */
export function ApexArt({ label = 'Concept website for Apex Industrial Systems', fit }: P) {
  const Gear = ({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={r * 0.24} strokeDasharray={`${r * 0.2} ${r * 0.12}`} />
      <circle cx={cx} cy={cy} r={r * 0.82} fill="#3A4046" />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="none" stroke="#4E555C" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={color} />
    </g>
  )
  return (
    <Svg w={800} h={560} label={label} fit={fit}>
      <rect width="800" height="560" fill="#F3F4F5" />
      <BrowserBar url="apex-industrial.example" w={800} />
      <rect y="36" width="800" height="50" fill="#1E2124" />
      <path d="M32 70 L42 52 L52 52 L42 70 Z" fill="#F2B705" />
      <text x="58" y="67" fontSize="17" fontWeight="700" fill="#fff" fontFamily={D} letterSpacing="1">APEX</text>
      {['Products', 'Capabilities', 'Industries', 'Contact'].map((t, i) => (
        <text key={t} x={300 + i * 92} y="66" fontSize="12" fill="#C9CDD1" fontFamily={S}>{t}</text>
      ))}
      <rect x="668" y="48" width="100" height="26" fill="#F2B705" />
      <text x="718" y="65" fontSize="12" fontWeight="600" fill="#1E2124" textAnchor="middle" fontFamily={S}>Get a quote</text>
      <rect y="86" width="800" height="280" fill="#2B2F33" />
      <text x="40" y="168" fontSize="44" fontWeight="600" fill="#fff" fontFamily={D} letterSpacing="-1">Machines built</text>
      <text x="40" y="216" fontSize="44" fontWeight="600" fill="#fff" fontFamily={D} letterSpacing="-1">to run every shift</text>
      <rect x="40" y="228" width="26" height="5" fill="#F2B705" />
      <text x="40" y="260" fontSize="13" fill="#B8BDC2" fontFamily={S}>Presses, lathes and conveyors for industrial plants.</text>
      <rect x="40" y="284" width="148" height="38" fill="#F2B705" />
      <text x="114" y="308" fontSize="13" fontWeight="600" fill="#1E2124" textAnchor="middle" fontFamily={S}>View machinery</text>
      <rect x="204" y="284" width="148" height="38" fill="none" stroke="#6C737A" />
      <text x="278" y="308" fontSize="13" fill="#fff" textAnchor="middle" fontFamily={S}>Download brochure</text>
      <Gear cx={590} cy={226} r={96} color="#F2B705" />
      <Gear cx={706} cy={140} r={40} color="#8A9097" />
      <rect y="360" width="800" height="6" fill="#F2B705" />
      {[['CNC lathes', 'Up to 3 m bed length'], ['Hydraulic presses', '40 – 400 tonne'], ['Conveyor systems', 'Belt and roller']].map(([a, b], i) => (
        <g key={a} transform={`translate(${32 + i * 252} 388)`}>
          <rect width="232" height="148" fill="#fff" />
          <rect x="16" y="16" width="200" height="70" fill="#E4E6E8" />
          <rect x="16" y={i === 1 ? 44 : 52} width={60 + i * 30} height={i === 1 ? 42 : 34} fill="#B8BDC2" />
          <rect x="16" y="86" width="200" height="4" fill="#F2B705" />
          <text x="16" y="112" fontSize="14" fontWeight="600" fill="#1E2124" fontFamily={S}>{a}</text>
          <text x="16" y="130" fontSize="11" fill="#6B6B6B" fontFamily={S}>{b}</text>
        </g>
      ))}
    </Svg>
  )
}

/* 2 — VoltEdge Electricals: product catalogue */
export function VoltArt({ label = 'Concept digital catalogue for VoltEdge Electricals', fit }: P) {
  const items = [
    ['MCB 1P 16 A', '230 V · 6 kA'], ['Modular switch', '6 A · 1 way'], ['Copper cable', '1.5 mm² · 90 m'],
    ['LED batten', '20 W · 4000 K'], ['Power socket', '6/16 A · 3 pin'], ['Distribution box', '8 way · IP43'],
  ]
  const Glyph = ({ i }: { i: number }) => {
    if (i === 0) return (<g><rect x="-18" y="-26" width="36" height="52" rx="3" fill="#DCE3E2" /><rect x="-8" y="-14" width="16" height="20" fill="#0F7C78" /><rect x="-12" y="12" width="24" height="5" fill="#8DA09E" /></g>)
    if (i === 1 || i === 4) return (<g><rect x="-26" y="-26" width="52" height="52" rx="4" fill="#DCE3E2" /><rect x="-12" y="-16" width="24" height="32" rx="2" fill={i === 1 ? '#fff' : '#8DA09E'} />{i === 4 && (<><circle cx="-5" cy="-4" r="2.4" fill="#242424" /><circle cx="5" cy="-4" r="2.4" fill="#242424" /><circle cx="0" cy="6" r="2.4" fill="#242424" /></>)}</g>)
    if (i === 2) return (<g><circle r="26" fill="#0F7C78" /><circle r="14" fill="#DCE3E2" /><circle r="5" fill="#0F7C78" /></g>)
    if (i === 3) return (<g><rect x="-34" y="-8" width="68" height="16" rx="8" fill="#F5B301" /><rect x="-30" y="-4" width="60" height="8" rx="4" fill="#FFF3C9" /></g>)
    return (<g><rect x="-30" y="-22" width="60" height="44" rx="3" fill="#DCE3E2" />{[0, 1, 2, 3].map((k) => <rect key={k} x={-24 + k * 13} y="-14" width="9" height="28" fill="#8DA09E" />)}</g>)
  }
  return (
    <Svg w={800} h={560} label={label} fit={fit}>
      <rect width="800" height="560" fill="#F1F5F4" />
      <BrowserBar url="voltedge.example/catalogue" w={800} />
      <rect y="36" width="800" height="56" fill="#0F5C5A" />
      <rect x="28" y="52" width="14" height="24" fill="#F5B301" />
      <text x="52" y="72" fontSize="18" fontWeight="600" fill="#fff" fontFamily={D}>VoltEdge</text>
      <rect x="260" y="50" width="340" height="28" rx="3" fill="#fff" />
      <text x="274" y="69" fontSize="12" fill="#6B6B6B" fontFamily={S}>Search products, ratings, codes</text>
      <rect x="640" y="50" width="128" height="28" fill="#F5B301" />
      <text x="704" y="69" fontSize="12" fontWeight="600" fill="#1A1A1A" textAnchor="middle" fontFamily={S}>Download PDF</text>
      <rect y="92" width="800" height="468" fill="#F1F5F4" />
      <text x="28" y="126" fontSize="12" fontWeight="600" fill="#242424" fontFamily={S}>Categories</text>
      {['Switchgear', 'Wiring devices', 'Cables and wires', 'Lighting', 'Enclosures'].map((c, i) => (
        <g key={c}>
          <rect x="28" y={142 + i * 36} width="14" height="14" fill={i === 0 ? '#0F7C78' : 'none'} stroke="#0F7C78" strokeWidth="1.5" />
          <text x="54" y={154 + i * 36} fontSize="12.5" fill="#242424" fontFamily={S}>{c}</text>
        </g>
      ))}
      <line x1="196" y1="108" x2="196" y2="548" stroke="#D5DEDC" />
      <text x="216" y="126" fontSize="12" fill="#6B6B6B" fontFamily={S}>Switchgear · 6 products</text>
      {items.map(([n, s], i) => {
        const col = i % 3, row = Math.floor(i / 3)
        return (
          <g key={n} transform={`translate(${216 + col * 192} ${140 + row * 208})`}>
            <rect width="178" height="194" fill="#fff" stroke="#D5DEDC" />
            <rect x="8" y="8" width="162" height="96" fill="#F1F5F4" />
            <g transform="translate(89 56)"><Glyph i={i} /></g>
            <text x="12" y="126" fontSize="13" fontWeight="600" fill="#1A1A1A" fontFamily={S}>{n}</text>
            <text x="12" y="144" fontSize="11" fill="#6B6B6B" fontFamily={S}>{s}</text>
            <rect x="12" y="156" width="154" height="26" fill="none" stroke="#0F7C78" />
            <text x="89" y="173" fontSize="11.5" fontWeight="600" fill="#0F5C5A" textAnchor="middle" fontFamily={S}>Enquire on WhatsApp</text>
          </g>
        )
      })}
    </Svg>
  )
}

/* 3 — Woodora Furnitures */
export function WoodoraArt({ label = 'Concept website for Woodora Furnitures', fit }: P) {
  return (
    <Svg w={800} h={560} label={label} fit={fit}>
      <rect width="800" height="560" fill="#F4ECE0" />
      <BrowserBar url="woodora.example" w={800} />
      <text x="40" y="82" fontSize="22" fontWeight="600" fill="#3B2A1E" fontFamily={D}>woodora</text>
      {['Living', 'Dining', 'Bedroom', 'Showroom'].map((t, i) => (
        <text key={t} x={400 + i * 90} y="80" fontSize="12.5" fill="#6A5443" fontFamily={S}>{t}</text>
      ))}
      <line x1="40" y1="100" x2="760" y2="100" stroke="#D9C8B3" />
      <text x="40" y="190" fontSize="52" fontWeight="600" fill="#3B2A1E" fontFamily={D} letterSpacing="-1.5">Furniture made</text>
      <text x="40" y="244" fontSize="52" fontWeight="600" fill="#3B2A1E" fontFamily={D} letterSpacing="-1.5">to be lived with</text>
      <text x="40" y="282" fontSize="13.5" fill="#6A5443" fontFamily={S}>Solid wood sofas, tables and beds from our workshop.</text>
      <rect x="40" y="304" width="150" height="40" fill="#8A5A3B" />
      <text x="115" y="329" fontSize="13" fontWeight="600" fill="#fff" textAnchor="middle" fontFamily={S}>See collections</text>
      <circle cx="590" cy="228" r="132" fill="#E2CDB0" />
      {/* sofa */}
      <rect x="470" y="196" width="240" height="64" rx="14" fill="#8A5A3B" />
      <rect x="456" y="222" width="46" height="76" rx="14" fill="#A06B49" />
      <rect x="678" y="222" width="46" height="76" rx="14" fill="#A06B49" />
      <rect x="496" y="240" width="188" height="52" rx="10" fill="#B77E58" />
      <line x1="590" y1="244" x2="590" y2="290" stroke="#8A5A3B" strokeWidth="2" />
      <rect x="484" y="298" width="8" height="20" fill="#3B2A1E" /><rect x="688" y="298" width="8" height="20" fill="#3B2A1E" />
      <rect x="430" y="318" width="320" height="4" fill="#C8AE8E" />
      {[['Living', 0], ['Dining', 1], ['Bedroom', 2]].map(([t, i]) => (
        <g key={t as string} transform={`translate(${40 + (i as number) * 240} 376)`}>
          <rect width="224" height="150" fill="#E9DCC9" />
          {i === 0 && <><rect x="52" y="64" width="120" height="30" rx="8" fill="#8A5A3B" /><rect x="44" y="78" width="22" height="34" rx="6" fill="#A06B49" /><rect x="158" y="78" width="22" height="34" rx="6" fill="#A06B49" /></>}
          {i === 1 && <><rect x="52" y="70" width="120" height="10" fill="#8A5A3B" /><rect x="64" y="80" width="6" height="36" fill="#3B2A1E" /><rect x="154" y="80" width="6" height="36" fill="#3B2A1E" /><rect x="76" y="50" width="22" height="20" fill="#B77E58" /><rect x="126" y="50" width="22" height="20" fill="#B77E58" /></>}
          {i === 2 && <><rect x="40" y="66" width="144" height="34" rx="4" fill="#8A5A3B" /><rect x="40" y="48" width="14" height="68" fill="#3B2A1E" /><rect x="58" y="72" width="44" height="16" rx="6" fill="#F4ECE0" /></>}
          <text x="14" y="136" fontSize="14" fontWeight="600" fill="#3B2A1E" fontFamily={S}>{t}</text>
          <text x="210" y="136" fontSize="13" fill="#6A5443" textAnchor="end" fontFamily={S}>View →</text>
        </g>
      ))}
    </Svg>
  )
}

/* 4 — Pixel Product Launch: advertisement */
export function LaunchArt({ label = 'Concept advertisement for a fictional product launch', fit }: P) {
  return (
    <Svg w={600} h={800} label={label} fit={fit}>
      <rect width="600" height="800" fill="#FF6538" />
      <text x="40" y="64" fontSize="15" fontWeight="600" fill="#242424" fontFamily={S} letterSpacing="2">LAUNCHING 12 JANUARY</text>
      <line x1="40" y1="82" x2="560" y2="82" stroke="#242424" strokeWidth="2" />
      <text x="40" y="190" fontSize="96" fontWeight="600" fill="#242424" fontFamily={D} letterSpacing="-3">SOME-</text>
      <text x="40" y="276" fontSize="96" fontWeight="600" fill="#242424" fontFamily={D} letterSpacing="-3">THING</text>
      <text x="40" y="362" fontSize="96" fontWeight="600" fill="#F7F5EF" fontFamily={D} letterSpacing="-3">NEW.</text>
      {/* device */}
      <g transform="translate(330 330)">
        <rect width="210" height="360" rx="26" fill="#242424" />
        <rect x="14" y="14" width="182" height="332" rx="16" fill="#F7F5EF" />
        <rect x="38" y="44" width="96" height="70" fill="none" stroke="#242424" strokeWidth="3" />
        <rect x="76" y="86" width="96" height="92" fill="#FF6538" />
        <line x1="38" y1="150" x2="64" y2="150" stroke="#242424" strokeWidth="3" />
        <rect x="38" y="220" width="134" height="10" fill="#242424" /><rect x="38" y="240" width="96" height="10" fill="#BDB8AE" />
        <rect x="38" y="280" width="134" height="36" fill="#242424" />
        <text x="105" y="303" fontSize="13" fontWeight="600" fill="#F7F5EF" textAnchor="middle" fontFamily={S}>Be first to know</text>
      </g>
      <text x="40" y="660" fontSize="22" fontWeight="500" fill="#242424" fontFamily={S}>A product launch</text>
      <text x="40" y="690" fontSize="22" fontWeight="500" fill="#242424" fontFamily={S}>advertisement concept.</text>
      <rect x="0" y="740" width="600" height="60" fill="#242424" />
      <rect x="40" y="760" width="22" height="20" fill="none" stroke="#FF6538" strokeWidth="2" /><rect x="50" y="766" width="22" height="8" fill="#FF6538" />
      <text x="84" y="776" fontSize="16" fontWeight="600" fill="#F7F5EF" fontFamily={D} letterSpacing="1">OFFSCRIPT STUDIO</text>
      <text x="560" y="776" fontSize="12" fill="#A8A39A" textAnchor="end" fontFamily={S}>Concept · not a real product</text>
    </Svg>
  )
}

/* 5 — Corporate Annual Day: invitation */
export function InviteArt({ label = 'Concept corporate annual day invitation', fit }: P) {
  const gold = '#C9A24D'
  return (
    <Svg w={600} h={800} label={label} fit={fit}>
      <rect width="600" height="800" fill="#1E3B30" />
      <rect x="28" y="28" width="544" height="744" fill="none" stroke={gold} strokeWidth="1.5" />
      <rect x="40" y="40" width="520" height="720" fill="none" stroke={gold} strokeWidth="0.75" />
      <text x="300" y="126" fontSize="14" fill={gold} textAnchor="middle" fontFamily={S} letterSpacing="5">YOU ARE INVITED TO THE</text>
      <text x="300" y="236" fontSize="92" fontWeight="600" fill="#F5EFE0" textAnchor="middle" fontFamily={D} letterSpacing="-2">Annual</text>
      <text x="300" y="326" fontSize="92" fontWeight="600" fill="#F5EFE0" textAnchor="middle" fontFamily={D} letterSpacing="-2">Day 2027</text>
      <g transform="translate(262 368)"><line x1="0" y1="0" x2="56" y2="0" stroke={gold} strokeWidth="1.5" /><line x1="70" y1="0" x2="76" y2="0" stroke="#FF6538" strokeWidth="3" /></g>
      <text x="300" y="440" fontSize="20" fill="#F5EFE0" textAnchor="middle" fontFamily={S}>Hosted by Kestrel &amp; Co.</text>
      <line x1="200" y1="478" x2="400" y2="478" stroke={gold} strokeWidth="0.75" />
      <text x="300" y="524" fontSize="22" fontWeight="500" fill="#F5EFE0" textAnchor="middle" fontFamily={S}>Saturday, 6 February 2027</text>
      <text x="300" y="558" fontSize="18" fill="#D8D2C2" textAnchor="middle" fontFamily={S}>6:30 pm onwards</text>
      <text x="300" y="610" fontSize="18" fill="#D8D2C2" textAnchor="middle" fontFamily={S}>Venue name, City</text>
      <text x="300" y="652" fontSize="15" fill={gold} textAnchor="middle" fontFamily={S}>Awards and dinner to follow</text>
      <text x="300" y="716" fontSize="13" fill="#A9B7AE" textAnchor="middle" fontFamily={S}>Concept invitation · fictional event</text>
    </Svg>
  )
}

/* 6 — Nova Business Solutions: brand identity board */
export function NovaArt({ label = 'Concept brand identity board for Nova Business Solutions', fit }: P) {
  const sw = [['#17181A', 'Night'], ['#E0A200', 'Ochre'], ['#2F6F6B', 'Teal'], ['#F2EBDD', 'Linen']]
  return (
    <Svg w={800} h={560} label={label} fit={fit}>
      <rect width="800" height="560" fill="#E9E3D8" />
      <rect x="32" y="32" width="360" height="280" fill="#17181A" />
      <path d="M212 96 L228 160 L292 176 L228 192 L212 256 L196 192 L132 176 L196 160 Z" fill="#E0A200" />
      <text x="48" y="292" fontSize="26" fontWeight="600" fill="#F2EBDD" fontFamily={D} letterSpacing="-0.5">nova</text>
      <text x="376" y="292" fontSize="10" fill="#A8A39A" textAnchor="end" fontFamily={S} letterSpacing="2">BUSINESS SOLUTIONS</text>
      <text x="416" y="52" fontSize="12" fill="#6B6B6B" fontFamily={S}>Colour</text>
      {sw.map(([c, n], i) => (
        <g key={c} transform={`translate(${416 + i * 90} 64)`}>
          <rect width="78" height="96" fill={c} stroke="#00000014" />
          <text x="0" y="116" fontSize="11.5" fontWeight="600" fill="#242424" fontFamily={S}>{n}</text>
          <text x="0" y="132" fontSize="10.5" fill="#6B6B6B" fontFamily={S}>{c}</text>
        </g>
      ))}
      <text x="416" y="202" fontSize="12" fill="#6B6B6B" fontFamily={S}>Typography</text>
      <text x="416" y="282" fontSize="84" fontWeight="600" fill="#17181A" fontFamily={D} letterSpacing="-3">Aa</text>
      <text x="548" y="236" fontSize="13" fontWeight="600" fill="#242424" fontFamily={S}>Bricolage Grotesque</text>
      <text x="548" y="256" fontSize="12" fill="#6B6B6B" fontFamily={S}>Headlines · semibold</text>
      <text x="548" y="282" fontSize="13" fontWeight="600" fill="#242424" fontFamily={S}>Instrument Sans</text>
      <text x="548" y="302" fontSize="12" fill="#6B6B6B" fontFamily={S}>Body and interface</text>
      <text x="32" y="354" fontSize="12" fill="#6B6B6B" fontFamily={S}>Visiting card</text>
      <g transform="translate(32 368)">
        <rect width="270" height="156" fill="#17181A" />
        <path d="M135 40 L142 66 L168 73 L142 80 L135 106 L128 80 L102 73 L128 66 Z" fill="#E0A200" />
        <text x="135" y="134" fontSize="14" fontWeight="600" fill="#F2EBDD" textAnchor="middle" fontFamily={D}>nova</text>
      </g>
      <g transform="translate(322 368)">
        <rect width="270" height="156" fill="#F2EBDD" />
        <text x="20" y="40" fontSize="15" fontWeight="600" fill="#17181A" fontFamily={D}>Full Name</text>
        <text x="20" y="58" fontSize="11" fill="#6B6B6B" fontFamily={S}>Designation</text>
        <rect x="20" y="74" width="24" height="3" fill="#E0A200" />
        <text x="20" y="108" fontSize="10.5" fill="#242424" fontFamily={S}>+91 XXXXX XXXXX</text>
        <text x="20" y="124" fontSize="10.5" fill="#242424" fontFamily={S}>name@nova-business.example</text>
        <text x="20" y="140" fontSize="10.5" fill="#242424" fontFamily={S}>Address line, City</text>
      </g>
      <g transform="translate(616 368)">
        <rect width="152" height="156" fill="#2F6F6B" />
        <path d="M76 44 L83 68 L107 75 L83 82 L76 106 L69 82 L45 75 L69 68 Z" fill="#F2EBDD" />
        <text x="76" y="134" fontSize="11" fill="#F2EBDD" textAnchor="middle" fontFamily={S} letterSpacing="1.5">NOVA</text>
      </g>
    </Svg>
  )
}

export function ProjectArt({ id, fit }: { id: ProjectId; fit?: 'slice' | 'meet' }) {
  switch (id) {
    case 'apex': return <ApexArt fit={fit} />
    case 'voltedge': return <VoltArt fit={fit} />
    case 'woodora': return <WoodoraArt fit={fit} />
    case 'launch': return <LaunchArt fit={fit} />
    case 'annualday': return <InviteArt fit={fit} />
    case 'nova': return <NovaArt fit={fit} />
  }
}

export const projectAspect: Record<ProjectId, string> = {
  apex: 'aspect-[10/7]', voltedge: 'aspect-[10/7]', woodora: 'aspect-[10/7]',
  launch: 'aspect-[3/4]', annualday: 'aspect-[3/4]', nova: 'aspect-[10/7]',
}
