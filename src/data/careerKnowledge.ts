import type {
  AvatarId,
  AvatarProfile,
  CareerId,
  DistrictConfig,
  FacialExpression,
  LanguageMode,
  UserStage,
} from '../types/career';

export const RING_RADIUS = 40;
export const SPAWN_RING_RADIUS = 32.5;

const CAREER_ORDER: CareerId[] = [
  'software',
  'datascience',
  'doctor',
  'civil',
  'mechanical',
  'cybersecurity',
  'teacher',
  'architect',
  'entrepreneur',
  'lawyer',
  'ai_engineer',
  'uiux',
  'finance',
  'marketing',
];

function radialPos(index: number, radius: number): [number, number, number] {
  const angle = (index / CAREER_ORDER.length) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
}

function radialAngle(index: number): number {
  return (index / CAREER_ORDER.length) * Math.PI * 2 - Math.PI / 2;
}

export const DISTRICTS: Record<CareerId, DistrictConfig> = {
  software: {
    id: 'software',
    index: 0,
    angleRad: radialAngle(0),
    nameEn: 'Software Engineering Studio',
    nameTe: 'సాఫ్ట్‌వేర్ డెవలపర్ ఆఫీస్',
    shortName: 'Software Dev',
    companyName: 'CloudForge Systems',
    taglineEn: 'Coding workspaces, agile sprint rooms, and CI/CD deployment terminals',
    taglineTe: 'కోడింగ్ వర్క్‌స్పేస్, టీమ్ మీటింగ్స్ & డిప్లాయ్‌మెంట్ ఎన్విరాన్‌మెంట్',
    color: '#00F5D4',
    accentHex: 0x00f5d4,
    center: radialPos(0, RING_RADIUS),
    spawnPoint: radialPos(0, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Production Outage & CI/CD Rescue',
    shiftTitleTe: 'ప్రొడక్షన్ అవుటేజ్ & CI/CD రెస్క్యూ',
    shiftSummaryEn: 'Restore microservice dependencies in order and tune Canary error budget before traffic overloads.',
    shiftSummaryTe: 'మైక్రోసర్వీసెస్‌ను క్రమంలో పునరుద్ధరించి, ఎర్రర్ బడ్జెట్ బ్యాలెన్స్ చేయండి.',
  },
  datascience: {
    id: 'datascience',
    index: 1,
    angleRad: radialAngle(1),
    nameEn: 'Data Science & Analytics Lab',
    nameTe: 'డేటా సైన్స్ & అనలిటిక్స్ ల్యాబ్',
    shortName: 'Data Science',
    companyName: 'NexusMind Data Labs',
    taglineEn: 'Analytics office, Python/SQL workstations, and model evaluation room',
    taglineTe: 'అనలిటిక్స్ ఆఫీస్, పైథాన్/SQL వర్క్‌స్టేషన్ & మోడల్ ఎవాల్యుయేషన్',
    color: '#38BDF8',
    accentHex: 0x38bdf8,
    center: radialPos(1, RING_RADIUS),
    spawnPoint: radialPos(1, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Leakage Audit & Live Churn Pipeline',
    shiftTitleTe: 'డేటా లీకేజ్ ఆడిట్ & చర్న్ పైప్‌లైన్',
    shiftSummaryEn: 'Clean corrupted records, strip leakage features, and calibrate model precision vs latency.',
    shiftSummaryTe: 'తప్పుడు డేటాను శుభ్రం చేసి, లీకేజ్ తొలగించి మోడల్‌ను క్యాలిబ్రేట్ చేయండి.',
  },
  doctor: {
    id: 'doctor',
    index: 2,
    angleRad: radialAngle(2),
    nameEn: 'Hospital & Emergency Wing',
    nameTe: 'ఆసుపత్రి & ఎమర్జెన్సీ విభాగం',
    shortName: 'Doctor',
    companyName: 'Aegis Medical Center',
    taglineEn: 'Consultation rooms, emergency triage bay, and diagnostic scanner facilities',
    taglineTe: 'కన్సల్టేషన్ గది, ఎమర్జెన్సీ ట్రయాజ్ & డయాగ్నొస్టిక్ సౌకర్యాలు',
    color: '#10B981',
    accentHex: 0x10b981,
    center: radialPos(2, RING_RADIUS),
    spawnPoint: radialPos(2, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Emergency Triage & Vitals Stabilization',
    shiftTitleTe: 'ఎమర్జెన్సీ ట్రయాజ్ & వైటల్స్ స్టెబిలైజేషన్',
    shiftSummaryEn: 'Prioritize hypoxic patient, run rapid ECG & Troponin, and stabilize vitals under pressure.',
    shiftSummaryTe: 'క్లిష్టమైన పేషెంట్‌కు ప్రాధాన్యత ఇచ్చి ECG తర్వాత వైటల్స్ స్థిరపరచండి.',
  },
  civil: {
    id: 'civil',
    index: 3,
    angleRad: radialAngle(3),
    nameEn: 'Civil Engineering & Site Hub',
    nameTe: 'సివిల్ ఇంజనీరింగ్ & కన్‌స్ట్రక్షన్ సైట్',
    shortName: 'Civil Eng',
    companyName: 'Apex Structura Infrastructure',
    taglineEn: 'Active steel construction bay, site office, and structural inspection desk',
    taglineTe: 'కన్‌స్ట్రక్షన్ సైట్, ఇంజనీరింగ్ ఆఫీస్ & బిల్డింగ్ ఇన్‌స్పెక్షన్',
    color: '#F59E0B',
    accentHex: 0xf59e0b,
    center: radialPos(3, RING_RADIUS),
    spawnPoint: radialPos(3, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Structural Inspection & Load Safety Audit',
    shiftTitleTe: 'స్ట్రక్చరల్ ఇన్‌స్పెక్షన్ & లోడ్ సేఫ్టీ ఆడిట్',
    shiftSummaryEn: 'Verify foundation, rebar, and beam sequence and calibrate concrete grade safety factor.',
    shiftSummaryTe: 'ఫౌండేషన్, రీబార్, బీమ్ తనిఖీ క్రమాన్ని పూర్తి చేసి సేఫ్టీ ఫ్యాక్టర్ సెట్ చేయండి.',
  },
  mechanical: {
    id: 'mechanical',
    index: 4,
    angleRad: radialAngle(4),
    nameEn: 'Mechanical Plant & CAD Lab',
    nameTe: 'మెకానికల్ ప్లాంట్ & CAD టెస్టింగ్ ల్యాబ్',
    shortName: 'Mechanical Eng',
    companyName: 'Kinetix Precision Manufacturing',
    taglineEn: 'Manufacturing plant, articulated assembly arms, CAD & thermal testing lab',
    taglineTe: 'మాన్యుఫ్యాక్చరింగ్ ప్లాంట్, CAD వర్క్‌స్టేషన్ & టెస్టింగ్ ల్యాబ్',
    color: '#A855F7',
    accentHex: 0xa855f7,
    center: radialPos(4, RING_RADIUS),
    spawnPoint: radialPos(4, SPAWN_RING_RADIUS),
    shiftTitleEn: 'CNC Tolerance & Thermal Rig Calibration',
    shiftTitleTe: 'CNC టాలరెన్స్ & థర్మల్ క్యాలిబ్రేషన్',
    shiftSummaryEn: 'Sequence spindle, coolant, and torque sensors and tune RPM inside the thermal safety envelope.',
    shiftSummaryTe: 'స్పిండిల్, కూలెంట్ & టార్క్ సెన్సార్లను క్రమంలో అమర్చి ఉష్ణోగ్రతను నియంత్రించండి.',
  },
  cybersecurity: {
    id: 'cybersecurity',
    index: 5,
    angleRad: radialAngle(5),
    nameEn: 'Cybersecurity SOC Center',
    nameTe: 'సైబర్ సెక్యూరిటీ ఆపరేషన్స్ సెంటర్ (SOC)',
    shortName: 'Cybersecurity',
    companyName: 'Sentinel SOC Defense',
    taglineEn: 'Security operations center, threat monitoring wall, and incident response desk',
    taglineTe: 'సెక్యూరిటీ ఆపరేషన్స్ సెంటర్, మానిటరింగ్ స్క్రీన్లు & ఇన్సిడెంట్ రెస్పాన్స్',
    color: '#F43F5E',
    accentHex: 0xf43f5e,
    center: radialPos(5, RING_RADIUS),
    spawnPoint: radialPos(5, SPAWN_RING_RADIUS),
    shiftTitleEn: 'SOC Intrusion Containment & Firewall Rescue',
    shiftTitleTe: 'SOC ఇంట్రూజన్ కంటైన్‌మెంట్ & ఫైర్‌వాల్ రెస్క్యూ',
    shiftSummaryEn: 'Isolate compromised host, revoke leaked tokens, patch CVE, and block C2 traffic without killing uptime.',
    shiftSummaryTe: 'హ్యాక్ అయిన హోస్ట్‌ను వేరు చేసి, టోకెన్లు రద్దు చేసి, ఫైర్‌వాల్ రూల్స్ సెట్ చేయండి.',
  },
  teacher: {
    id: 'teacher',
    index: 6,
    angleRad: radialAngle(6),
    nameEn: 'Classroom & Faculty Studio',
    nameTe: 'క్లాస్‌రూమ్ & టీచర్ స్టాఫ్ రూమ్',
    shortName: 'Teacher',
    companyName: 'Horizon Academy',
    taglineEn: 'Interactive classroom, student desks, staff room, and teaching materials',
    taglineTe: 'క్లాస్‌రూమ్, స్టాఫ్ రూమ్, టీచింగ్ మెటీరియల్స్ & విద్యార్థుల చర్చ',
    color: '#FBBF24',
    accentHex: 0xfbbf24,
    center: radialPos(6, RING_RADIUS),
    spawnPoint: radialPos(6, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Live Classroom Pacing & Concept Rescue',
    shiftTitleTe: 'లైవ్ క్లాస్‌రూమ్ పేసింగ్ & కాన్సెప్ట్ రెస్క్యూ',
    shiftSummaryEn: 'Spot struggling students, pivot to visual scaffolding, and balance pace vs comprehension.',
    shiftSummaryTe: 'వెనుకబడిన విద్యార్థులను గుర్తించి, విజువల్ ఉదాహరణలతో అవగాహన పెంచండి.',
  },
  architect: {
    id: 'architect',
    index: 7,
    angleRad: radialAngle(7),
    nameEn: 'Architecture & 3D Design Studio',
    nameTe: 'ఆర్కిటెక్చర్ స్టూడియో & 3D డిజైన్ ల్యాబ్',
    shortName: 'Architect',
    companyName: 'Atelier Form & Space',
    taglineEn: 'Architectural scale models, 3D CAD workstations, and construction review room',
    taglineTe: 'ఆర్కిటెక్చర్ స్టూడియో, 3D డిజైన్ వర్క్‌స్టేషన్ & రివ్యూ రూమ్',
    color: '#EC4899',
    accentHex: 0xec4899,
    center: radialPos(7, RING_RADIUS),
    spawnPoint: radialPos(7, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Code Compliance & Daylight Design Review',
    shiftTitleTe: 'కోడ్ కంప్లయన్స్ & డేలైట్ డిజైన్ రివ్యూ',
    shiftSummaryEn: 'Resolve zoning setbacks, fire egress, and daylight ratios while controlling glazing heat load.',
    shiftSummaryTe: 'జోనింగ్, ఎమర్జెన్సీ ఎగ్జిట్ & డేలైట్ నియమాలను సమతుల్యం చేయండి.',
  },
  entrepreneur: {
    id: 'entrepreneur',
    index: 8,
    angleRad: radialAngle(8),
    nameEn: 'Startup HQ & Investor Arena',
    nameTe: 'స్టార్టప్ ఆఫీస్ & ఇన్వెస్టర్ మీటింగ్ హబ్',
    shortName: 'Entrepreneur',
    companyName: 'LaunchPad Ventures',
    taglineEn: 'Startup floor, investor pitch table, product sprint board, and ops desk',
    taglineTe: 'స్టార్టప్ ఆఫీస్, ఇన్వెస్టర్ మీటింగ్స్, ప్రొడక్ట్ & ఆపరేషన్స్',
    color: '#FB923C',
    accentHex: 0xfb923c,
    center: radialPos(8, RING_RADIUS),
    spawnPoint: radialPos(8, SPAWN_RING_RADIUS),
    shiftTitleEn: '3-Wave Market Shock & Runway Survival',
    shiftTitleTe: 'మార్కెట్ షాక్ & స్టార్టప్ రన్‌వే సర్వైవల్',
    shiftSummaryEn: 'Navigate supplier spikes, competitor price cuts, and viral surges with Price, Marketing & Quality.',
    shiftSummaryTe: 'ఖర్చుల పెరుగుదల & పోటీని తట్టుకుని క్యాష్ రన్‌వే మరియు కస్టమర్ ట్రస్ట్ కాపాడండి.',
  },
  lawyer: {
    id: 'lawyer',
    index: 9,
    angleRad: radialAngle(9),
    nameEn: 'Law Office & Courtroom',
    nameTe: 'లా ఆఫీస్ & కోర్టు హాల్',
    shortName: 'Lawyer',
    companyName: 'Veritas Chambers & Court',
    taglineEn: 'Judge bench, witness stand, client consultation desk, and legal research library',
    taglineTe: 'లా ఆఫీస్, కోర్టు హాల్, క్లయింట్ కన్సల్టేషన్ & కేస్ రీసెర్చ్',
    color: '#818CF8',
    accentHex: 0x818cf8,
    center: radialPos(9, RING_RADIUS),
    spawnPoint: radialPos(9, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Courtroom Objections & Contract Risk Triage',
    shiftTitleTe: 'కోర్టు వాదనలు & కాంట్రాక్ట్ రిస్క్ ట్రయాజ్',
    shiftSummaryEn: 'Raise timely evidentiary objections, cite precedent in order, and balance settlement leverage.',
    shiftSummaryTe: 'సరైన సమయంలో అభ్యంతరాలు చెప్పి, ప్రెసిడెంట్ ఉటంకిస్తూ కేసును బలోపేతం చేయండి.',
  },
  ai_engineer: {
    id: 'ai_engineer',
    index: 10,
    angleRad: radialAngle(10),
    nameEn: 'AI & LLM Engineering Studio',
    nameTe: 'AI & జెన్‌ఏఐ ఇంజనీరింగ్ స్టూడియో',
    shortName: 'AI Engineer',
    companyName: 'SynapseAI Labs',
    taglineEn: 'LLM evaluation consoles, RAG vector pipelines, GPU clusters, and prompt safety guardrails',
    taglineTe: 'LLM ఎవాల్యుయేషన్ కన్సోల్, RAG పైప్‌లైన్, GPU క్లస్టర్ & AI సేఫ్టీ గార్డ్‌రెయిల్స్',
    color: '#06B6D4',
    accentHex: 0x06b6d4,
    center: radialPos(10, RING_RADIUS),
    spawnPoint: radialPos(10, SPAWN_RING_RADIUS),
    shiftTitleEn: 'RAG Hallucination & Inference Latency Rescue',
    shiftTitleTe: 'RAG హాలూసినేషన్ & లేటెన్సీ రెస్క్యూ',
    shiftSummaryEn: 'Sequence retriever grounding, citation checks, and guardrails while keeping token latency fast.',
    shiftSummaryTe: 'RAG గ్రౌండింగ్, గార్డ్‌రెయిల్స్ క్రమంలో అమర్చి తప్పుడు AI సమాధానాలను ఆపండి.',
  },
  uiux: {
    id: 'uiux',
    index: 11,
    angleRad: radialAngle(11),
    nameEn: 'UI/UX & Product Design Studio',
    nameTe: 'UI/UX & ప్రొడక్ట్ డిజైన్ స్టూడియో',
    shortName: 'UI/UX Design',
    companyName: 'PixelCraft Atelier',
    taglineEn: 'Interactive prototype screens, user-journey critique walls, and accessibility color labs',
    taglineTe: 'ఇంటరాక్టివ్ ప్రోటోటైప్ స్క్రీన్లు, యూజర్ జర్నీ & యాక్సెసిబిలిటీ డిజైన్ ల్యాబ్',
    color: '#F472B6',
    accentHex: 0xf472b6,
    center: radialPos(11, RING_RADIUS),
    spawnPoint: radialPos(11, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Checkout Drop-Off & Accessibility Redesign',
    shiftTitleTe: 'చెక్అవుట్ డ్రాప్-ఆఫ్ & యాక్సెసిబిలిటీ రీడిజైన్',
    shiftSummaryEn: 'Run usability audit, fix contrast & touch targets, and trim steps without confusing users.',
    shiftSummaryTe: 'యూజర్ అడ్డంకులు గుర్తించి స్పష్టమైన UI ఫ్లో & కాంట్రాస్ట్ సరిచేయండి.',
  },
  finance: {
    id: 'finance',
    index: 12,
    angleRad: radialAngle(12),
    nameEn: 'Finance, CA & FinTech Desk',
    nameTe: 'ఫైనాన్స్, CA & ఫిన్‌టెక్ డెస్క్',
    shortName: 'Finance & CA',
    companyName: 'Meridian Capital & Audit',
    taglineEn: 'Multi-screen market terminals, cashflow audit ledgers, and compliance risk dashboards',
    taglineTe: 'మార్కెట్ టెర్మినల్స్, క్యాష్‌ఫ్లో ఆడిట్ లెడ్జర్ & రిస్క్ డ్యాష్‌బోర్డులు',
    color: '#22C55E',
    accentHex: 0x22c55e,
    center: radialPos(12, RING_RADIUS),
    spawnPoint: radialPos(12, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Liquidity Crunch & Audit Discrepancy Rescue',
    shiftTitleTe: 'లిక్విడిటీ క్రంచ్ & ఆడిట్ రెస్క్యూ',
    shiftSummaryEn: 'Reconcile ledger mismatches, verify cash buffers, and balance yield vs risk exposure.',
    shiftSummaryTe: 'లెడ్జర్ లోపాలు గుర్తించి నగదు నిల్వ & రిస్క్ నిష్పత్తిని సమతుల్యం చేయండి.',
  },
  marketing: {
    id: 'marketing',
    index: 13,
    angleRad: radialAngle(13),
    nameEn: 'Digital Marketing & Growth Lab',
    nameTe: 'డిజిటల్ మార్కెటింగ్ & గ్రోత్ ల్యాబ్',
    shortName: 'Marketing',
    companyName: 'PulseWave Brand Studio',
    taglineEn: 'Creative campaign wall, conversion attribution screens, and audience testing studio',
    taglineTe: 'క్యాంపెయిన్ వాల్, కన్వర్షన్ ఫన్నెల్ & ఆడియన్స్ టెస్టింగ్ స్టూడియో',
    color: '#FB7185',
    accentHex: 0xfb7185,
    center: radialPos(13, RING_RADIUS),
    spawnPoint: radialPos(13, SPAWN_RING_RADIUS),
    shiftTitleEn: 'Ad ROAS Crash & Funnel Conversion Recovery',
    shiftTitleTe: 'యాడ్ ROAS క్రాష్ & ఫన్నెల్ రికవరీ',
    shiftSummaryEn: 'Fix broken landing-page funnel, cut wasteful ad sets, and scale winning hooks sustainably.',
    shiftSummaryTe: 'వ్యూహాలు సరిచేసి వృధా ఖర్చు తగ్గించి లాభదాయకమైన గ్రోత్ సాధించండి.',
  },
};

function mentorSpawn(index: number, lx = 0.6, lz = 0.4): [number, number, number] {
  const [cx, , cz] = radialPos(index, RING_RADIUS);
  const rotY = Math.atan2(-cx, -cz);
  return [
    cx + lx * Math.cos(rotY) + lz * Math.sin(rotY),
    0,
    cz - lx * Math.sin(rotY) + lz * Math.cos(rotY),
  ];
}

function mentorRot(index: number): number {
  const [cx, , cz] = radialPos(index, RING_RADIUS);
  return Math.atan2(-cx, -cz);
}

export const AVATARS: Record<AvatarId, AvatarProfile> = {
  aarav: {
    id: 'aarav',
    name: 'Aarav',
    roleEn: 'Senior Software Developer',
    roleTe: 'సీనియర్ సాఫ్ట్‌వేర్ డెవలపర్',
    districtId: 'software',
    gender: 'male',
    outfitColor: '#0284C7',
    accentColor: '#00F5D4',
    skinTone: '#D69E7A',
    hairColor: '#181C24',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.96,
    voiceRate: 1.03,
    position: mentorSpawn(0),
    rotationY: mentorRot(0),
    greetingEn: 'Welcome to CloudForge Systems! Walk around our coding bays, sit at a dual-monitor workstation, or ask what shipping real production software feels like.',
    greetingTe: 'క్లౌడ్‌ఫోర్జ్ సాఫ్ట్‌వేర్ ఆఫీస్‌కు స్వాగతం! మా కోడింగ్ డెస్క్‌ల దగ్గర కూర్చొని చూడండి లేదా సాఫ్ట్‌వేర్ డెవలపర్ రోజువారీ పని గురించి అడగండి.',
    bioEn: 'Architects resilient APIs, React frontends, and CI/CD release pipelines.',
    bioTe: 'రియల్-టైమ్ APIలు మరియు డిప్లాయ్‌మెంట్ పైప్‌లైన్లను నిర్మిస్తారు.',
  },
  riya: {
    id: 'riya',
    name: 'Riya',
    roleEn: 'Lead Data Scientist',
    roleTe: 'లీడ్ డేటా సైంటిస్ట్',
    districtId: 'datascience',
    gender: 'female',
    outfitColor: '#2563EB',
    accentColor: '#38BDF8',
    skinTone: '#DEAB89',
    hairColor: '#1F1B24',
    hairStyle: 'bun',
    hasGlasses: false,
    voicePitch: 1.1,
    voiceRate: 1.02,
    position: mentorSpawn(1),
    rotationY: mentorRot(1),
    greetingEn: 'Hey! Here in our Data Lab, 70% of the job is cleaning messy SQL tables and preventing model leakage—not just tuning algorithms. Want to test it?',
    greetingTe: 'హలో! మా డేటా సైన్స్ ల్యాబ్‌లో 70% పని SQL డేటా శుభ్రం చేయడం & లీకేజ్ ఆపడమే. మా వర్క్‌స్టేషన్ ట్రై చేస్తారా?',
    bioEn: 'Leads customer churn modeling, SQL analytics, and experimentation.',
    bioTe: 'చర్న్ మోడలింగ్, SQL అనలిటిక్స్ మరియు మోడల్ ఎవాల్యుయేషన్ నిపుణురాలు.',
  },
  meera: {
    id: 'meera',
    name: 'Dr. Meera',
    roleEn: 'Emergency & Clinical Doctor',
    roleTe: 'ఎమర్జెన్సీ & క్లినికల్ డాక్టర్',
    districtId: 'doctor',
    gender: 'female',
    outfitColor: '#F1F5F9',
    accentColor: '#10B981',
    skinTone: '#CFA07E',
    hairColor: '#1A181D',
    hairStyle: 'bun',
    hasGlasses: true,
    voicePitch: 1.05,
    voiceRate: 0.98,
    position: mentorSpawn(2, 1.4, 0.8),
    rotationY: mentorRot(2),
    greetingEn: 'Welcome to Aegis Hospital. Medicine brings immense purpose, yet tests your calm under long shifts, EHR paperwork, and diagnostic uncertainty.',
    greetingTe: 'ఏజిస్ ఆసుపత్రికి స్వాగతం. వైద్య వృత్తి ఎంతో గొప్పది కానీ సుదీర్ఘ షిఫ్ట్‌లు & ఒత్తిడిలో ప్రశాంతంగా నిర్ణయాలు తీసుకోవాలి.',
    bioEn: 'Attending emergency physician overseeing triage & rapid diagnostics.',
    bioTe: 'ఎమర్జెన్సీ ట్రయాజ్ & డయాగ్నొస్టిక్స్ పర్యవేక్షించే వైద్యురాలు.',
  },
  arjun: {
    id: 'arjun',
    name: 'Arjun',
    roleEn: 'Senior Civil & Structural Engineer',
    roleTe: 'సీనియర్ సివిల్ & స్ట్రక్చరల్ ఇంజనీర్',
    districtId: 'civil',
    gender: 'male',
    outfitColor: '#D97706',
    accentColor: '#F59E0B',
    skinTone: '#C88D68',
    hairColor: '#14161D',
    hairStyle: 'short',
    hasGlasses: false,
    voicePitch: 0.92,
    voiceRate: 1.0,
    position: mentorSpawn(3),
    rotationY: mentorRot(3),
    greetingEn: 'Welcome to our construction bay & site office! Civil engineering splits between dusty site safety checks and structural load spreadsheets. Ask me anything!',
    greetingTe: 'మా కన్‌స్ట్రక్షన్ సైట్ & ఇంజనీరింగ్ ఆఫీస్‌కు స్వాగతం! సైట్ ఇన్‌స్పెక్షన్ మరియు లోడ్ లెక్కల గురించి అడగండి.',
    bioEn: 'Oversees reinforced concrete structures, soil bearings, and site inspections.',
    bioTe: 'బిల్డింగ్ లోడ్ డిజైన్ & సైట్ భద్రతా తనిఖీలు నిర్వహిస్తారు.',
  },
  ananya: {
    id: 'ananya',
    name: 'Ananya',
    roleEn: 'Lead Mechanical Engineer',
    roleTe: 'లీడ్ మెకానికల్ ఇంజనీర్',
    districtId: 'mechanical',
    gender: 'female',
    outfitColor: '#7C3AED',
    accentColor: '#A855F7',
    skinTone: '#D19A78',
    hairColor: '#191622',
    hairStyle: 'bob',
    hasGlasses: true,
    voicePitch: 1.04,
    voiceRate: 1.0,
    position: mentorSpawn(4),
    rotationY: mentorRot(4),
    greetingEn: 'Welcome to Kinetix Manufacturing! You cannot click Undo when steel shears or motors overheat—every tolerance and thermal watt counts.',
    greetingTe: 'కైనెటిక్స్ మెకానికల్ ప్లాంట్‌కు స్వాగతం! హార్డ్‌వేర్‌లో ప్రతీ మిల్లీమీటర్ టాలరెన్స్ మరియు ఉష్ణోగ్రత ముఖ్యం.',
    bioEn: 'Architects CNC assemblies, robotic actuators, and thermal test rigs.',
    bioTe: 'CNC అసెంబ్లీలు, రోబోటిక్ ఆర్మ్స్ & థర్మల్ టెస్టింగ్ నిపుణురాలు.',
  },
  kabir: {
    id: 'kabir',
    name: 'Kabir',
    roleEn: 'Lead Cybersecurity Analyst',
    roleTe: 'లీడ్ సైబర్ సెక్యూరిటీ అనలిస్ట్',
    districtId: 'cybersecurity',
    gender: 'male',
    outfitColor: '#E11D48',
    accentColor: '#F43F5E',
    skinTone: '#CFA07A',
    hairColor: '#15171F',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.94,
    voiceRate: 1.04,
    position: mentorSpawn(5),
    rotationY: mentorRot(5),
    greetingEn: 'Welcome to Sentinel SOC. Forget Hollywood hacking—90% of our shift is triaging noisy SIEM alerts, patching CVEs, and containing breaches calmly.',
    greetingTe: 'సెంటినెల్ SOC సెంటర్‌కు స్వాగతం! సినిమాల్లోలా కాకుండా అసలు సైబర్ సెక్యూరిటీ అంటే అలర్ట్‌లను విశ్లేషించి దాడులను అడ్డుకోవడం.',
    bioEn: 'Directs 24/7 threat hunting, SIEM triage, and incident containment.',
    bioTe: '24/7 థ్రెట్ హంటింగ్ & ఇన్సిడెంట్ రెస్పాన్స్ టీమ్ లీడ్.',
  },
  priya: {
    id: 'priya',
    name: 'Priya',
    roleEn: 'Senior STEM Educator',
    roleTe: 'సీనియర్ టీచర్ & ఎడ్యుకేటర్',
    districtId: 'teacher',
    gender: 'female',
    outfitColor: '#0D9488',
    accentColor: '#FBBF24',
    skinTone: '#D69E7A',
    hairColor: '#1A171C',
    hairStyle: 'bob',
    hasGlasses: true,
    voicePitch: 1.08,
    voiceRate: 0.99,
    position: mentorSpawn(6, -0.4, -1.8),
    rotationY: mentorRot(6),
    greetingEn: 'Welcome to Horizon Classroom! Teaching is half live classroom energy and half late-night lesson design, grading, and adapting to 30 different minds.',
    greetingTe: 'హొరైజన్ క్లాస్‌రూమ్‌కు స్వాగతం! టీచింగ్ అంటే పాఠం చెప్పడమే కాదు, ప్రతీ విద్యార్థి ఆలోచనా విధానానికి తగ్గట్టు మార్గనిర్దేశం చేయడం.',
    bioEn: 'Designs interactive STEM curricula and differentiated classroom labs.',
    bioTe: 'ఇంటరాక్టివ్ పాఠ్యప్రణాళిక & విద్యార్థుల మార్గదర్శి.',
  },
  neha: {
    id: 'neha',
    name: 'Neha',
    roleEn: 'Principal Architect',
    roleTe: 'ప్రిన్సిపల్ ఆర్కిటెక్ట్',
    districtId: 'architect',
    gender: 'female',
    outfitColor: '#DB2777',
    accentColor: '#EC4899',
    skinTone: '#DEB08E',
    hairColor: '#1D1821',
    hairStyle: 'bun',
    hasGlasses: false,
    voicePitch: 1.06,
    voiceRate: 1.0,
    position: mentorSpawn(7),
    rotationY: mentorRot(7),
    greetingEn: 'Welcome to Atelier Studio! Architecture is 20% sketching bold forms and 80% building codes, client budget compromises, and site coordination.',
    greetingTe: 'అటెలియర్ ఆర్కిటెక్చర్ స్టూడియోకి స్వాగతం! డిజైన్‌తో పాటు బిల్డింగ్ కోడ్లు, బడ్జెట్ & సైట్ సమన్వయం 80% ఉంటాయి.',
    bioEn: 'Leads sustainable spatial design, BIM 3D modeling, and code compliance.',
    bioTe: 'సస్టైనబుల్ స్పేషియల్ డిజైన్ & 3D BIM ఆర్కిటెక్ట్.',
  },
  vikram: {
    id: 'vikram',
    name: 'Vikram',
    roleEn: 'Startup Founder & Operator',
    roleTe: 'స్టార్టప్ ఫౌండర్ & ఆపరేటర్',
    districtId: 'entrepreneur',
    gender: 'male',
    outfitColor: '#EA580C',
    accentColor: '#FB923C',
    skinTone: '#C8926E',
    hairColor: '#1B1E28',
    hairStyle: 'short',
    hasGlasses: false,
    voicePitch: 0.91,
    voiceRate: 1.04,
    position: mentorSpawn(8),
    rotationY: mentorRot(8),
    greetingEn: 'Welcome to LaunchPad Startup HQ! Founders wear every hat—fixing customer churn in the morning and defending cash runway to investors by 4 PM.',
    greetingTe: 'లాంచ్‌ప్యాడ్ స్టార్టప్ ఆఫీస్‌కు స్వాగతం! ఫౌండర్ అంటే కస్టమర్ సమస్యల నుండి ఇన్వెస్టర్ మీటింగ్ల వరకు అన్నీ స్వయంగా చూసుకోవాలి.',
    bioEn: 'Built two SaaS startups; mentors early founders on unit economics.',
    bioTe: 'రెండు SaaS స్టార్టప్స్ నిర్మించిన ఫౌండర్ & మెంటర్.',
  },
  dev: {
    id: 'dev',
    name: 'Adv. Dev',
    roleEn: 'Litigation & Corporate Lawyer',
    roleTe: 'లిటిగేషన్ & కార్పొరేట్ లాయర్',
    districtId: 'lawyer',
    gender: 'male',
    outfitColor: '#4F46E5',
    accentColor: '#818CF8',
    skinTone: '#D29B76',
    hairColor: '#16171F',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.89,
    voiceRate: 0.99,
    position: mentorSpawn(9),
    rotationY: mentorRot(9),
    greetingEn: 'Welcome to Veritas Chambers & Court. Courtroom speeches are only 10% of law—90% is reading dense contracts, researching precedents, and drafting tight arguments.',
    greetingTe: 'వెరిటాస్ లా ఆఫీస్ & కోర్టుకు స్వాగతం! కోర్టు వాదనలు 10% మాత్రమే—90% పని డాక్యుమెంట్లు చదవడం & కేస్ రీసెర్చ్.',
    bioEn: 'Handles commercial litigation, contract risk audits, and appellate briefs.',
    bioTe: 'కమర్షియల్ లిటిగేషన్ & కాంట్రాక్ట్ రిస్క్ నిపుణుడు.',
  },
  kavya: {
    id: 'kavya',
    name: 'Kavya',
    roleEn: 'Lead AI Systems Architect',
    roleTe: 'లీడ్ AI సిస్టమ్స్ ఆర్కిటెక్ట్',
    districtId: 'ai_engineer',
    gender: 'female',
    outfitColor: '#0891B2',
    accentColor: '#06B6D4',
    skinTone: '#D49E7B',
    hairColor: '#18181B',
    hairStyle: 'bob',
    hasGlasses: true,
    voicePitch: 1.03,
    voiceRate: 1.01,
    position: mentorSpawn(10),
    rotationY: mentorRot(10),
    greetingEn: 'Welcome to SynapseAI Labs! Building real AI products is less about flashy demos and 80% about evaluations, grounding hallucinations, and cutting token latency.',
    greetingTe: 'సైనాప్స్ AI ల్యాబ్స్‌కు స్వాగతం! నిజమైన AI ప్రొడక్ట్ అంటే కేవలం ప్రాంప్ట్ రాయడం కాదు—హాలూసినేషన్లు తగ్గించి వేగాన్ని పెంచడం.',
    bioEn: 'Designs production RAG systems, multi-agent evaluators, and latency guardrails.',
    bioTe: 'ప్రొడక్షన్ RAG సిస్టమ్స్ & AI ఎవాల్యుయేషన్ నిపుణురాలు.',
  },
  zoya: {
    id: 'zoya',
    name: 'Zoya',
    roleEn: 'Principal Product & UX Designer',
    roleTe: 'ప్రిన్సిపల్ ప్రొడక్ట్ & UX డిజైనర్',
    districtId: 'uiux',
    gender: 'female',
    outfitColor: '#DB2777',
    accentColor: '#F472B6',
    skinTone: '#DFB38F',
    hairColor: '#271A15',
    hairStyle: 'bun',
    hasGlasses: false,
    voicePitch: 1.06,
    voiceRate: 0.99,
    position: mentorSpawn(11),
    rotationY: mentorRot(11),
    greetingEn: 'Welcome to PixelCraft Atelier! Great UX is not decorating buttons—it is watching real users struggle and removing friction until the product feels effortless.',
    greetingTe: 'పిక్సెల్‌క్రాఫ్ట్ స్టూడియోకు స్వాగతం! UX డిజైన్ అంటే కేవలం అందమైన రంగులు కాదు—యూజర్ ఎక్కడ కష్టపడుతున్నారో చూసి దాన్ని సులభతరం చేయడం.',
    bioEn: 'Leads user research, design systems, and accessible mobile checkout flows.',
    bioTe: 'యూజర్ రీసెర్చ్, డిజైన్ సిస్టమ్స్ & యాక్సెసిబిలిటీ నిపుణురాలు.',
  },
  siddharth: {
    id: 'siddharth',
    name: 'Siddharth',
    roleEn: 'Chartered Accountant & FinTech Risk VP',
    roleTe: 'చార్టర్డ్ అకౌంటెంట్ & ఫిన్‌టెక్ రిస్క్ VP',
    districtId: 'finance',
    gender: 'male',
    outfitColor: '#15803D',
    accentColor: '#22C55E',
    skinTone: '#C8926E',
    hairColor: '#18181B',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.9,
    voiceRate: 0.98,
    position: mentorSpawn(12),
    rotationY: mentorRot(12),
    greetingEn: 'Welcome to Meridian Capital! Finance rewards sharp skepticism—spotting disguised working-capital burn in a spreadsheet long before it hits the headline.',
    greetingTe: 'మెరిడియన్ క్యాపిటల్‌కు స్వాగతం! ఫైనాన్స్ & CA లో నిజమైన నైపుణ్యం అంటే బ్యాలెన్స్ షీట్‌లో దాగి ఉన్న నగదు రిస్క్‌లను ముందే పట్టుకోవడం.',
    bioEn: 'Audits corporate liquidity, FinTech lending risk, and capital allocation.',
    bioTe: 'కార్పొరేట్ ఆడిట్, లిక్విడిటీ & ఫిన్‌టెక్ రిస్క్ నిపుణుడు.',
  },
  tara: {
    id: 'tara',
    name: 'Tara',
    roleEn: 'Head of Digital Growth & Brand',
    roleTe: 'హెడ్ ఆఫ్ డిజిటల్ గ్రోత్ & బ్రాండ్',
    districtId: 'marketing',
    gender: 'female',
    outfitColor: '#E11D48',
    accentColor: '#FB7185',
    skinTone: '#D6A27E',
    hairColor: '#1E1B18',
    hairStyle: 'bob',
    hasGlasses: false,
    voicePitch: 1.05,
    voiceRate: 1.02,
    position: mentorSpawn(13),
    rotationY: mentorRot(13),
    greetingEn: 'Welcome to PulseWave Media! Modern marketing is half creative storytelling and half ruthless attribution math—cutting dead ad spend fast.',
    greetingTe: 'పల్స్‌వేవ్ మీడియాకు స్వాగతం! డిజిటల్ మార్కెటింగ్ అంటే సృజనాత్మక కథలతో పాటు కస్టమర్ కొనుగోలు డేటాను విశ్లేషించడం.',
    bioEn: 'Scales creative acquisition funnels, retention loops, and brand positioning.',
    bioTe: 'డిజిటల్ క్యాంపెయిన్లు, ఫన్నెల్ ఆప్టిమైజేషన్ & బ్రాండ్ స్ట్రాటజీ నిపుణురాలు.',
  },
};

export interface DomainQA {
  routine: { en: string; te: string };
  hardest: { en: string; te: string };
  entry: { en: string; te: string };
  myth: { en: string; te: string };
  stress: { en: string; te: string };
  math: { en: string; te: string };
  salary: { en: string; te: string };
}

export const DOMAIN_QA: Record<CareerId, DomainQA> = {
  software: {
    routine: {
      en: 'Roughly 20% sprint standups & architecture chats, 50% writing and debugging code, 15% reviewing teammate PRs, and 15% monitoring deployments.',
      te: '20% టీమ్ మీటింగ్స్, 50% కోడ్ రాయడం & డీబగ్గింగ్, 15% కోడ్ రివ్యూ, 15% డిప్లాయ్‌మెంట్ మానిటరింగ్ ఉంటాయి.',
    },
    hardest: {
      en: 'Hunting down an elusive production bug under deadline or sitting with legacy code nobody documented.',
      te: 'డాక్యుమెంటేషన్ లేని పాత కోడ్‌లో బగ్ వెతకడం మరియు ప్రొడక్షన్ అవుటేజ్ సమయం అత్యంత కష్టం.',
    },
    entry: {
      en: 'Build 3 deployed full-stack apps, master Git, APIs, databases, and explain how you debugged real failures.',
      te: '3 రియల్ ఫుల్-స్టాక్ ప్రాజెక్టులు నిర్మించి Git, APIలు & డేటాబేస్‌పై పట్టు సాధించండి.',
    },
    myth: {
      en: 'Myth: Developers code silently in dark rooms nonstop. Reality: Communication, code reviews, and reading existing code take half your week.',
      te: 'అపోహ: రోజంతా ఒంటరిగా కోడ్ రాయడమే. వాస్తవం: సగం సమయం ఇతరుల కోడ్ చదవడం & టీమ్ చర్చల్లోనే గడుస్తుంది.',
    },
    stress: {
      en: 'Calm most days, intense spikes during release freezes or server outages.',
      te: 'సాధారణంగా ప్రశాంతం, కానీ సర్వర్ డౌన్ లేదా రిలీజ్ రోజుల్లో ఒత్తిడి ఎక్కువ.',
    },
    math: {
      en: 'Logical problem-solving and basic algebra matter far more than calculus for 90% of software jobs.',
      te: '90% సాఫ్ట్‌వేర్ ఉద్యోగాలకు కష్టమైన మ్యాథ్స్ అవసరం లేదు; బేసిక్ లాజిక్ సరిపోతుంది.',
    },
    salary: {
      en: 'Strong starting salaries with steep growth if you enjoy continuous learning as tools evolve.',
      te: 'ప్రారంభ జీతాలు బాగుంటాయి, కొత్త టెక్నాలజీలు నేర్చుకుంటే వేగంగా ఎదుగుతారు.',
    },
  },
  datascience: {
    routine: {
      en: '70% writing SQL queries, cleaning messy NULLs/outliers, and aligning metrics; 30% training models and presenting clear takeaways.',
      te: '70% SQL క్వెరీలు & డేటా క్లీనింగ్, 30% మోడల్ ట్రైనింగ్ & ప్రెజెంటేషన్ ఉంటాయి.',
    },
    hardest: {
      en: 'Spotting subtle data leakage or explaining to executives why a metric actually dropped.',
      te: 'మోడల్‌లో డేటా లీకేజ్ గుర్తించడం మరియు వ్యాపార బృందానికి నిజమైన కారణాలు వివరించడం.',
    },
    entry: {
      en: 'Master SQL, Python (Pandas/Scikit-learn), statistics intuition, and publish end-to-end decision case studies.',
      te: 'SQL, పైథాన్, స్టాటిస్టిక్స్ నేర్చుకుని రియల్ డేటాసెట్లపై కేస్ స్టడీలు చేయండి.',
    },
    myth: {
      en: 'Myth: Building deep neural networks all day. Reality: Clean tables, SQL, and preventing biased evaluations win 90% of the time.',
      te: 'అపోహ: రోజంతా AI మోడల్స్ చేయడం. వాస్తవం: 90% విజయం SQL మరియు డేటా శుభ్రతపై ఆధారపడుతుంది.',
    },
    stress: {
      en: 'Low physical stress, high cognitive ambiguity when stakeholders expect magic from noisy data.',
      te: 'శారీరక శ్రమ తక్కువ, కానీ గజిబిజి డేటా నుండి ఖచ్చితమైన సమాధానాలు ఇవ్వడం సవాలు.',
    },
    math: {
      en: 'Probability, distributions, A/B testing significance, and linear algebra intuition are genuinely useful daily.',
      te: 'ప్రాబబిలిటీ, స్టాటిస్టిక్స్ మరియు A/B టెస్టింగ్ అవగాహన రోజూ ఉపయోగపడుతుంది.',
    },
    salary: {
      en: 'High compensation in product, fintech, and AI teams when you tie models directly to business ROI.',
      te: 'బిజినెస్ ఫలితాలకు ఉపయోగపడే మోడల్స్ చేయగలిగితే చాలా మంచి జీతం లభిస్తుంది.',
    },
  },
  doctor: {
    routine: {
      en: 'Morning rounds, rapid triage vitals, diagnostic orders, electronic chart documentation, and guiding worried families.',
      te: 'ఉదయం రౌండ్స్, ట్రయాజ్ చెకింగ్, రిపోర్టుల విశ్లేషణ, రికార్డులు రాయడం మరియు కుటుంబాలతో మాట్లాడటం.',
    },
    hardest: {
      en: 'Long 12–24 hour shifts, heavy paperwork, and emotional resilience when outcomes are uncertain.',
      te: '12–24 గంటల షిఫ్ట్‌లు, పేపర్‌వర్క్ మరియు క్లిష్ట పరిస్థితుల్లో మానసిక ధైర్యం నిలుపుకోవడం.',
    },
    entry: {
      en: 'Accredited medical/nursing degree + entrance exams + multi-year supervised clinical residency.',
      te: 'తప్పనిసరిగా NEET/మెడికల్ డిగ్రీ మరియు సంవత్సరాల క్లినికల్ ప్రాక్టీస్ అవసరం.',
    },
    myth: {
      en: 'Myth: Endless TV-style dramatic surgeries. Reality: 80% is structured checklists, listening, and preventive follow-up.',
      te: 'అపోహ: సినిమాల్లోలా రోజంతా సర్జరీలు. వాస్తవం: 80% క్రమబద్ధమైన ప్రోటోకాల్స్ & పేషెంట్ కేర్.',
    },
    stress: {
      en: 'High stakes and irregular sleep; deeply rewarding if caring for people energizes you.',
      te: 'బాధ్యత ఎక్కువ, నిద్ర తక్కువ; కానీ ప్రాణాలు కాపాడే తృప్తి మరెక్కడా ఉండదు.',
    },
    math: {
      en: 'Dosage ratios and lab trend interpretation—biology and clinical observation lead.',
      te: 'మందుల మోతాదు లెక్కలు సరిపోతాయి; బయాలజీ & పరిశీలనా శక్తి కీలకం.',
    },
    salary: {
      en: 'Modest pay during training years, stable high earning and social trust after specialization.',
      te: 'చదువు/ట్రైనింగ్ సమయంలో ఆదాయం తక్కువైనా, స్పెషలైజేషన్ తర్వాత స్థిరమైన గౌరవం & జీతం ఉంటాయి.',
    },
  },
  civil: {
    routine: {
      en: 'Morning site safety & concrete/rebar inspections; afternoon structural calculations, AutoCAD drawings, and contractor coordination.',
      te: 'ఉదయం సైట్ & స్టీల్/కాంక్రీట్ తనిఖీ; మధ్యాహ్నం డ్రాయింగ్లు & కాంట్రాక్టర్లతో సమన్వయం.',
    },
    hardest: {
      en: 'Weather delays, contractor disputes, and zero room for error on structural load safety.',
      te: 'వాతావరణ ఆటంకాలు, కాంట్రాక్టర్లతో చర్చలు మరియు బిల్డింగ్ భద్రతలో రాజీ పడకపోవడం.',
    },
    entry: {
      en: 'Civil Engineering degree, AutoCAD/STAAD.Pro skills, and hands-on site internship exposure.',
      te: 'సివిల్ ఇంజనీరింగ్ డిగ్రీ, AutoCAD/STAAD నైపుణ్యాలు మరియు సైట్ ఇంటర్న్‌షిప్.',
    },
    myth: {
      en: 'Myth: Just drawing pretty bridges in AC offices. Reality: Boots on muddy sites managing real tolerances and budgets.',
      te: 'అపోహ: AC ఆఫీసులో బొమ్మలు వేయడం. వాస్తవం: ఎండలో సైట్‌పై నిలబడి నాణ్యతను పరీక్షించడం.',
    },
    stress: {
      en: 'Physical outdoor exposure plus strict regulatory accountability for public safety.',
      te: 'బయటి పని శ్రమతో పాటు ప్రజల భద్రతకు సంబంధించిన చట్టపరమైన బాధ్యత ఉంటుంది.',
    },
    math: {
      en: 'Mechanics, geometry, load vectors, and material strength calculations are used constantly.',
      te: 'మెకానిక్స్, జ్యామితి & లోడ్ లెక్కలు ప్రతీ ప్రాజెక్టులో కీలకం.',
    },
    salary: {
      en: 'Steady growth from site engineer to project director or infrastructure consultant.',
      te: 'సైట్ ఇంజనీర్ నుండి ప్రాజెక్ట్ డైరెక్టర్ వరకు స్థిరమైన ఎదుగుదల ఉంటుంది.',
    },
  },
  mechanical: {
    routine: {
      en: 'CAD modeling, tolerance stack-up checks, CNC/shop-floor trials, and thermal or vibration bench testing.',
      te: 'CAD మోడలింగ్, CNC మెషిన్ పరీక్షలు మరియు థర్మల్/వైబ్రేషన్ టెస్టింగ్.',
    },
    hardest: {
      en: 'Waiting for machined prototypes only to uncover a thermal or clearance mismatch.',
      te: 'వారాల తర్వాత వచ్చిన హార్డ్‌వేర్ భాగం వేడి లేదా సైజు వల్ల ఫిట్ కాకపోతే మళ్ళీ డిజైన్ చేయడం.',
    },
    entry: {
      en: 'Mechanical/Mechatronics degree, SolidWorks/Fusion CAD, GD&T, and physical workshop builds.',
      te: 'మెకానికల్ డిగ్రీ, SolidWorks CAD మరియు ప్రాక్టికల్ వర్క్‌షాప్ ప్రాజెక్టులు.',
    },
    myth: {
      en: 'Myth: Designing sports cars on day one. Reality: Optimizing brackets, bearings, thermal dissipation, and manufacturability.',
      te: 'అపోహ: మొదటి రోజే స్పోర్ట్స్ కార్ డిజైన్. వాస్తవం: చిన్న భాగాల మన్నిక & వేడి నియంత్రణ.',
    },
    stress: {
      en: 'Moderate daily pace with spikes before factory tooling freeze deadlines.',
      te: 'సాధారణంగా నిలకడగా ఉంటుంది, ప్రొడక్షన్ డెడ్‌లైన్ల వద్ద ఒత్తిడి పెరుగుతుంది.',
    },
    math: {
      en: 'Physics, thermodynamics, torque, and stress-strain calculations appear directly in your designs.',
      te: 'ఫిజిక్స్, థర్మోడైనమిక్స్ & టార్క్ లెక్కలు ఇక్కడ ప్రత్యక్షంగా ఉపయోగపడతాయి.',
    },
    salary: {
      en: 'Strong demand in EVs, aerospace, robotics, and precision manufacturing.',
      te: 'EV, ఏరోస్పేస్ & రోబోటిక్స్ రంగాల్లో మంచి డిమాండ్ ఉంది.',
    },
  },
  cybersecurity: {
    routine: {
      en: 'Monitoring SIEM dashboards, triaging suspicious logins, patching vulnerabilities, and running incident drills.',
      te: 'SIEM డాష్‌బోర్డ్ మానిటరింగ్, అనుమానాస్పద లాగిన్ల తనిఖీ & సెక్యూరిటీ ప్యాచింగ్.',
    },
    hardest: {
      en: '95% false-positive alert fatigue—while missing the 1 real silent attacker.',
      te: 'వందలాది తప్పుడు అలర్ట్ల మధ్య అసలైన ఒక హ్యాకర్ దాడిని మిస్ కాకుండా పట్టుకోవడం.',
    },
    entry: {
      en: 'Master networking (TCP/IP, DNS), Linux, cloud IAM, and practice defensive labs (Blue Team/SOC).',
      te: 'నెట్‌వర్కింగ్, లినక్స్ & క్లౌడ్ సెక్యూరిటీ నేర్చుకుని ప్రాక్టీస్ ల్యాబ్స్ చేయండి.',
    },
    myth: {
      en: 'Myth: Hoodie hackers breaking into banks in 10 seconds. Reality: Methodical log forensics, access policies, and calm containment.',
      te: 'అపోహ: సినిమాల్లోలా హ్యాకింగ్. వాస్తవం: లాగ్స్ పరిశీలన, పాలసీలు & దాడులను అడ్డుకోవడం.',
    },
    stress: {
      en: 'High alertness during active ransomware or zero-day emergencies.',
      te: 'సైబర్ దాడి జరిగినప్పుడు తక్షణమే స్పందించాల్సిన ఒత్తిడి ఉంటుంది.',
    },
    math: {
      en: 'Minimal advanced math for SOC/AppSec—systems thinking, networking, and logic rule.',
      te: 'పెద్ద మ్యాథ్స్ అవసరం లేదు; నెట్‌వర్కింగ్ & లాజిక్ చాలా ముఖ్యం.',
    },
    salary: {
      en: 'High global demand and strong pay as cloud & AI security threats expand.',
      te: 'క్లౌడ్ & AI పెరుగుతున్న కొద్దీ సైబర్ సెక్యూరిటీ జీతాలు చాలా ఎక్కువగా ఉన్నాయి.',
    },
  },
  teacher: {
    routine: {
      en: 'Delivering live lessons, adapting explanations on the fly, grading assignments, and mentoring individual students.',
      te: 'పాఠాలు బోధించడం, విద్యార్థుల సందేహాలు తీర్చడం, అసైన్‌మెంట్లు దిద్దడం & వ్యక్తిగత మార్గదర్శనం.',
    },
    hardest: {
      en: 'Maintaining patience and energy across 30+ varied learners plus evening prep & admin work.',
      te: 'భిన్నమైన విద్యార్థులందరికీ ఓపికగా అర్థమయ్యేలా చెప్పడం మరియు పాఠాల తయారీ.',
    },
    entry: {
      en: 'Subject mastery degree + teaching credential (B.Ed/Certification) + classroom communication practice.',
      te: 'సబ్జెక్టులో డిగ్రీ, B.Ed/టీచింగ్ సర్టిఫికేషన్ మరియు బోధనా నైపుణ్యం.',
    },
    myth: {
      en: 'Myth: Short 4-hour school days. Reality: Lesson prep, grading, and emotional mentoring extend well past school hours.',
      te: 'అపోహ: కేవలం స్కూల్ గంటలు మాత్రమే పని. వాస్తవం: ప్రిపరేషన్ & గ్రేడింగ్ అదనపు సమయం తీసుకుంటాయి.',
    },
    stress: {
      en: 'Vocal and emotional energy management; deeply fulfilling when a concept clicks for a student.',
      te: 'మానసిక శక్తి అవసరం; విద్యార్థికి పాఠం అర్థమైనప్పుడు కలిగే ఆనందం వెలకట్టలేనిది.',
    },
    math: {
      en: 'Depends on subject taught—clarity of explanation and empathy matter universally.',
      te: 'బోధించే సబ్జెక్టుపై ఆధారపడి ఉంటుంది; స్పష్టంగా చెప్పగలగడం ముఖ్యం.',
    },
    salary: {
      en: 'Modest public/school base pay; higher upside in specialized EdTech, coaching, or university leadership.',
      te: 'సాధారణ స్కూల్ జీతాలు స్థిరంగా ఉంటాయి; ఎడ్‌టెక్/హయ్యర్ ఎడ్యుకేషన్‌లో ఎక్కువ ఆదాయం ఉంటుంది.',
    },
  },
  architect: {
    routine: {
      en: '3D BIM modeling, daylight & floor-area checks, client design reviews, and resolving construction clashes.',
      te: '3D BIM మోడలింగ్, క్లయింట్ రివ్యూలు & నిర్మాణ నిబంధనల తనిఖీ.',
    },
    hardest: {
      en: 'Balancing bold creative vision against strict municipal codes, structural limits, and client budget cuts.',
      te: 'క్రియేటివ్ డిజైన్‌ను బడ్జెట్ మరియు మునిసిపల్ నిబంధనలకు అనుగుణంగా మార్చడం.',
    },
    entry: {
      en: 'B.Arch degree + licensing internships + portfolio demonstrating spatial logic & technical detailing.',
      te: 'B.Arch డిగ్రీ, డిజైన్ పోర్ట్‌ఫోలియో & ఆర్కిటెక్చరల్ ఇంటర్న్‌షిప్.',
    },
    myth: {
      en: 'Myth: Pure artistic sketching. Reality: 80% technical detailing, fire codes, MEP coordination, and client persuasion.',
      te: 'అపోహ: కేవలం డ్రాయింగ్. వాస్తవం: 80% టెక్నికల్ డీటైలింగ్, కోడ్లు & క్లయింట్ సమన్వయం.',
    },
    stress: {
      en: 'Long studio hours before client critiques and permit submission deadlines.',
      te: 'క్లయింట్ ప్రజెంటేషన్ల ముందు స్టూడియోలో ఎక్కువ గంటలు పనిచేయాల్సి ఉంటుంది.',
    },
    math: {
      en: 'Practical geometry, scale ratios, sun angles, and area/budget calculations every day.',
      te: 'జ్యామితి, స్కేల్ నిష్పత్తులు & ఏరియా లెక్కలు రోజూ ఉపయోగపడతాయి.',
    },
    salary: {
      en: 'Slow early pay during apprenticeship; strong reputation & fee growth once licensed or running a studio.',
      te: 'ప్రారంభంలో తక్కువగా ఉన్నా, లైసెన్స్ & అనుభవం వచ్చాక ఆదాయం బాగా పెరుగుతుంది.',
    },
  },
  entrepreneur: {
    routine: {
      en: 'Talking to customers, reviewing burn/revenue metrics, unblocking product builds, and pitching partners or investors.',
      te: 'కస్టమర్లతో మాట్లాడటం, ఆదాయ-వ్యయాల సమీక్ష, ప్రొడక్ట్ పనులు & ఇన్వెస్టర్ పిచ్‌లు.',
    },
    hardest: {
      en: 'Constant uncertainty, repeated rejection, and carrying responsibility for payroll when revenue dips.',
      te: 'నిరంతర అనిశ్చితి, తిరస్కరణలు మరియు ఆదాయం తగ్గినప్పుడు జీతాల బాధ్యత.',
    },
    entry: {
      en: 'Launch a tiny paid product or service today—learn customer discovery, sales, and cash-flow discipline.',
      te: 'చిన్న ప్రాజెక్ట్/బిజినెస్ ప్రారంభించి సేల్స్, కస్టమర్ ఫీడ్‌బ్యాక్ & క్యాష్ ఫ్లో నేర్చుకోండి.',
    },
    myth: {
      en: 'Myth: Instant glamour and being your own relaxed boss. Reality: Everyone—customers and investors—is your boss.',
      te: 'అపోహ: బాస్ లేని స్వేచ్ఛ. వాస్తవం: కస్టమర్లు & ఇన్వెస్టర్లు అందరూ మన బాసులే!',
    },
    stress: {
      en: 'Highest emotional volatility; energizing if autonomy and solving chaotic puzzles excite you.',
      te: 'ఒడిదుడుకులు ఎక్కువ; స్వతంత్రంగా సమస్యలు పరిష్కరించేవారికి ఇది ఉత్సాహాన్నిస్తుంది.',
    },
    math: {
      en: 'Unit economics—CAC, LTV, gross margin, and cash runway arithmetic—determines survival.',
      te: 'లాభనష్టాలు, మార్జిన్లు & క్యాష్ రన్‌వే లెక్కలు వ్యాపారాన్ని కాపాడతాయి.',
    },
    salary: {
      en: 'Low or zero early salary traded for equity ownership and uncapped upside if the business scales.',
      te: 'ప్రారంభంలో జీతం తక్కువైనా, కంపెనీ ఎదిగితే అపరిమిత లాభం ఉంటుంది.',
    },
  },
  lawyer: {
    routine: {
      en: 'Reading contracts and case precedents, interviewing clients, drafting tight legal briefs, and arguing motions.',
      te: 'కాంట్రాక్టులు & పాత తీర్పులు చదవడం, క్లయింట్లతో చర్చలు, బ్రీఫ్‌లు రాయడం & కోర్టు వాదనలు.',
    },
    hardest: {
      en: 'Dense reading for hours, unforgiving filing deadlines, and managing anxious or adversarial parties.',
      te: 'గంటల తరబడి చదవడం, గడువులోపు డాక్యుమెంట్లు వేయడం & కఠినమైన వాదనలు.',
    },
    entry: {
      en: 'Law degree (LLB/JD) + bar exam + clerking or junior associate training under senior counsel.',
      te: 'లా డిగ్రీ (LLB), బార్ ఎగ్జామ్ & సీనియర్ అడ్వకేట్ వద్ద శిక్షణ.',
    },
    myth: {
      en: 'Myth: Dramatic surprise courtroom twists daily. Reality: Cases are won weeks earlier through meticulous research and writing.',
      te: 'అపోహ: సినిమాల్లోలా కోర్టు డ్రామా. వాస్తవం: వారాల తరబడి చేసే రీసెర్చ్ & డ్రాఫ్టింగ్ వల్లే గెలుపు వస్తుంది.',
    },
    stress: {
      en: 'Deadline-driven precision and adversarial pressure; rewards sharp analytical writing.',
      te: 'ఖచ్చితత్వం & వాదనా పటిమ అవసరం; విశ్లేషణాత్మకంగా రాసేవారికి బాగుంటుంది.',
    },
    math: {
      en: 'Minimal advanced math; corporate/tax law uses financial literacy, while logic and reading rule.',
      te: 'పెద్ద మ్యాథ్స్ అవసరం లేదు; లాజిక్, చదవడం & రాయడం ప్రధానం.',
    },
    salary: {
      en: 'Wide range—corporate firms pay high starting packages, while independent litigation builds steadily over years.',
      te: 'కార్పొరేట్ లాలో ప్రారంభ జీతం ఎక్కువ; స్వతంత్ర ప్రాక్టీస్‌లో అనుభవంతో పాటు ఆదాయం పెరుగుతుంది.',
    },
  },
  ai_engineer: {
    routine: {
      en: 'Designing RAG retrieval pipelines, running automated LLM eval suites, tuning prompts/latency, and guarding against hallucinations.',
      te: 'RAG పైప్‌లైన్లు నిర్మించడం, AI మోడల్ ఎవాల్యుయేషన్లు నడపడం, వేగం పెంచడం & తప్పుడు సమాధానాలను ఆపడం.',
    },
    hardest: {
      en: 'Debugging non-deterministic model outputs where a tiny prompt tweak fixes one case and silently breaks ten others.',
      te: 'ఒక ప్రాంప్ట్ మార్పు వల్ల ఒక చోట పనిచేసి మరో పది చోట్ల మోడల్ తప్పుగా స్పందించడాన్ని సరిదిద్దడం.',
    },
    entry: {
      en: 'Master Python/TypeScript, APIs, vector search, structured JSON evals, and deploy 2 grounded AI apps with real error metrics.',
      te: 'పైథాన్/టైప్‌స్క్రిప్ట్, APIలు, వెక్టర్ సెర్చ్ & ఎవాల్యుయేషన్లతో 2 రియల్ AI యాప్స్ నిర్మించండి.',
    },
    myth: {
      en: 'Myth: Just typing clever ChatGPT prompts. Reality: Rigorous engineering, eval harnesses, caching, cost limits, and failure fallbacks.',
      te: 'అపోహ: కేవలం ప్రాంప్ట్లు రాయడమే. వాస్తవం: టెస్టింగ్, కాస్ట్ కంట్రోల్, లేటెన్సీ & రియల్ సాఫ్ట్‌వేర్ ఇంజనీరింగ్.',
    },
    stress: {
      en: 'Fast-moving weekly model shifts requiring constant experimentation and reliability discipline.',
      te: 'వేగంగా మారే టెక్నాలజీ వల్ల నిరంతరం కొత్త పరీక్షలు & క్వాలిటీ చెక్స్ చేయాల్సి ఉంటుంది.',
    },
    math: {
      en: 'Embeddings, cosine similarity, and probability metrics matter; solid software engineering matters even more.',
      te: 'కోడింగ్ & సిస్టమ్ డిజైన్ ప్రధానం; వెక్టర్లు & ప్రాబబిలిటీ బేసిక్స్ తెలిస్తే చాలు.',
    },
    salary: {
      en: 'Among the highest global compensation bands for engineers who can ship reliable, measurable AI systems.',
      te: 'నమ్మకమైన AI సిస్టమ్స్ నిర్మించగల ఇంజనీర్లకు మార్కెట్లో అత్యధిక జీతాలు ఉన్నాయి.',
    },
  },
  uiux: {
    routine: {
      en: 'Interviewing users, mapping user flows, building interactive Figma component systems, running usability tests, and checking accessibility.',
      te: 'యూజర్లతో మాట్లాడడం, ఫ్లోలు గీయడం, Figma డిజైన్ సిస్టమ్స్ & యూజబిలిటీ టెస్టులు చేయడం.',
    },
    hardest: {
      en: 'Defending simple, accessible user needs when stakeholders demand cramming 15 distracting popups onto one screen.',
      te: 'అందరికీ సులభంగా అర్థమయ్యే డిజైన్‌ను కాపాడుకోవడానికి స్టేక్‌హోల్డర్లను ఒప్పించడం.',
    },
    entry: {
      en: 'Master Figma auto-layout, interaction states, contrast/accessibility rules, and publish 3 before-and-after UX case studies.',
      te: 'Figma, యాక్సెసిబిలిటీ నియమాలు నేర్చుకుని 3 రియల్ UX సమస్య-పరిష్కార కేస్ స్టడీలు చేయండి.',
    },
    myth: {
      en: 'Myth: Picking trendy gradients all day. Reality: Diagnosing drop-offs, edge states, error messages, and engineering handoff precision.',
      te: 'అపోహ: కేవలం అందమైన రంగులు వేయడం. వాస్తవం: యూజర్ సమస్యలు గుర్తించి స్పష్టమైన అనుభవాన్ని ఇవ్వడం.',
    },
    stress: {
      en: 'Design critiques and tight sprint handoffs; deeply rewarding when confusion drops on live products.',
      te: 'డిజైన్ రివ్యూలు & డెడ్‌లైన్లు ఉంటాయి; యూజర్లు సులభంగా వాడినప్పుడు చాలా తృప్తి ఉంటుంది.',
    },
    math: {
      en: 'No calculus needed—grid ratios, funnel drop-off percentages, and WCAG contrast math (4.5:1) are plenty.',
      te: 'కష్టమైన మ్యాథ్స్ అవసరం లేదు; గ్రిడ్ నిష్పత్తులు & ఫన్నెల్ % తెలిస్తే చాలు.',
    },
    salary: {
      en: 'Strong pay in SaaS, fintech, and consumer apps, growing steeply for Product Designers who own metrics.',
      te: 'సాస్ & ప్రొడక్ట్ కంపెనీల్లో మంచి జీతాలు; బిజినెస్ ఫలితాలిచ్చే డిజైనర్లకు వేగవంతమైన వృద్ధి.',
    },
  },
  finance: {
    routine: {
      en: 'Auditing P&L and cashflow statements, verifying tax/regulatory compliance, stress-testing liquidity, and advising capital decisions.',
      te: 'లాభనష్టాలు, క్యాష్‌ఫ్లో తనిఖీ చేయడం, ట్యాక్స్ & ఆడిట్ నిబంధనలు చూడడం మరియు ఆర్థిక రిస్క్ అంచనా వేయడం.',
    },
    hardest: {
      en: 'Quarter-end close marathons where a single un-reconciled ledger entry delays regulatory sign-off.',
      te: 'క్వార్టర్ చివరి రోజుల్లో ఒక్క రూపాయి తేడా ఉన్నా ఆడిట్ అంతా మళ్ళీ తనిఖీ చేయాల్సి రావడం.',
    },
    entry: {
      en: 'CA/CFA/Commerce or Quantitative degree, Excel financial modeling, accounting standards, and internship audits.',
      te: 'CA / CFA / కామర్స్ డిగ్రీ, ఎక్సెల్ ఫైనాన్షియల్ మోడలింగ్ & ఆడిట్ ఇంటర్న్‌షిప్.',
    },
    myth: {
      en: 'Myth: Nonstop Wolf-of-Wall-Street trading excitement. Reality: Methodical ledger verification, covenant modeling, and risk discipline.',
      te: 'అపోహ: రోజంతా స్టాక్ ట్రేడింగ్ థ్రిల్. వాస్తవం: నిశితమైన అకౌంటింగ్, ఆడిట్ & రిస్క్ నియంత్రణ.',
    },
    stress: {
      en: 'Intense seasonal peaks around tax filings, quarterly audits, and market volatility events.',
      te: 'ట్యాక్స్ ఫైలింగ్ & క్వార్టర్ ముగింపు సమయాల్లో అధిక ఏకాగ్రత & ఒత్తిడి ఉంటుంది.',
    },
    math: {
      en: 'High-accuracy arithmetic, ratios, discounted cash flows (DCF), and spreadsheet logic—precision matters more than pure theory.',
      te: 'నిష్పత్తులు, వడ్డీ & క్యాష్‌ఫ్లో లెక్కల్లో 100% ఖచ్చితత్వం చాలా ముఖ్యం.',
    },
    salary: {
      en: 'Very strong, stable progression across Big-4 audit, corporate FP&A, investment banking, and FinTech.',
      te: 'CA, ఇన్వెస్ట్‌మెంట్ బ్యాంకింగ్ & ఫిన్‌టెక్ రంగాల్లో స్థిరమైన మరియు అత్యధిక వేతనాలు లభిస్తాయి.',
    },
  },
  marketing: {
    routine: {
      en: 'Crafting positioning hooks, running A/B ad tests, inspecting landing-page conversion funnels, and tracking CAC vs ROAS daily.',
      te: 'క్యాంపెయిన్ ఆలోచనలు, A/B యాడ్ టెస్టులు, కస్టమర్ ఫన్నెల్ విశ్లేషణ & ఖర్చు vs ఆదాయం తనిఖీ చేయడం.',
    },
    hardest: {
      en: 'Creative fatigue—when a campaign that printed revenue yesterday suddenly stops converting today under algorithm shifts.',
      te: 'నిన్నటి వరకు బాగా పనిచేసిన యాడ్ అకస్మాత్తుగా పనిచేయడం ఆగిపోతే వెంటనే కొత్త ఐడియా తేవడం.',
    },
    entry: {
      en: 'Run real small-budget campaigns, learn analytics/attribution, write sharp copy, and document conversion lifts.',
      te: 'చిన్న క్యాంపెయిన్లు స్వయంగా నడిపి, అనలిటిక్స్ & కాపీరైటింగ్ నైపుణ్యాలు పెంచుకోండి.',
    },
    myth: {
      en: 'Myth: Just posting viral reels. Reality: Funnel psychology, cohort retention, paid attribution math, and ruthless iteration.',
      te: 'అపోహ: కేవలం రీల్స్ పోస్ట్ చేయడం. వాస్తవం: కస్టమర్ సైకాలజీ, డేటా విశ్లేషణ & ROI పెంచడం.',
    },
    stress: {
      en: 'Live revenue targets and algorithm changes demand quick creative pivots without panicking.',
      te: 'సేల్స్ టార్గెట్లు & అల్గారిథమ్ మార్పుల వల్ల ఎప్పుడూ చురుకుగా స్పందించాలి.',
    },
    math: {
      en: 'Conversion %, CTR, CAC, ROAS, and cohort payback ratios are checked every single morning.',
      te: 'CTR, CAC, ROAS మరియు కన్వర్షన్ % లెక్కలు ప్రతిరోజూ ఉపయోగపడతాయి.',
    },
    salary: {
      en: 'Fast upward mobility for growth marketers who directly drive measurable pipeline and profitable revenue.',
      te: 'కంపెనీ ఆదాయాన్ని పెంచే గ్రోత్ మార్కెటర్లకు చాలా త్వరగా మంచి జీతాలు వస్తాయి.',
    },
  },
};

export function matchMentorResponse(
  avatar: AvatarProfile,
  question: string,
  lang: LanguageMode
): { answer: string; expression: FacialExpression } {
  const qa = DOMAIN_QA[avatar.districtId];
  const q = question.toLowerCase();

  if (
    q.includes('routine') ||
    q.includes('ordinary') ||
    q.includes('day') ||
    q.includes('look like') ||
    q.includes('పనిదినం') ||
    q.includes('రోజువారీ') ||
    q.includes('ఎలా ఉంటుంది') ||
    q.includes('panidinam') ||
    q.includes('roju')
  ) {
    return { answer: qa.routine[lang], expression: 'encouraging' };
  }
  if (
    q.includes('hard') ||
    q.includes('boring') ||
    q.includes('worst') ||
    q.includes('difficult') ||
    q.includes('కష్ట') ||
    q.includes('బోరింగ్') ||
    q.includes('kashtam')
  ) {
    return { answer: qa.hardest[lang], expression: 'serious' };
  }
  if (
    q.includes('enter') ||
    q.includes('start') ||
    q.includes('degree') ||
    q.includes('switch') ||
    q.includes('skill') ||
    q.includes('learn') ||
    q.includes('ప్రవేశ') ||
    q.includes('చదువు') ||
    q.includes('స్కిల్స్') ||
    q.includes('ఎలా చేర') ||
    q.includes('ప్రారంభ')
  ) {
    return { answer: qa.entry[lang], expression: 'encouraging' };
  }
  if (
    q.includes('myth') ||
    q.includes('reality') ||
    q.includes('misconception') ||
    q.includes('అపోహ') ||
    q.includes('వాస్తవం') ||
    q.includes('apoha')
  ) {
    return { answer: qa.myth[lang], expression: 'thoughtful' };
  }
  if (
    q.includes('stress') ||
    q.includes('pressure') ||
    q.includes('burnout') ||
    q.includes('hours') ||
    q.includes('ఒత్తిడి') ||
    q.includes('టెన్షన్') ||
    q.includes('ottidi')
  ) {
    return { answer: qa.stress[lang], expression: 'serious' };
  }
  if (
    q.includes('math') ||
    q.includes('average') ||
    q.includes('weak') ||
    q.includes('coding') ||
    q.includes('మ్యాథ్స్') ||
    q.includes('లెక్కలు') ||
    q.includes('కోడింగ్')
  ) {
    return { answer: qa.math[lang], expression: 'encouraging' };
  }
  if (
    q.includes('salary') ||
    q.includes('pay') ||
    q.includes('money') ||
    q.includes('growth') ||
    q.includes('scope') ||
    q.includes('జీతం') ||
    q.includes('ఆదాయం') ||
    q.includes('డబ్బు') ||
    q.includes('jeetham')
  ) {
    return { answer: qa.salary[lang], expression: 'thoughtful' };
  }

  if (lang === 'te') {
    return {
      answer: `${avatar.name} (${avatar.roleTe}): "${question}" మంచి ప్రశ్న. ఈ రంగం మీకు సరిపోతుందో లేదో తెలుసుకోవడానికి 60 సెకన్ల వర్చువల్ షిఫ్ట్ ట్రై చేయండి. ${qa.routine.te}`,
      expression: 'thoughtful',
    };
  }
  return {
    answer: `Great question! As ${avatar.name} (${avatar.roleEn}), the real test is whether the everyday rhythm energizes you: ${qa.routine.en} Try the 60-Second Virtual Shift right here to feel it firsthand.`,
    expression: 'thoughtful',
  };
}

export interface AvatarDialogueTurn {
  speakerId: AvatarId;
  textEn: string;
  textTe: string;
  expression: FacialExpression;
}

const PAIR_SCRIPTS: Record<string, AvatarDialogueTurn[]> = {
  'aarav|riya': [
    {
      speakerId: 'aarav',
      textEn: 'Riya, API latency spiked 190ms right after your churn scoring job kicked off.',
      textTe: 'రియా, మీ చర్న్ మోడల్ రన్ అవ్వగానే API లేటెన్సీ 190ms పెరిగింది.',
      expression: 'serious',
    },
    {
      speakerId: 'riya',
      textEn: 'Good catch—our SQL feature query scanned unindexed logs, plus we stripped exit_survey leakage. Let us batch-cache it!',
      textTe: 'బాగా గమనించావు—SQL క్వెరీని ఆప్టిమైజ్ చేసి బ్యాచ్ క్యాష్ పెడదాం.',
      expression: 'encouraging',
    },
  ],
  'kabir|aarav': [
    {
      speakerId: 'kabir',
      textEn: 'Aarav, you shipped a fast feature—great—except someone left an unpatched dependency and a leaked staging token.',
      textTe: 'ఆరవ్, ఫీచర్ త్వరగా షిప్ చేశారు కానీ ఒక పాత ప్యాకేజీ & టోకెన్ ఎక్స్‌పోజ్ అయ్యాయి.',
      expression: 'serious',
    },
    {
      speakerId: 'aarav',
      textEn: 'Rotating the token now! That is why Cybersecurity and Software Dev have to work hand in hand.',
      textTe: 'వెంటనే టోకెన్ మారుస్తున్నాను! అందుకే సెక్యూరిటీ & డెవ్ కలిసి పనిచేయాలి.',
      expression: 'thoughtful',
    },
  ],
  'arjun|neha': [
    {
      speakerId: 'neha',
      textEn: 'Arjun, the client wants a 12-meter cantilevered glass lobby—can the steel frame hold that without column clutter?',
      textTe: 'అర్జున్, క్లయింట్ 12 మీటర్ల గ్లాస్ లాబీ అడుగుతున్నారు—స్టీల్ ఫ్రేమ్ తట్టుకుంటుందా?',
      expression: 'thoughtful',
    },
    {
      speakerId: 'arjun',
      textEn: 'Only if we deepen the transfer truss and upgrade concrete foundation piers—let us balance aesthetics with structural safety factor.',
      textTe: 'ట్రస్ బలపరిచి ఫౌండేషన్ మార్చితే సాధ్యమే—అందంతో పాటు సేఫ్టీ ముఖ్యం.',
      expression: 'encouraging',
    },
  ],
  'dev|vikram': [
    {
      speakerId: 'vikram',
      textEn: 'Dev, our enterprise customer wants us to sign an unlimited liability clause today or we lose a $200k deal!',
      textTe: 'దేవ్, $200k డీల్ కోసం క్లయింట్ అపరిమిత లయబిలిటీ క్లాజ్ సైన్ చేయమంటున్నారు!',
      expression: 'serious',
    },
    {
      speakerId: 'dev',
      textEn: 'Never sign uncapped liability to chase short-term revenue—let us cap damages at 12 months of fees and protect the company.',
      textTe: 'స్వల్పకాలిక ఆదాయం కోసం కంపెనీని రిస్క్‌లో పెట్టవద్దు—12 నెలల ఫీజుకు లిమిట్ పెడదాం.',
      expression: 'serious',
    },
  ],
  'meera|priya': [
    {
      speakerId: 'priya',
      textEn: 'Dr. Meera, students assume medicine is just memorizing biology—what actually sustains you on 14-hour shifts?',
      textTe: 'డాక్టర్ మీరా, విద్యార్థులు కేవలం బట్టీ అనుకుంటారు—14 గంటల షిఫ్ట్‌లో మిమ్మల్ని నడిపించేది ఏమిటి?',
      expression: 'thoughtful',
    },
    {
      speakerId: 'meera',
      textEn: 'Calm curiosity and human empathy, Priya. Teaching and medicine both demand clear communication when people feel vulnerable.',
      textTe: 'ప్రశాంతత మరియు మానవత్వం ప్రియా. టీచింగ్ అయినా వైద్యమైనా మనుషులకు ధైర్యం చెప్పడం ముఖ్యం.',
      expression: 'encouraging',
    },
  ],
};

export function getAvatarPairDialogue(
  aId: AvatarId,
  bId: AvatarId,
  topic?: string
): AvatarDialogueTurn[] {
  const key1 = `${aId}|${bId}`;
  const key2 = `${bId}|${aId}`;
  if (!topic && PAIR_SCRIPTS[key1]) return PAIR_SCRIPTS[key1];
  if (!topic && PAIR_SCRIPTS[key2]) return PAIR_SCRIPTS[key2];

  const a = AVATARS[aId];
  const b = AVATARS[bId];
  const qaA = DOMAIN_QA[a.districtId];
  const qaB = DOMAIN_QA[b.districtId];

  if (topic === 'math') {
    return [
      {
        speakerId: aId,
        textEn: `${b.name}, learners ask if heavy math blocks them from ${DISTRICTS[a.districtId].shortName}. Truthfully: ${qaA.math.en}`,
        textTe: `${b.name}, విద్యార్థులు మ్యాథ్స్ గురించి అడుగుతారు. నిజానికి: ${qaA.math.te}`,
        expression: 'thoughtful',
      },
      {
        speakerId: bId,
        textEn: `Exactly, ${a.name}! Meanwhile in ${DISTRICTS[b.districtId].shortName}: ${qaB.math.en}`,
        textTe: `నిజమే ${a.name}! మా ${DISTRICTS[b.districtId].shortName}లో: ${qaB.math.te}`,
        expression: 'encouraging',
      },
    ];
  }

  if (topic === 'stress') {
    return [
      {
        speakerId: aId,
        textEn: `Every field has its own stress signature, ${b.name}. In ${DISTRICTS[a.districtId].shortName}, ${qaA.stress.en}`,
        textTe: `ప్రతీ రంగానికి దాని స్వంత ఒత్తిడి ఉంటుంది ${b.name}. మా వద్ద ${qaA.stress.te}`,
        expression: 'serious',
      },
      {
        speakerId: bId,
        textEn: `And in ${DISTRICTS[b.districtId].shortName}, ${qaB.stress.en} That is why testing both 60s shifts reveals which pressure fits your mind.`,
        textTe: `మా ${DISTRICTS[b.districtId].shortName}లో ${qaB.stress.te} అందుకే రెండు షిఫ్టులు ట్రై చేసి చూడాలి.`,
        expression: 'thoughtful',
      },
    ];
  }

  if (topic === 'entry') {
    return [
      {
        speakerId: aId,
        textEn: `To break into ${DISTRICTS[a.districtId].shortName}: ${qaA.entry.en}`,
        textTe: `${DISTRICTS[a.districtId].shortName}లోకి రావాలంటే: ${qaA.entry.te}`,
        expression: 'encouraging',
      },
      {
        speakerId: bId,
        textEn: `And for ${DISTRICTS[b.districtId].shortName}: ${qaB.entry.en}`,
        textTe: `${DISTRICTS[b.districtId].shortName} కోసం: ${qaB.entry.te}`,
        expression: 'encouraging',
      },
    ];
  }

  return [
    {
      speakerId: aId,
      textEn: `Hey ${b.name}! People idolize ${DISTRICTS[a.districtId].shortName}, yet ${qaA.myth.en}`,
      textTe: `హలో ${b.name}! బయట నుండి అపోహలు ఉంటాయి కానీ ${qaA.myth.te}`,
      expression: 'thoughtful',
    },
    {
      speakerId: bId,
      textEn: `Same in ${DISTRICTS[b.districtId].shortName}, ${a.name}! ${qaB.routine.en}`,
      textTe: `మా ${DISTRICTS[b.districtId].shortName}లోనూ అంతే ${a.name}! ${qaB.routine.te}`,
      expression: 'encouraging',
    },
    {
      speakerId: aId,
      textEn: `Try both 60-second virtual shifts and see which daily problem-solving loop makes time fly!`,
      textTe: `రెండు 60 సెకన్ల షిఫ్టులు ట్రై చేసి, ఏ పని మీకు సహజంగా అనిపిస్తుందో చూడండి!`,
      expression: 'encouraging',
    },
  ];
}

export interface CareerWebsiteSpec {
  id: CareerId;
  companyName: string;
  domainUrl: string;
  heroHeadlineEn: string;
  heroHeadlineTe: string;
  missionEn: string;
  departments: { name: string; focus: string }[];
  dayTimeline: { time: string; task: string }[];
  stackTools: string[];
  compensationBenchmarks: { level: string; range: string; focus: string }[];
  realityMetrics: { label: string; value: string; note: string }[];
}

export const CAREER_WEBSITES: Record<CareerId, CareerWebsiteSpec> = {
  software: {
    id: 'software',
    companyName: 'CloudForge Systems',
    domainUrl: 'https://cloudforge.careerverse.internal',
    heroHeadlineEn: 'Inside a Modern Software Engineering Company & CI/CD Studio',
    heroHeadlineTe: 'ఆధునిక సాఫ్ట్‌వేర్ కంపెనీ & కోడింగ్ వర్క్‌స్పేస్',
    missionEn: 'Shipping reliable, scalable web & backend systems through clean code reviews, automated tests, and zero-downtime deployments.',
    departments: [
      { name: 'Coding Workspace', focus: 'Dual-monitor IDE stations, local microservices, and PR debugging' },
      { name: 'Agile Team Room', focus: 'Architecture whiteboarding, sprint planning, and API contracts' },
      { name: 'CI/CD Deployment Bay', focus: 'Canary rollouts, error budgets, and observability dashboards' },
    ],
    dayTimeline: [
      { time: '09:45', task: '15-min standup & unblock PR dependencies' },
      { time: '10:30', task: 'Deep coding block: build API endpoint + unit tests' },
      { time: '14:00', task: 'Review 2 teammate pull requests & check edge cases' },
      { time: '16:30', task: 'Canary release deployment & latency monitor verification' },
    ],
    stackTools: ['TypeScript', 'React', 'Node.js / Go', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    compensationBenchmarks: [
      { level: 'Junior SDE-1', range: '₹8L – ₹18L / $80k – $115k', focus: 'Clean features & debugging' },
      { level: 'Senior SDE-2', range: '₹22L – ₹45L / $135k – $180k', focus: 'System design & reliability' },
    ],
    realityMetrics: [
      { label: 'Reading / Debugging', value: '55%', note: 'Tracing existing code & logs' },
      { label: 'Writing New Code', value: '25%', note: 'Features & automated tests' },
      { label: 'Burnout Trigger', value: 'On-Call Bugs', note: 'Urgent production outages' },
    ],
  },
  datascience: {
    id: 'datascience',
    companyName: 'NexusMind Data Labs',
    domainUrl: 'https://nexusmind.careerverse.internal',
    heroHeadlineEn: 'Inside an Analytics Office, Python/SQL Lab & Model Evaluation Room',
    heroHeadlineTe: 'డేటా సైన్స్ ఆఫీస్, పైథాన్/SQL & మోడల్ ఎవాల్యుయేషన్ ల్యాబ్',
    missionEn: 'Turning noisy customer telemetry into trustworthy predictive models without leakage or misleading metrics.',
    departments: [
      { name: 'SQL Analytics Office', focus: 'Cohort queries, churn funnels, and executive dashboards' },
      { name: 'Python Data Lab', focus: 'Handling NULLs, outlier filtering, and feature engineering' },
      { name: 'Model Evaluation Room', focus: 'ROC/Recall audits, leakage traps, and stakeholder briefings' },
    ],
    dayTimeline: [
      { time: '09:30', task: 'Audit overnight ETL pipeline & schema drift alerts' },
      { time: '11:00', task: 'SQL exploration + Python cleaning of messy customer records' },
      { time: '14:30', task: 'Train & validate churn classifier; strip leakage columns' },
      { time: '16:45', task: 'Present retention ROI recommendations to leadership' },
    ],
    stackTools: ['Python', 'SQL / DuckDB', 'Pandas', 'Scikit-learn', 'PyTorch', 'Grafana'],
    compensationBenchmarks: [
      { level: 'Data Analyst / Jr DS', range: '₹7L – ₹16L / $75k – $110k', focus: 'SQL, BI & data hygiene' },
      { level: 'Senior Data Scientist', range: '₹20L – ₹42L / $130k – $175k', focus: 'Modeling & causal impact' },
    ],
    realityMetrics: [
      { label: 'Data Cleaning & SQL', value: '70%', note: 'NULLs, joins, edge cases' },
      { label: 'Model Training', value: '15%', note: 'Cross-validation & tuning' },
      { label: 'Burnout Trigger', value: 'Noisy Data', note: 'Unclear business KPIs' },
    ],
  },
  doctor: {
    id: 'doctor',
    companyName: 'Aegis Medical Center',
    domainUrl: 'https://aegis-med.careerverse.internal',
    heroHeadlineEn: 'Inside a Hospital Consultation Wing, ER Triage & Diagnostics Hub',
    heroHeadlineTe: 'ఆసుపత్రి, ఎమర్జెన్సీ విభాగం & డయాగ్నొస్టిక్స్ పోర్టల్',
    missionEn: 'Delivering rapid triage, accurate differential diagnosis, and compassionate care under life-critical time pressure.',
    departments: [
      { name: 'Consultation Room', focus: 'Patient history taking, physical exam, and chronic care plans' },
      { name: 'Emergency Triage Bay', focus: 'SpO2, ECG, airway stabilization, and critical prioritization' },
      { name: 'Diagnostic Facilities', focus: 'CT/MRI imaging pods and rapid troponin/blood panels' },
    ],
    dayTimeline: [
      { time: '07:00', task: 'Ward handover rounds & review critical overnight labs' },
      { time: '09:30', task: 'Outpatient consultations & diagnostic imaging referrals' },
      { time: '13:00', task: 'Emergency bay triage & acute stabilization protocols' },
      { time: '17:30', task: 'Electronic chart sign-offs & family updates' },
    ],
    stackTools: ['12-Lead ECG', 'Pulse Oximetry', 'Point-of-Care Ultrasound', 'EHR Systems'],
    compensationBenchmarks: [
      { level: 'Resident Physician', range: '₹6L – ₹12L / $65k – $85k', focus: 'Supervised hospital shifts' },
      { level: 'Attending Specialist', range: '₹24L – ₹55L / $210k – $360k', focus: 'Independent clinical care' },
    ],
    realityMetrics: [
      { label: 'Charting & Notes', value: '38%', note: 'EHR documentation' },
      { label: 'On-Feet Care', value: '75%', note: 'Rounds & bedside exams' },
      { label: 'Burnout Trigger', value: 'Long Shifts', note: 'Sleep loss & high stakes' },
    ],
  },
  civil: {
    id: 'civil',
    companyName: 'Apex Structura Infrastructure',
    domainUrl: 'https://structura.careerverse.internal',
    heroHeadlineEn: 'Inside a Construction Site, Engineering Office & Structural Inspection Hub',
    heroHeadlineTe: 'సివిల్ ఇంజనీరింగ్ ఆఫీస్ & కన్‌స్ట్రక్షన్ సైట్ పోర్టల్',
    missionEn: 'Designing and inspecting safe bridges, high-rises, and transit foundations built to endure decades of load.',
    departments: [
      { name: 'Active Construction Bay', focus: 'Steel I-beams, formwork checks, and concrete slump testing' },
      { name: 'Engineering Site Office', focus: 'Structural load calculations, BOQs, and AutoCAD revisions' },
      { name: 'Inspection & Survey Desk', focus: 'Laser leveling, rebar spacing audits, and safety sign-offs' },
    ],
    dayTimeline: [
      { time: '08:00', task: 'Site safety walk & rebar/formwork inspection before pour' },
      { time: '11:00', task: 'Review structural load changes in engineering office' },
      { time: '14:30', task: 'Contractor progress meeting & material quality verification' },
      { time: '17:00', task: 'Update daily site log & compliance sign-off' },
    ],
    stackTools: ['AutoCAD', 'STAAD.Pro / ETABS', 'Total Station', 'Concrete Slump & Rebar Gauges'],
    compensationBenchmarks: [
      { level: 'Site Engineer', range: '₹4.5L – ₹10L / $65k – $88k', focus: 'Field supervision & QA' },
      { level: 'Structural Lead / PM', range: '₹16L – ₹35L / $115k – $160k', focus: 'Design & mega-project delivery' },
    ],
    realityMetrics: [
      { label: 'Field Site Walks', value: '55%', note: 'Outdoor weather & safety checks' },
      { label: 'CAD & Load Math', value: '45%', note: 'Compliance & drawings' },
      { label: 'Burnout Trigger', value: 'Site Delays', note: 'Contractor & permit friction' },
    ],
  },
  mechanical: {
    id: 'mechanical',
    companyName: 'Kinetix Precision Manufacturing',
    domainUrl: 'https://kinetix-mech.careerverse.internal',
    heroHeadlineEn: 'Inside a Manufacturing Plant, CAD Workstation & Testing Laboratory',
    heroHeadlineTe: 'మెకానికల్ మాన్యుఫ్యాక్చరింగ్ ప్లాంట్, CAD & టెస్టింగ్ ల్యాబ్',
    missionEn: 'Engineering precision physical machinery, robotic actuators, and thermally resilient mechanical assemblies.',
    departments: [
      { name: 'Manufacturing Floor', focus: 'CNC machining, robotic assembly cells, and fixture tooling' },
      { name: 'CAD & Simulation Desk', focus: '3D parametric assemblies, FEA stress maps, and GD&T' },
      { name: 'Testing Laboratory', focus: 'Torque rigs, thermal endurance chambers, and fatigue testing' },
    ],
    dayTimeline: [
      { time: '08:30', task: 'Inspect overnight thermal & fatigue test cell telemetry' },
      { time: '10:30', task: 'Modify 3D CAD housing tolerances for easier CNC machining' },
      { time: '14:00', task: 'Shop-floor fixture trial & torque sensor calibration' },
      { time: '16:30', task: 'Failure-mode report & BOM cost reduction review' },
    ],
    stackTools: ['SolidWorks / Fusion', 'ANSYS FEA', 'CNC G-Code', 'Thermocouples & Load Cells'],
    compensationBenchmarks: [
      { level: 'Design / Test Engineer', range: '₹6L – ₹13L / $72k – $98k', focus: 'CAD, prototyping & lab tests' },
      { level: 'Lead Mechanical Architect', range: '₹18L – ₹36L / $120k – $165k', focus: 'Systems & DFM ownership' },
    ],
    realityMetrics: [
      { label: 'Lab & Plant Floor', value: '55%', note: 'Physical builds & testing' },
      { label: 'CAD & FEA Analysis', value: '45%', note: 'Tolerances & thermal math' },
      { label: 'Burnout Trigger', value: 'Tooling Re-spins', note: 'Slow physical lead times' },
    ],
  },
  cybersecurity: {
    id: 'cybersecurity',
    companyName: 'Sentinel SOC Defense',
    domainUrl: 'https://sentinel-soc.careerverse.internal',
    heroHeadlineEn: 'Inside a 24/7 Security Operations Center & Incident Response Hub',
    heroHeadlineTe: 'సైబర్ సెక్యూరిటీ ఆపరేషన్స్ సెంటర్ (SOC) పోర్టల్',
    missionEn: 'Detecting anomalies across cloud & network telemetry, containing intrusions rapidly, and hardening enterprise infrastructure.',
    departments: [
      { name: 'SOC Monitoring Wall', focus: 'Real-time SIEM alert feeds, Geo-IP anomalies, and endpoint health' },
      { name: 'Incident Response Pod', focus: 'Host isolation, token revocation, and root-cause forensics' },
      { name: 'Vulnerability & Red Team', focus: 'CVE patching priority, firewall rules, and IAM audits' },
    ],
    dayTimeline: [
      { time: '09:00', task: 'Triage overnight high-severity SIEM & EDR endpoint alerts' },
      { time: '11:30', task: 'Inspect suspicious packet captures & verify false positives' },
      { time: '14:00', task: 'Coordinate with cloud devs to patch critical CVE & rotate keys' },
      { time: '16:30', task: 'Run tabletop phishing/ransomware containment drill' },
    ],
    stackTools: ['SIEM (Splunk/Sentinel)', 'Wireshark', 'Linux / Bash', 'Cloud IAM', 'EDR Sensors'],
    compensationBenchmarks: [
      { level: 'SOC Analyst Tier 1–2', range: '₹7L – ₹16L / $78k – $112k', focus: 'Alert triage & forensics' },
      { level: 'Incident Response Lead', range: '₹22L – ₹46L / $135k – $185k', focus: 'Containment & architecture' },
    ],
    realityMetrics: [
      { label: 'Log & Alert Triage', value: '65%', note: 'Filtering false positives' },
      { label: 'Hardening & Drills', value: '35%', note: 'IAM, patching & playbooks' },
      { label: 'Burnout Trigger', value: 'Alert Fatigue', note: '24/7 shift vigilance' },
    ],
  },
  teacher: {
    id: 'teacher',
    companyName: 'Horizon Academy',
    domainUrl: 'https://horizon-edu.careerverse.internal',
    heroHeadlineEn: 'Inside a Modern Classroom, Staff Room & Curriculum Studio',
    heroHeadlineTe: 'క్లాస్‌రూమ్, స్టాఫ్ రూమ్ & టీచింగ్ మెటీరియల్స్ పోర్టల్',
    missionEn: 'Sparking curiosity, diagnosing conceptual roadblocks early, and adapting instruction so every student progresses.',
    departments: [
      { name: 'Interactive Classroom', focus: 'Live concept demos, group questioning, and student feedback' },
      { name: 'Faculty Staff Room', focus: 'Lesson planning, rubric grading, and peer collaboration' },
      { name: 'Curriculum Resource Lab', focus: 'Visual models, differentiated worksheets, and assessments' },
    ],
    dayTimeline: [
      { time: '08:15', task: 'Prep interactive board visuals & warm-up diagnostic quiz' },
      { time: '09:00', task: 'Teach 3 live classes—spot confused learners & pivot examples' },
      { time: '13:30', task: 'Staff room grading, parent notes, and individualized feedback' },
      { time: '16:00', task: 'Design tomorrow’s hands-on lab worksheet' },
    ],
    stackTools: ['Interactive Smartboards', 'Formative Quizzes', 'Rubric Matrices', 'Visual Demos'],
    compensationBenchmarks: [
      { level: 'School Educator', range: '₹4L – ₹9L / $52k – $75k', focus: 'Classroom instruction' },
      { level: 'Lead Curriculum / EdTech', range: '₹12L – ₹26L / $85k – $125k', focus: 'Pedagogy & program design' },
    ],
    realityMetrics: [
      { label: 'Live Instruction', value: '50%', note: 'High energy & classroom pacing' },
      { label: 'Prep & Grading', value: '50%', note: 'After-hours lesson design' },
      { label: 'Burnout Trigger', value: 'Admin Load', note: 'Large class sizes' },
    ],
  },
  architect: {
    id: 'architect',
    companyName: 'Atelier Form & Space',
    domainUrl: 'https://atelier-arch.careerverse.internal',
    heroHeadlineEn: 'Inside an Architecture Studio, 3D Design Lab & Review Room',
    heroHeadlineTe: 'ఆర్కిటెక్చర్ స్టూడియో, 3D డిజైన్ & రివ్యూ పోర్టల్',
    missionEn: 'Translating human needs, daylight, climate, and building codes into buildable, enduring spatial environments.',
    departments: [
      { name: '3D BIM Workstation', focus: 'Revit/Rhino spatial models, daylight studies, and sections' },
      { name: 'Scale Model Gallery', focus: 'Physical massing models, facade materials, and site context' },
      { name: 'Construction Review Room', focus: 'Client critiques, fire egress codes, and MEP clash resolution' },
    ],
    dayTimeline: [
      { time: '09:30', task: 'Studio pin-up critique on building massing & sun orientation' },
      { time: '11:30', task: '3D BIM modeling & municipal zoning setback verification' },
      { time: '14:30', task: 'Client presentation—negotiate facade cost vs material quality' },
      { time: '17:00', task: 'Review structural & MEP consultant shop drawings' },
    ],
    stackTools: ['Revit BIM', 'Rhino / Grasshopper', 'AutoCAD', 'Daylight & Energy Simulators'],
    compensationBenchmarks: [
      { level: 'Junior Architect', range: '₹4.5L – ₹9L / $60k – $82k', focus: 'Drafting, BIM & detailing' },
      { level: 'Principal Architect', range: '₹18L – ₹45L / $120k – $190k', focus: 'Design leadership & studio' },
    ],
    realityMetrics: [
      { label: 'Detailing & Codes', value: '65%', note: 'Schedules, egress, revisions' },
      { label: 'Concept Design', value: '35%', note: 'Massing, light & materials' },
      { label: 'Burnout Trigger', value: 'Studio Deadlines', note: 'Late-night competition crunches' },
    ],
  },
  entrepreneur: {
    id: 'entrepreneur',
    companyName: 'LaunchPad Ventures',
    domainUrl: 'https://launchpad.careerverse.internal',
    heroHeadlineEn: 'Inside a Startup Office, Investor Meeting Hub & Ops Floor',
    heroHeadlineTe: 'స్టార్టప్ ఆఫీస్, ఇన్వెస్టర్ మీటింగ్ & బిజినెస్ ఆపరేషన్స్',
    missionEn: 'Building products customers genuinely pay for while surviving market shocks and extending cash runway.',
    departments: [
      { name: 'Product Sprint Floor', focus: 'Rapid MVP shipping, user interviews, and funnel fixes' },
      { name: 'Investor Pitch Room', focus: 'Board updates, unit economics defense, and fundraising' },
      { name: 'Business Ops Desk', focus: 'Pricing tests, supplier contracts, and cash-flow forecasting' },
    ],
    dayTimeline: [
      { time: '08:45', task: 'Check daily revenue, churn alerts, and cash runway gauge' },
      { time: '10:30', task: '5 customer discovery calls to learn why trials did not convert' },
      { time: '13:30', task: 'Product prioritization trade-offs with engineering & design' },
      { time: '16:00', task: 'Investor pipeline meeting & supplier margin negotiation' },
    ],
    stackTools: ['Financial Models', 'CRM & Funnels', 'Analytics Dashboards', 'Pitch Decks'],
    compensationBenchmarks: [
      { level: 'Early-Stage Founder', range: 'Modest Base + Equity', focus: 'Survival & product-market fit' },
      { level: 'Scaled Founder / VP Ops', range: '₹25L+ / $150k+ + Equity', focus: 'P&L scale & leadership' },
    ],
    realityMetrics: [
      { label: 'Sales & Customers', value: '50%', note: 'Discovery, pitching & closing' },
      { label: 'Ops & Firefighting', value: '50%', note: 'Runway, hiring & crises' },
      { label: 'Burnout Trigger', value: 'Uncertainty', note: 'Cash pressure & rejection' },
    ],
  },
  lawyer: {
    id: 'lawyer',
    companyName: 'Veritas Chambers & Court',
    domainUrl: 'https://veritas-law.careerverse.internal',
    heroHeadlineEn: 'Inside a Law Office, Courtroom & Case Research Environment',
    heroHeadlineTe: 'లా ఆఫీస్, కోర్టు హాల్ & కేస్ రీసెర్చ్ పోర్టల్',
    missionEn: 'Protecting clients through rigorous statutory research, sharp contract drafting, and disciplined courtroom advocacy.',
    departments: [
      { name: 'Client Consultation Suite', focus: 'Fact discovery, risk counseling, and settlement strategy' },
      { name: 'Legal Research Library', focus: 'Case law precedent search, statutory interpretation, and briefs' },
      { name: 'Trial Courtroom', focus: 'Judge bench, witness cross-exam, and evidentiary objections' },
    ],
    dayTimeline: [
      { time: '09:00', task: 'Review morning court docket & finalize oral hearing outline' },
      { time: '10:30', task: 'Court appearance: argue motion & object to improper evidence' },
      { time: '14:00', task: 'Redline 40-page enterprise contract indemnity & liability clauses' },
      { time: '17:00', task: 'Legal precedent research & client risk memo write-up' },
    ],
    stackTools: ['Case Law Databases', 'Contract Redline Tools', 'Evidence Chronologies', 'Brief Templates'],
    compensationBenchmarks: [
      { level: 'Junior Associate', range: '₹6L – ₹16L / $75k – $160k', focus: 'Research & contract drafting' },
      { level: 'Partner / Senior Counsel', range: '₹30L – ₹90L+ / $220k+', focus: 'Trial strategy & clients' },
    ],
    realityMetrics: [
      { label: 'Reading & Drafting', value: '75%', note: 'Contracts, briefs & citations' },
      { label: 'Court / Client Oral', value: '25%', note: 'Hearings & negotiations' },
      { label: 'Burnout Trigger', value: 'Filing Deadlines', note: 'High billable-hour sprints' },
    ],
  },
  ai_engineer: {
    id: 'ai_engineer',
    companyName: 'SynapseAI Labs',
    domainUrl: 'https://synapse-ai.careerverse.internal',
    heroHeadlineEn: 'Inside a Production LLM Systems, RAG & Eval Engineering Lab',
    heroHeadlineTe: 'ప్రొడక్షన్ LLM, RAG & AI ఎవాల్యుయేషన్ ఇంజనీరింగ్ స్టూడియో',
    missionEn: 'Shipping fast, citation-grounded AI assistants with deterministic eval suites and strict safety guardrails.',
    departments: [
      { name: 'RAG & Vector Pipelines', focus: 'Chunking, hybrid semantic retrieval, and source grounding' },
      { name: 'Eval & Red-Team Harness', focus: 'Automated accuracy scoring, hallucination traps & guardrails' },
      { name: 'Inference Optimization', focus: 'Streaming latency, token budgets & caching layers' },
    ],
    dayTimeline: [
      { time: '09:30', task: 'Inspect nightly LLM eval regression dashboard & failed edge prompts' },
      { time: '11:30', task: 'Tune hybrid vector + BM25 retrieval ranking to stop hallucinations' },
      { time: '14:30', task: 'Cut p95 streaming response latency & compress prompt token overhead' },
      { time: '17:00', task: 'Run adversarial safety checks before rolling out model update' },
    ],
    stackTools: ['Gemini / @google/genai', 'Python & TypeScript', 'Vector DBs', 'Eval Harnesses', 'Redis Cache'],
    compensationBenchmarks: [
      { level: 'AI Systems Engineer', range: '₹12L – ₹26L / $115k – $165k', focus: 'RAG apps, tool use & evals' },
      { level: 'Staff AI Architect', range: '₹40L – ₹95L / $210k – $360k', focus: 'Multi-agent scale & cost/latency' },
    ],
    realityMetrics: [
      { label: 'Evals & Debugging', value: '60%', note: 'Prompt drift & edge failures' },
      { label: 'Pipeline & Caching', value: '40%', note: 'APIs, retrieval & latency' },
      { label: 'Burnout Trigger', value: 'Model Drift', note: 'Non-deterministic failures' },
    ],
  },
  uiux: {
    id: 'uiux',
    companyName: 'PixelCraft Atelier',
    domainUrl: 'https://pixelcraft.careerverse.internal',
    heroHeadlineEn: 'Inside a Product Design Studio, User Research Lab & Design System',
    heroHeadlineTe: 'ప్రొడక్ట్ డిజైన్ స్టూడియో & యూజర్ రీసెర్చ్ ల్యాబ్',
    missionEn: 'Turning confusing multi-step software flows into crisp, inclusive, effortless user experiences.',
    departments: [
      { name: 'User Discovery & Usability Lab', focus: 'Session replays, task-completion timings & friction audits' },
      { name: 'Design Systems Pod', focus: 'Accessible contrast tokens, responsive spacing & Figma states' },
      { name: 'Product Handoff Studio', focus: 'Edge states, empty states & crisp frontend alignment' },
    ],
    dayTimeline: [
      { time: '09:30', task: 'Watch 5 user session recordings to see why checkout dropped 34%' },
      { time: '11:30', task: 'Wireframe simplified 2-step flow & test WCAG 4.5:1 contrast' },
      { time: '14:30', task: 'Design critique with PMs & engineers—cut distracting visual clutter' },
      { time: '16:30', task: 'Document error/loading states for engineering sprint handoff' },
    ],
    stackTools: ['Figma Variables', 'Usability Testing', 'WCAG Contrast', 'User Journey Maps', 'Design Tokens'],
    compensationBenchmarks: [
      { level: 'Product Designer', range: '₹7L – ₹16L / $85k – $125k', focus: 'Flows, components & research' },
      { level: 'Principal UX Lead', range: '₹26L – ₹58L / $165k – $250k', focus: 'Design systems & metrics' },
    ],
    realityMetrics: [
      { label: 'Flows & Research', value: '65%', note: 'Testing, states & edge cases' },
      { label: 'Visual Polish', value: '35%', note: 'Typography, color & hierarchy' },
      { label: 'Burnout Trigger', value: 'Scope Creep', note: 'Endless stakeholder revisions' },
    ],
  },
  finance: {
    id: 'finance',
    companyName: 'Meridian Capital & Audit',
    domainUrl: 'https://meridian-fin.careerverse.internal',
    heroHeadlineEn: 'Inside a Corporate Audit, Financial Risk & FinTech Advisory Desk',
    heroHeadlineTe: 'కార్పొరేట్ ఆడిట్, ఫైనాన్షియల్ రిస్క్ & ఫిన్‌టెక్ డెస్క్',
    missionEn: 'Safeguarding organizational liquidity, verifying truth in financial statements, and modeling sustainable capital bets.',
    departments: [
      { name: 'Audit & Compliance Desk', focus: 'Ledger reconciliation, tax controls & regulatory filings' },
      { name: 'FP&A & Liquidity Hub', focus: '13-week cash forecasting, working capital & margin variance' },
      { name: 'Risk & Portfolio Lab', focus: 'Credit default stress tests, interest hedges & ROI memos' },
    ],
    dayTimeline: [
      { time: '09:00', task: 'Reconcile overnight treasury cash balances & receivable aging flags' },
      { time: '11:30', task: 'Audit subsidiary expense entries for disguised operating burn' },
      { time: '14:30', task: 'Model sensitivity scenarios under +2% interest rate shock' },
      { time: '17:00', task: 'Present liquidity & compliance sign-off brief to CFO' },
    ],
    stackTools: ['Excel DCF / Macros', 'ERP Ledgers', 'SQL Queries', 'Tax & IndAS / IFRS', 'Risk Models'],
    compensationBenchmarks: [
      { level: 'CA / Financial Analyst', range: '₹8L – ₹16L / $78k – $115k', focus: 'Audit, FP&A & controls' },
      { level: 'VP Finance / Partner', range: '₹28L – ₹75L+ / $180k – $340k', focus: 'Capital strategy & risk' },
    ],
    realityMetrics: [
      { label: 'Audit & Modeling', value: '75%', note: 'Ledgers, reconciliations & checks' },
      { label: 'Executive Advisory', value: '25%', note: 'Board briefs & deal terms' },
      { label: 'Burnout Trigger', value: 'Quarter Close', note: 'Zero-error audit marathons' },
    ],
  },
  marketing: {
    id: 'marketing',
    companyName: 'PulseWave Brand Studio',
    domainUrl: 'https://pulsewave-mkt.careerverse.internal',
    heroHeadlineEn: 'Inside a Performance Growth, Creative Strategy & Attribution Studio',
    heroHeadlineTe: 'డిజిటల్ గ్రోత్, క్రియేటివ్ స్ట్రాటజీ & ఫన్నెల్ స్టూడియో',
    missionEn: 'Connecting genuine customer stories with measurable acquisition funnels that scale profitably.',
    departments: [
      { name: 'Creative Hook Lab', focus: 'Positioning tests, landing-page copy & short visual storyboards' },
      { name: 'Paid Attribution Hub', focus: 'CAC, ROAS cohorts, budget reallocation & channel mix' },
      { name: 'Retention & Lifecycle Pod', focus: 'Email/WhatsApp onboarding sequences & churn win-back' },
    ],
    dayTimeline: [
      { time: '09:30', task: 'Audit overnight CAC & ROAS across ad sets—pause underperformers' },
      { time: '11:30', task: 'Review landing-page scroll heatmaps to fix 68% bounce rate' },
      { time: '14:30', task: 'Script 3 fresh creative hooks targeting buyer objections' },
      { time: '16:30', task: 'Sync with product & sales on qualified lead conversion quality' },
    ],
    stackTools: ['GA4 & Funnels', 'Meta / Google Ads', 'A/B Copy Testing', 'CRM Attribution', 'Cohort Sheets'],
    compensationBenchmarks: [
      { level: 'Growth Marketer', range: '₹6L – ₹14L / $68k – $105k', focus: 'Campaigns, copy & analytics' },
      { level: 'VP Growth / CMO', range: '₹24L – ₹60L / $160k – $280k', focus: 'Revenue engine & brand scale' },
    ],
    realityMetrics: [
      { label: 'Analytics & Testing', value: '55%', note: 'Funnels, CAC & A/B experiments' },
      { label: 'Creative & Messaging', value: '45%', note: 'Positioning, hooks & copy' },
      { label: 'Burnout Trigger', value: 'Target Pressure', note: 'Weekly pipeline quotas' },
    ],
  },
};

export function stageLabel(stage: UserStage, lang: LanguageMode): string {
  if (lang === 'te') {
    if (stage === 'school') return 'స్కూల్ (10th–12th)';
    if (stage === 'college') return 'కాలేజీ / డిగ్రీ';
    return 'ఉద్యోగి / కెరీర్ మార్పు';
  }
  if (stage === 'school') return 'School (10th–12th)';
  if (stage === 'college') return 'College / Degree';
  return 'Job Seeker / Career Switcher';
}

export function getQuickQuestions(lang: LanguageMode): string[] {
  if (lang === 'te') {
    return [
      'సాధారణ పనిదినం నిజంగా ఎలా ఉంటుంది?',
      'అత్యంత కష్టమైన లేదా ఒత్తిడితో కూడిన భాగం ఏది?',
      'ఈ రంగంలోకి ఎలా ప్రవేశించాలి (చదువు & స్కిల్స్)?',
      'ఈ కెరీర్ గురించి ఉన్న పెద్ద అపోహ vs వాస్తవం?',
    ];
  }
  return [
    'What does an ordinary workday really look like?',
    'What is the hardest, most boring, or stressful part?',
    'How do I enter this field (education, skills, or career switch path)?',
    'Biggest Myth vs. Reality about this career',
  ];
}
