import type { CareerId } from '../types/career';

interface CareerSceneArtSpec {
  bgTop: string;
  bgBottom: string;
  accent: string;
  secondary: string;
  title: string;
  subtitle: string;
  propsSvg: string;
}

const ART_SPECS: Record<CareerId, CareerSceneArtSpec> = {
  software: {
    bgTop: '#0B172A',
    bgBottom: '#132B44',
    accent: '#00F5D4',
    secondary: '#38BDF8',
    title: 'Cloud & Backend Studio',
    subtitle: 'API Latency · PR Review · Deploy',
    propsSvg: `
      <rect x="70" y="54" width="230" height="145" rx="12" fill="#0F172A" stroke="#00F5D4" stroke-width="2.5"/>
      <rect x="86" y="72" width="110" height="10" rx="4" fill="#00F5D4" opacity="0.85"/>
      <rect x="86" y="92" width="165" height="8" rx="4" fill="#38BDF8" opacity="0.65"/>
      <rect x="86" y="108" width="138" height="8" rx="4" fill="#94A3B8" opacity="0.5"/>
      <rect x="86" y="124" width="180" height="8" rx="4" fill="#34D399" opacity="0.7"/>
      <rect x="86" y="148" width="76" height="28" rx="6" fill="#0D9488"/>
      <text x="124" y="166" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">PASS 42ms</text>
      <rect x="330" y="48" width="200" height="156" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <polyline points="350,158 386,136 420,144 456,96 492,108 514,82" fill="none" stroke="#00F5D4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="456" cy="96" r="5" fill="#FBBF24"/>
      <circle cx="514" cy="82" r="5" fill="#00F5D4"/>
      <rect x="350" y="66" width="84" height="10" rx="4" fill="#38BDF8" opacity="0.8"/>
    `,
  },
  ai_engineer: {
    bgTop: '#081826',
    bgBottom: '#102C42',
    accent: '#06B6D4',
    secondary: '#A855F7',
    title: 'Applied AI & LLM Lab',
    subtitle: 'RAG Vectors · Guardrails · Evals',
    propsSvg: `
      <circle cx="155" cy="128" r="24" fill="#06B6D4" opacity="0.22" stroke="#06B6D4" stroke-width="2.5"/>
      <circle cx="155" cy="128" r="10" fill="#06B6D4"/>
      <circle cx="290" cy="82" r="18" fill="#A855F7" opacity="0.25" stroke="#A855F7" stroke-width="2.5"/>
      <circle cx="290" cy="82" r="8" fill="#C084FC"/>
      <circle cx="290" cy="170" r="18" fill="#38BDF8" opacity="0.25" stroke="#38BDF8" stroke-width="2.5"/>
      <circle cx="290" cy="170" r="8" fill="#38BDF8"/>
      <line x1="178" y1="118" x2="272" y2="87" stroke="#06B6D4" stroke-width="2.5"/>
      <line x1="178" y1="138" x2="272" y2="165" stroke="#38BDF8" stroke-width="2.5"/>
      <rect x="360" y="62" width="180" height="132" rx="14" fill="#0F172A" stroke="#06B6D4" stroke-width="2.5"/>
      <text x="450" y="96" text-anchor="middle" fill="#67E8F9" font-size="13" font-family="sans-serif" font-weight="bold">RAG + SAFETY EVAL</text>
      <rect x="385" y="114" width="130" height="12" rx="6" fill="#1E293B"/>
      <rect x="385" y="114" width="118" height="12" rx="6" fill="#10B981"/>
      <text x="450" y="154" text-anchor="middle" fill="#E2E8F0" font-size="12" font-family="monospace">96% Groundedness</text>
    `,
  },
  datascience: {
    bgTop: '#0C1A30',
    bgBottom: '#152A47',
    accent: '#38BDF8',
    secondary: '#10B981',
    title: 'Data Science Workbench',
    subtitle: 'SQL Clean · Features · Forecast',
    propsSvg: `
      <rect x="64" y="56" width="225" height="142" rx="12" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/>
      <rect x="88" y="138" width="24" height="42" rx="4" fill="#38BDF8"/>
      <rect x="124" y="110" width="24" height="70" rx="4" fill="#0EA5E9"/>
      <rect x="160" y="92" width="24" height="88" rx="4" fill="#10B981"/>
      <rect x="196" y="122" width="24" height="58" rx="4" fill="#38BDF8"/>
      <rect x="232" y="78" width="24" height="102" rx="4" fill="#2DD4BF"/>
      <rect x="320" y="64" width="220" height="134" rx="12" fill="#1E293B" stroke="#10B981" stroke-width="2"/>
      <text x="340" y="92" fill="#38BDF8" font-size="12" font-family="monospace" font-weight="bold">SELECT cohort, churn</text>
      <rect x="340" y="108" width="175" height="10" rx="4" fill="#334155"/>
      <rect x="340" y="126" width="150" height="10" rx="4" fill="#334155"/>
      <rect x="340" y="148" width="132" height="26" rx="6" fill="#065F46"/>
      <text x="406" y="165" text-anchor="middle" fill="#6EE7B7" font-size="11" font-family="monospace" font-weight="bold">NO DATA LEAKAGE</text>
    `,
  },
  uiux: {
    bgTop: '#24132C',
    bgBottom: '#351B42',
    accent: '#F472B6',
    secondary: '#38BDF8',
    title: 'UI/UX Design Atelier',
    subtitle: 'Wireframes · Usability · Tokens',
    propsSvg: `
      <rect x="82" y="48" width="128" height="174" rx="18" fill="#FFFFFF" stroke="#F472B6" stroke-width="3"/>
      <rect x="98" y="68" width="96" height="44" rx="8" fill="#FCE7F3"/>
      <rect x="98" y="124" width="96" height="12" rx="4" fill="#CBD5E1"/>
      <rect x="98" y="144" width="70" height="12" rx="4" fill="#E2E8F0"/>
      <rect x="98" y="172" width="96" height="30" rx="8" fill="#DB2777"/>
      <text x="146" y="191" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="sans-serif" font-weight="bold">Checkout (2 steps)</text>
      <circle cx="290" cy="96" r="24" fill="#F472B6"/>
      <circle cx="350" cy="96" r="24" fill="#38BDF8"/>
      <circle cx="410" cy="96" r="24" fill="#10B981"/>
      <circle cx="470" cy="96" r="24" fill="#FBBF24"/>
      <rect x="266" y="140" width="232" height="62" rx="12" fill="#0F172A" stroke="#F472B6" stroke-width="2"/>
      <text x="382" y="167" text-anchor="middle" fill="#F9A8D4" font-size="13" font-family="sans-serif" font-weight="bold">WCAG Contrast 4.8:1 PASS</text>
      <text x="382" y="187" text-anchor="middle" fill="#CBD5E1" font-size="11" font-family="sans-serif">5-User Mobile Flow Verified</text>
    `,
  },
  doctor: {
    bgTop: '#072227',
    bgBottom: '#0E3338',
    accent: '#10B981',
    secondary: '#F43F5E',
    title: 'Emergency Care & Triage',
    subtitle: 'Vitals · Rapid ECG · Patient Care',
    propsSvg: `
      <rect x="74" y="52" width="275" height="150" rx="14" fill="#041214" stroke="#10B981" stroke-width="2.5"/>
      <polyline points="92,130 132,130 146,84 162,164 178,108 194,130 238,130 252,88 268,160 284,116 300,130 330,130" fill="none" stroke="#10B981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="98" y="80" fill="#34D399" font-size="13" font-family="monospace" font-weight="bold">SpO2 97%  |  HR 82 BPM</text>
      <rect x="382" y="64" width="146" height="132" rx="14" fill="#FFFFFF"/>
      <rect x="444" y="92" width="22" height="72" rx="4" fill="#EF4444"/>
      <rect x="419" y="117" width="72" height="22" rx="4" fill="#EF4444"/>
    `,
  },
  civil: {
    bgTop: '#24180B',
    bgBottom: '#382510',
    accent: '#F59E0B',
    secondary: '#FBBF24',
    title: 'Structural Engineering Site',
    subtitle: 'Bridge Trusses · Rebar · Safety',
    propsSvg: `
      <line x1="65" y1="168" x2="535" y2="168" stroke="#FBBF24" stroke-width="6"/>
      <line x1="95" y1="168" x2="155" y2="88" stroke="#F59E0B" stroke-width="5"/>
      <line x1="155" y1="88" x2="215" y2="168" stroke="#F59E0B" stroke-width="5"/>
      <line x1="215" y1="168" x2="275" y2="88" stroke="#F59E0B" stroke-width="5"/>
      <line x1="275" y1="88" x2="335" y2="168" stroke="#F59E0B" stroke-width="5"/>
      <line x1="335" y1="168" x2="395" y2="88" stroke="#F59E0B" stroke-width="5"/>
      <line x1="395" y1="88" x2="455" y2="168" stroke="#F59E0B" stroke-width="5"/>
      <line x1="155" y1="88" x2="395" y2="88" stroke="#FCD34D" stroke-width="5"/>
      <rect x="135" y="168" width="26" height="42" fill="#94A3B8"/>
      <rect x="385" y="168" width="26" height="42" fill="#94A3B8"/>
      <rect x="190" y="42" width="220" height="30" rx="8" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>
      <text x="300" y="61" text-anchor="middle" fill="#FDE68A" font-size="12" font-family="monospace" font-weight="bold">M35 CONCRETE · SAFETY 2.1x</text>
    `,
  },
  mechanical: {
    bgTop: '#1A112C',
    bgBottom: '#2B1B47',
    accent: '#A855F7',
    secondary: '#38BDF8',
    title: 'Robotics & Hardware Lab',
    subtitle: 'CAD · CNC Torque · Thermal Test',
    propsSvg: `
      <circle cx="170" cy="128" r="46" fill="none" stroke="#A855F7" stroke-width="10" stroke-dasharray="16 10"/>
      <circle cx="170" cy="128" r="20" fill="#1E1B4B" stroke="#C084FC" stroke-width="3"/>
      <circle cx="275" cy="154" r="32" fill="none" stroke="#38BDF8" stroke-width="8" stroke-dasharray="12 8"/>
      <circle cx="275" cy="154" r="12" fill="#1E1B4B" stroke="#38BDF8" stroke-width="3"/>
      <rect x="346" y="60" width="186" height="136" rx="14" fill="#0F172A" stroke="#A855F7" stroke-width="2.5"/>
      <text x="439" y="96" text-anchor="middle" fill="#E9D5FF" font-size="13" font-family="sans-serif" font-weight="bold">CNC THERMAL INTERLOCK</text>
      <text x="439" y="130" text-anchor="middle" fill="#34D399" font-size="22" font-family="monospace" font-weight="bold">71°C SAFE</text>
      <text x="439" y="162" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="monospace">Tolerance ±0.02mm</text>
    `,
  },
  cybersecurity: {
    bgTop: '#240C17',
    bgBottom: '#391223',
    accent: '#F43F5E',
    secondary: '#38BDF8',
    title: 'Cyber Defense SOC',
    subtitle: 'SIEM Triage · Zero-Trust · Patch',
    propsSvg: `
      <path d="M165 56 L235 84 V134 C235 174 205 198 165 212 C125 198 95 174 95 134 V84 Z" fill="#F43F5E" opacity="0.2" stroke="#F43F5E" stroke-width="3.5"/>
      <path d="M142 132 L158 148 L192 110" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="276" y="64" width="256" height="138" rx="12" fill="#0F172A" stroke="#F43F5E" stroke-width="2"/>
      <text x="296" y="94" fill="#FDA4AF" font-size="12" font-family="monospace" font-weight="bold">[SIEM] C2 BEACON ISOLATED</text>
      <rect x="296" y="110" width="212" height="22" rx="5" fill="#4C0519"/>
      <text x="306" y="125" fill="#FECDD3" font-size="11" font-family="monospace">DROP egress *.c2-node.ru</text>
      <rect x="296" y="144" width="212" height="22" rx="5" fill="#064E3B"/>
      <text x="306" y="159" fill="#6EE7B7" font-size="11" font-family="monospace">IAM KEYS ROTATED · SECURE</text>
    `,
  },
  finance: {
    bgTop: '#07221B',
    bgBottom: '#0E382C',
    accent: '#34D399',
    secondary: '#FBBF24',
    title: 'Finance, CA & Audit Desk',
    subtitle: 'Ledgers · Risk Hedge · Liquidity',
    propsSvg: `
      <rect x="76" y="54" width="232" height="148" rx="12" fill="#0F172A" stroke="#34D399" stroke-width="2.5"/>
      <polyline points="96,172 138,148 176,154 218,112 256,96 290,78" fill="none" stroke="#34D399" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="336" y="58" width="194" height="140" rx="12" fill="#FFFFFF"/>
      <text x="433" y="88" text-anchor="middle" fill="#0F172A" font-size="13" font-family="sans-serif" font-weight="bold">QUARTERLY AUDIT</text>
      <rect x="360" y="104" width="146" height="10" rx="4" fill="#CBD5E1"/>
      <rect x="360" y="124" width="124" height="10" rx="4" fill="#CBD5E1"/>
      <rect x="360" y="148" width="146" height="30" rx="7" fill="#059669"/>
      <text x="433" y="168" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">RECONCILED 100%</text>
    `,
  },
  marketing: {
    bgTop: '#29101E',
    bgBottom: '#40172E',
    accent: '#FB7185',
    secondary: '#FBBF24',
    title: 'Digital Growth & Brand Lab',
    subtitle: 'Hooks · Attribution · Funnel ROAS',
    propsSvg: `
      <polygon points="90,64 270,64 235,104 125,104" fill="#FB7185"/>
      <polygon points="125,112 235,112 212,150 148,150" fill="#F43F5E"/>
      <polygon points="148,158 212,158 196,196 164,196" fill="#10B981"/>
      <text x="180" y="89" text-anchor="middle" fill="#FFFFFF" font-size="12" font-family="sans-serif" font-weight="bold">100% IMPRESSIONS</text>
      <text x="180" y="136" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="sans-serif" font-weight="bold">4.6% CTR HOOK</text>
      <rect x="308" y="66" width="224" height="130" rx="14" fill="#0F172A" stroke="#FB7185" stroke-width="2.5"/>
      <text x="420" y="106" text-anchor="middle" fill="#FDA4AF" font-size="13" font-family="sans-serif" font-weight="bold">CHANNEL ATTRIBUTION</text>
      <text x="420" y="142" text-anchor="middle" fill="#34D399" font-size="24" font-family="monospace" font-weight="bold">3.4x ROAS</text>
    `,
  },
  teacher: {
    bgTop: '#16271C',
    bgBottom: '#213B2A',
    accent: '#FBBF24',
    secondary: '#34D399',
    title: 'Interactive Learning Studio',
    subtitle: 'Visual Models · Feedback · Care',
    propsSvg: `
      <rect x="74" y="48" width="290" height="156" rx="12" fill="#14532D" stroke="#D97706" stroke-width="6"/>
      <text x="219" y="92" text-anchor="middle" fill="#FEF08A" font-size="16" font-family="sans-serif" font-weight="bold">CONCEPT + VISUAL MODEL</text>
      <circle cx="155" cy="145" r="24" fill="none" stroke="#FDE047" stroke-width="3.5"/>
      <path d="M155 121 V145 H179" fill="none" stroke="#34D399" stroke-width="3.5"/>
      <rect x="215" y="122" width="110" height="46" rx="8" fill="#166534" stroke="#86EFAC" stroke-width="2"/>
      <text x="270" y="150" text-anchor="middle" fill="#FFFFFF" font-size="12" font-family="sans-serif" font-weight="bold">88% Mastery!</text>
      <rect x="394" y="68" width="134" height="122" rx="12" fill="#FEF3C7"/>
      <text x="461" y="114" text-anchor="middle" fill="#92400E" font-size="13" font-family="sans-serif" font-weight="bold">Exit Ticket</text>
      <text x="461" y="144" text-anchor="middle" fill="#065F46" font-size="16" font-family="monospace" font-weight="bold">24 / 26 ✓</text>
    `,
  },
  architect: {
    bgTop: '#241428',
    bgBottom: '#391D3E',
    accent: '#EC4899',
    secondary: '#38BDF8',
    title: 'Architecture & Spatial Atelier',
    subtitle: '3D Massing · Daylight · Codes',
    propsSvg: `
      <polygon points="140,180 140,76 210,56 260,82 260,180" fill="#F8FAFC" stroke="#EC4899" stroke-width="3"/>
      <polygon points="210,56 260,82 260,180 210,180" fill="#E2E8F0"/>
      <rect x="160" y="96" width="32" height="20" fill="#38BDF8"/>
      <rect x="160" y="130" width="32" height="20" fill="#38BDF8"/>
      <rect x="306" y="64" width="224" height="130" rx="12" fill="#0F172A" stroke="#EC4899" stroke-width="2"/>
      <text x="418" y="98" text-anchor="middle" fill="#F9A8D4" font-size="13" font-family="sans-serif" font-weight="bold">PASSIVE SOLAR & EGRESS</text>
      <text x="418" y="132" text-anchor="middle" fill="#34D399" font-size="18" font-family="monospace" font-weight="bold">52% GLAZING OK</text>
      <text x="418" y="162" text-anchor="middle" fill="#CBD5E1" font-size="11" font-family="sans-serif">Dual 1.5m Fire Cores Verified</text>
    `,
  },
  entrepreneur: {
    bgTop: '#27170C',
    bgBottom: '#3D220F',
    accent: '#FB923C',
    secondary: '#10B981',
    title: 'Venture Founder War-Room',
    subtitle: 'Runway · LTV/CAC · Market Fit',
    propsSvg: `
      <rect x="76" y="54" width="234" height="148" rx="12" fill="#0F172A" stroke="#FB923C" stroke-width="2.5"/>
      <polyline points="96,170 140,152 184,126 232,96 286,74" fill="none" stroke="#FB923C" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="286,74 270,74 282,88" fill="#FB923C"/>
      <rect x="336" y="62" width="194" height="134" rx="12" fill="#1E293B" stroke="#10B981" stroke-width="2"/>
      <text x="433" y="96" text-anchor="middle" fill="#FDBA74" font-size="12" font-family="sans-serif" font-weight="bold">UNIT ECONOMICS</text>
      <text x="433" y="130" text-anchor="middle" fill="#34D399" font-size="22" font-family="monospace" font-weight="bold">3.8x LTV/CAC</text>
      <text x="433" y="162" text-anchor="middle" fill="#CBD5E1" font-size="11" font-family="monospace">18 Months Cash Runway</text>
    `,
  },
  lawyer: {
    bgTop: '#161932',
    bgBottom: '#232852',
    accent: '#818CF8',
    secondary: '#FBBF24',
    title: 'Legal Counsel Chambers',
    subtitle: 'Contracts · Precedent · Risk Cap',
    propsSvg: `
      <line x1="175" y1="68" x2="175" y2="188" stroke="#FBBF24" stroke-width="5"/>
      <line x1="115" y1="92" x2="235" y2="92" stroke="#FBBF24" stroke-width="4"/>
      <path d="M98 138 Q115 160 132 138 Z" fill="#FDE68A"/>
      <path d="M218 138 Q235 160 252 138 Z" fill="#FDE68A"/>
      <line x1="115" y1="92" x2="100" y2="138" stroke="#FBBF24" stroke-width="2"/>
      <line x1="115" y1="92" x2="130" y2="138" stroke="#FBBF24" stroke-width="2"/>
      <line x1="235" y1="92" x2="220" y2="138" stroke="#FBBF24" stroke-width="2"/>
      <line x1="235" y1="92" x2="250" y2="138" stroke="#FBBF24" stroke-width="2"/>
      <rect x="292" y="60" width="238" height="138" rx="12" fill="#FFFFFF"/>
      <text x="411" y="92" text-anchor="middle" fill="#1E1B4B" font-size="13" font-family="sans-serif" font-weight="bold">MSA LIABILITY REDLINE</text>
      <rect x="316" y="110" width="190" height="10" rx="4" fill="#CBD5E1"/>
      <rect x="316" y="128" width="150" height="10" rx="4" fill="#CBD5E1"/>
      <rect x="316" y="150" width="190" height="28" rx="6" fill="#4338CA"/>
      <text x="411" y="168" text-anchor="middle" fill="#FFFFFF" font-size="11" font-family="monospace" font-weight="bold">CAPPED AT 12-MO FEES</text>
    `,
  },
};

export function getDefaultCareerImage(careerId: CareerId): string {
  const spec = ART_SPECS[careerId] ?? ART_SPECS.software;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" width="600" height="280">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${spec.bgTop}"/>
      <stop offset="100%" stop-color="${spec.bgBottom}"/>
    </linearGradient>
  </defs>
  <rect width="600" height="280" fill="url(#bg)"/>
  <circle cx="520" cy="40" r="95" fill="${spec.accent}" opacity="0.1"/>
  <circle cx="70" cy="240" r="80" fill="${spec.secondary}" opacity="0.09"/>
  ${spec.propsSvg}
  <rect x="0" y="226" width="600" height="54" fill="#060B19" opacity="0.78"/>
  <rect x="24" y="239" width="6" height="28" rx="3" fill="${spec.accent}"/>
  <text x="42" y="252" fill="#F8FAFC" font-size="15" font-family="sans-serif" font-weight="bold">${spec.title}</text>
  <text x="42" y="270" fill="#94A3B8" font-size="11" font-family="sans-serif">${spec.subtitle}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
