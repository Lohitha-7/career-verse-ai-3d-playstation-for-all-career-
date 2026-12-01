import type { AvatarId, CareerId, SavedCareerVerseState } from '../types/career';
import { AVATARS } from './careerKnowledge';

export type RoomTaskKind = 'talk_mentor' | 'sit_desk' | 'hands_on' | 'shift';

export interface RoomTaskStep {
  id: RoomTaskKind;
  titleEn: string;
  titleTe: string;
  hintEn: string;
  hintTe: string;
  done: boolean;
}

export interface HandsOnChallengeOption {
  id: string;
  labelEn: string;
  labelTe: string;
  detailEn: string;
  detailTe: string;
  correct: boolean;
  feedbackEn: string;
  feedbackTe: string;
}

export interface RoomHandsOnChallenge {
  careerId: CareerId;
  stationNameEn: string;
  stationNameTe: string;
  titleEn: string;
  titleTe: string;
  briefEn: string;
  briefTe: string;
  artifactLabelEn: string;
  artifactLabelTe: string;
  artifactLines: string[];
  questionEn: string;
  questionTe: string;
  options: HandsOnChallengeOption[];
  successSummaryEn: string;
  successSummaryTe: string;
}

export const ROOM_HANDS_ON_CHALLENGES: Record<CareerId, RoomHandsOnChallenge> = {
  software: {
    careerId: 'software',
    stationNameEn: 'Backend API Workstation',
    stationNameTe: 'బ్యాకెండ్ API వర్క్‌స్టేషన్',
    titleEn: 'Fix Checkout P95 Latency Spike',
    titleTe: 'చెక్అవుట్ P95 లేటెన్సీ సమస్యను సరిచేయండి',
    briefEn: 'You are sitting at CloudForge Backend Desk. Checkout requests jumped from 42ms to 1,840ms right after release v2.4.',
    briefTe: 'మీరు క్లౌడ్‌ఫోర్జ్ బ్యాకెండ్ డెస్క్‌లో ఉన్నారు. v2.4 రిలీజ్ తర్వాత చెక్అవుట్ సమయం 42ms నుండి 1,840ms కి పెరిగింది.',
    artifactLabelEn: 'Live Request Trace',
    artifactLabelTe: 'లైవ్ రిక్వెస్ట్ ట్రేస్',
    artifactLines: [
      'POST /api/checkout  -> 1,840ms',
      '  ├─ verifyToken()  -> 4ms',
      '  ├─ SELECT * FROM items WHERE order_id=?  [REPEATED 48 TIMES!]',
      '  └─ chargeStripe() -> 92ms',
    ],
    questionEn: 'What is the root cause and clean fix inside this service?',
    questionTe: 'ఈ సర్వీస్‌లో అసలు కారణం & సరైన పరిష్కారం ఏమిటి?',
    options: [
      {
        id: 'n_plus_one',
        labelEn: 'Batch the 48 item queries into 1 JOIN + cache catalog',
        labelTe: '48 క్వెరీలను 1 JOIN లో కలిపి క్యాష్ (Cache) వాడాలి',
        detailEn: 'Eliminates the N+1 DB loop immediately',
        detailTe: 'N+1 డేటాబేస్ లూప్ తగ్గి వెంటనే వేగం పెరుగుతుంది',
        correct: true,
        feedbackEn: 'Spot on! P95 drops back to 46ms with a single batched SQL query.',
        feedbackTe: 'సరైన నిర్ణయం! ఒకే SQL క్వెరీతో P95 లేటెన్సీ 46ms కు తగ్గింది.',
      },
      {
        id: 'restart_pod',
        labelEn: 'Restart the server pods every 10 minutes',
        labelTe: 'ప్రతి 10 నిమిషాలకు సర్వర్ పాడ్స్ రీస్టార్ట్ చేయాలి',
        detailEn: 'Temporary mask without fixing the code',
        detailTe: 'కోడ్ సమస్య అలానే ఉంటుంది, తాత్కాలిక ఉపశమనం మాత్రమే',
        correct: false,
        feedbackEn: 'Not quite—restarting drops active users without fixing the 48-query N+1 loop.',
        feedbackTe: 'తప్పు—రీస్టార్ట్ చేసినా ప్రతి ఆర్డర్‌లో 48 క్వెరీల సమస్య అలానే ఉంటుంది.',
      },
      {
        id: 'disable_auth',
        labelEn: 'Remove verifyToken() checks to save 4ms',
        labelTe: '4ms తగ్గించడానికి verifyToken() సెక్యూరిటీ తీసేయాలి',
        detailEn: 'Only saves 4ms and breaks security',
        detailTe: 'కేవలం 4ms మాత్రమే తగ్గుతుంది, సెక్యూరిటీ దెబ్బతింటుంది',
        correct: false,
        feedbackEn: 'Unsafe and ineffective—verifyToken() only takes 4ms out of 1,840ms.',
        feedbackTe: 'ప్రమాదకరం—verifyToken() కేవలం 4ms మాత్రమే తీసుకుంటోంది.',
      },
    ],
    successSummaryEn: 'Checkout latency stabilized at 46ms P95 without losing security.',
    successSummaryTe: 'సెక్యూరిటీ తగ్గకుండా చెక్అవుట్ లేటెన్సీ 46ms కు స్థిరపడింది.',
  },
  datascience: {
    careerId: 'datascience',
    stationNameEn: 'Python & ML Lab Desk',
    stationNameTe: 'పైథాన్ & ML ల్యాబ్ డెస్క్',
    titleEn: 'Catch Data Leakage Before Production',
    titleTe: 'ప్రొడక్షన్ ముందు డేటా లీకేజ్‌ను గుర్తించండి',
    briefEn: 'A junior analyst built a Churn Model showing 99.4% accuracy on historical data, yet fails badly on live new users.',
    briefTe: 'హిస్టారికల్ డేటాలో 99.4% ఖచ్చితత్వం చూపిన చర్న్ మోడల్, లైవ్ కస్టమర్లపై విఫలమవుతోంది.',
    artifactLabelEn: 'Training Feature Columns',
    artifactLabelTe: 'ట్రైనింగ్ ఫీచర్ కాలమ్స్',
    artifactLines: [
      'features = [',
      '  "monthly_logins",       // collected before churn',
      '  "support_tickets_30d",  // collected before churn',
      '  "account_closed_reason" // filled AFTER user cancels!',
      ']',
    ],
    questionEn: 'Which action fixes the model evaluation honestly?',
    questionTe: 'మోడల్‌ను నిజాయితీగా సరిచేయడానికి ఏ మార్పు చేయాలి?',
    options: [
      {
        id: 'drop_leakage',
        labelEn: 'Drop "account_closed_reason" & retrain with time-split validation',
        labelTe: '"account_closed_reason" తీసేసి టైమ్-స్ప్లిట్ వాలిడేషన్ చేయాలి',
        detailEn: 'Removes future target leakage',
        detailTe: 'భవిష్యత్ సమాచారం లీక్ కాకుండా ఆపుతుంది',
        correct: true,
        feedbackEn: 'Exact catch! Accuracy resets to a realistic 84%, and live recall jumps.',
        feedbackTe: 'ఖచ్చితంగా పట్టుకున్నారు! మోడల్ నిజమైన 84% ఫలితంతో లైవ్‌లో బాగా పనిచేస్తుంది.',
      },
      {
        id: 'add_trees',
        labelEn: 'Increase Random Forest trees from 100 to 1000',
        labelTe: 'Random Forest చెట్లను 100 నుండి 1000 కు పెంచాలి',
        detailEn: 'Overfits the leaked column even harder',
        detailTe: 'లీకేజ్ డేటాపై ఇంకా ఎక్కువగా ఆధారపడుతుంది',
        correct: false,
        feedbackEn: 'More trees will still cheat using "account_closed_reason".',
        feedbackTe: 'చెట్లు పెంచినా లీక్ అయిన కాలమ్‌పైనే మోడల్ ఆధారపడుతుంది.',
      },
    ],
    successSummaryEn: 'Leakage feature removed and honest time-split AUC verified at 0.88.',
    successSummaryTe: 'లీకేజ్ ఫీచర్ తొలగించి 0.88 నిజమైన AUC స్కోరు సాధించారు.',
  },
  doctor: {
    careerId: 'doctor',
    stationNameEn: 'Consultation & EHR Desk',
    stationNameTe: 'కన్సల్టేషన్ & EHR డెస్క్',
    titleEn: 'Emergency Bay First-Line Order',
    titleTe: 'ఎమర్జెన్సీ ట్రయాజ్ మొదటి నిర్ణయం',
    briefEn: 'A 54-year-old arrives at Aegis ER with chest tightness, sweating, SpO2 88%, and BP 92/60.',
    briefTe: '54 ఏళ్ల వ్యక్తికి ఛాతీ నొప్పి, చెమటలు, SpO2 88% మరియు BP 92/60 తో ER కు వచ్చారు.',
    artifactLabelEn: 'ER Vitals Monitor',
    artifactLabelTe: 'ER వైటల్స్ మానిటర్',
    artifactLines: [
      'HR: 118 bpm  |  SpO2: 88% (Low)  |  BP: 92/60 mmHg',
      'Symptoms: Substernal pressure x 25 min, diaphoresis',
    ],
    questionEn: 'What is the immediate first medical action sequence?',
    questionTe: 'మొదటగా వెంటనే తీసుకోవాల్సిన వైద్య చర్య ఏమిటి?',
    options: [
      {
        id: 'o2_ecg',
        labelEn: 'Give Oxygen + Stat 12-Lead ECG & Troponin within 10 mins',
        labelTe: 'ఆక్సిజన్ అందించి 10 నిమిషాల్లో 12-Lead ECG & ట్రోపోనిన్ తీయాలి',
        detailEn: 'Airway/O2 first, rule out STEMI immediately',
        detailTe: 'ఆక్సిజన్ & హార్ట్ ఎటాక్ (STEMI) నిర్ధారణ తక్షణమే అవసరం',
        correct: true,
        feedbackEn: 'Correct clinical judgment! SpO2 rises to 96% and ECG confirms anterior ischemia.',
        feedbackTe: 'సరైన వైద్య నిర్ణయం! SpO2 96% కి పెరిగి, ECG ద్వారా సమస్య గుర్తించబడింది.',
      },
      {
        id: 'xray_wait',
        labelEn: 'Send to regular OPD queue for routine cholesterol test',
        labelTe: 'సాధారణ కొలెస్ట్రాల్ టెస్ట్ కోసం OPD క్యూలో కూర్చోబెట్టాలి',
        detailEn: 'Dangerous delay during acute chest pain',
        detailTe: 'ఎమర్జెన్సీ సమయంలో ప్రాణాంతక ఆలస్యం అవుతుంది',
        correct: false,
        feedbackEn: 'Never delay acute chest pain + SpO2 88% in an OPD queue.',
        feedbackTe: 'SpO2 88% మరియు ఛాతీ నొప్పి ఉన్నప్పుడు ఎప్పుడూ ఆలస్యం చేయకూడదు.',
      },
    ],
    successSummaryEn: 'Patient stabilized rapidly with O2 & stat ECG protocol.',
    successSummaryTe: 'ఆక్సిజన్ & తక్షణ ECG ప్రోటోకాల్‌తో పేషెంట్ స్థిరపడ్డారు.',
  },
  civil: {
    careerId: 'civil',
    stationNameEn: 'Structural CAD & BOQ Desk',
    stationNameTe: 'స్ట్రక్చరల్ CAD & BOQ డెస్క్',
    titleEn: 'Pre-Pour Concrete & Rebar Inspection',
    titleTe: 'కాంక్రీట్ పోయడానికి ముందు రీబార్ తనిఖీ',
    briefEn: 'Site crew is ready to pour roof slab M30 concrete in 20 minutes. Review the field inspection log.',
    briefTe: '20 నిమిషాల్లో స్లాబ్ M30 కాంక్రీట్ పోయడానికి సిద్ధంగా ఉన్నారు. ఫీల్డ్ లాగ్ తనిఖీ చేయండి.',
    artifactLabelEn: 'Site QC Checklist',
    artifactLabelTe: 'సైట్ QC చెక్‌లిస్ట్',
    artifactLines: [
      'Beam Span: 6.0m  |  Specified Grade: M30 (SF 1.5x)',
      'Alert: Main stirrup spacing measured at 260mm (Spec: 150mm)',
      'Truck Slump Test: 95mm (Pass)',
    ],
    questionEn: 'What decision do you sign off at the site office?',
    questionTe: 'సైట్ ఇంజనీర్‌గా మీరు ఏ నిర్ణయం తీసుకుంటారు?',
    options: [
      {
        id: 'hold_rebar',
        labelEn: 'Hold the pour & fix stirrup spacing to 150mm c/c first',
        labelTe: 'కాంక్రీట్ ఆపి, రీబార్ స్టిరప్ దూరం 150mm కు సరిచేయించాలి',
        detailEn: 'Prevents shear failure in the beam',
        detailTe: 'బీమ్ షియర్ వైఫల్యాన్ని పూర్తిగా నివారిస్తుంది',
        correct: true,
        feedbackEn: 'Strong engineering backbone! Catching rebar spacing before pouring saves the structure.',
        feedbackTe: 'అద్భుతమైన ఇంజనీరింగ్ నిర్ణయం! పోయకముందే తప్పును ఆపడం భద్రతను కాపాడింది.',
      },
      {
        id: 'approve_fast',
        labelEn: 'Approve pour immediately to avoid concrete truck idle fee',
        labelTe: 'ట్రక్ అద్దె ఆదా చేయడానికి వెంటనే పోయడానికి అనుమతి ఇవ్వాలి',
        detailEn: 'Compromises structural shear capacity',
        detailTe: 'భవన బలం తీవ్రంగా దెబ్బతింటుంది',
        correct: false,
        feedbackEn: 'Never trade structural shear safety for a small truck delay fee.',
        feedbackTe: 'చిన్న ఖర్చు ఆదా కోసం స్ట్రక్చరల్ సేఫ్టీని ఎప్పుడూ వదులుకోకూడదు.',
      },
    ],
    successSummaryEn: 'Stirrup spacing corrected to 150mm c/c and M30 slab poured safely.',
    successSummaryTe: 'స్టిరప్ దూరం 150mm కు సరిచేసి M30 స్లాబ్ సురక్షితంగా పోశారు.',
  },
  mechanical: {
    careerId: 'mechanical',
    stationNameEn: 'CAD & FEA Simulation Desk',
    stationNameTe: 'CAD & FEA సిమ్యులేషన్ డెస్క్',
    titleEn: 'CNC Spindle & Thermal Tolerance Tune',
    titleTe: 'CNC స్పిండిల్ & ఉష్ణోగ్రత నియంత్రణ',
    briefEn: 'Aerospace bracket milling shows ±0.05mm chatter and spindle temp hit 84°C (Max safe: 78°C).',
    briefTe: 'ఏరోస్పేస్ బ్రాకెట్ మిల్లింగ్‌లో ±0.05mm వైబ్రేషన్ వచ్చి స్పిండిల్ ఉష్ణోగ్రత 84°C కు చేరింది (గరిష్ట పరిమితి 78°C).',
    artifactLabelEn: 'CNC Telemetry',
    artifactLabelTe: 'CNC టెలిమెట్రీ',
    artifactLines: [
      'Target Tolerance: <= ±0.02mm | Thermal Ceiling: 78°C',
      'Current: 12,000 RPM | Coolant Flow: 40% | Temp: 84°C (OVER)',
    ],
    questionEn: 'Which calibration brings parts back inside ±0.02mm safely?',
    questionTe: 'పార్ట్‌ను సురక్షితంగా ±0.02mm లోకి తెచ్చే సెట్టింగ్ ఏది?',
    options: [
      {
        id: 'coolant_rpm',
        labelEn: 'Drop to 9,200 RPM + boost Coolant Flow to 85%',
        labelTe: '9,200 RPM కు తగ్గించి కూలెంట్ ఫ్లో 85% పెంచాలి',
        detailEn: 'Restores 71°C temp & ±0.015mm surface accuracy',
        detailTe: 'ఉష్ణోగ్రత 71°C కి తగ్గి ±0.015mm ఖచ్చితత్వం వస్తుంది',
        correct: true,
        feedbackEn: 'Calibrated! Spindle settles at 71°C and parts pass CMM ±0.015mm inspection.',
        feedbackTe: 'సరిపోయింది! ఉష్ణోగ్రత 71°C వద్ద స్థిరపడి ±0.015mm ఖచ్చితత్వంతో పాస్ అయింది.',
      },
      {
        id: 'max_rpm',
        labelEn: 'Push to 15,000 RPM to finish batches faster',
        labelTe: 'వేగంగా పూర్తి చేయడానికి 15,000 RPM కు పెంచాలి',
        detailEn: 'Risks tool fracture & thermal seizure',
        detailTe: 'టూల్ విరిగి యంత్రం దెబ్బతినే ప్రమాదం ఉంది',
        correct: false,
        feedbackEn: 'Higher RPM at 40% coolant pushes temp over 95°C and snaps the endmill.',
        feedbackTe: 'తక్కువ కూలెంట్‌లో RPM పెంచితే ఉష్ణోగ్రత 95°C దాటి టూల్ విరిగిపోతుంది.',
      },
    ],
    successSummaryEn: 'CNC run stabilized at 71°C within ±0.015mm tolerance.',
    successSummaryTe: '71°C వద్ద ±0.015mm టాలరెన్స్‌తో CNC పని స్థిరపడింది.',
  },
  cybersecurity: {
    careerId: 'cybersecurity',
    stationNameEn: 'SOC Triage Console',
    stationNameTe: 'SOC ట్రయాజ్ కన్సోల్',
    titleEn: 'Live SIEM Alert Containment',
    titleTe: 'లైవ్ SIEM అలర్ట్ నియంత్రణ',
    briefEn: '3 alerts fired simultaneously on Sentinel SOC Console. Pick the exact true-positive intrusion to contain first.',
    briefTe: 'సెంటినెల్ SOC కన్సోల్‌లో 3 అలర్ట్‌లు వచ్చాయి. ముందుగా ఏది నిజమైన సైబర్ దాడో గుర్తించి ఆపండి.',
    artifactLabelEn: 'SIEM Live Stream',
    artifactLabelTe: 'SIEM లైవ్ స్ట్రీమ్',
    artifactLines: [
      '[A] Scheduled nightly backup job from internal 10.0.4.12 (Signed)',
      '[B] 185.220.101.9 -> 420 failed SSH logins + sudden root token dump on DB-Prod',
      '[C] Finance user mistyped password once on SSO portal',
    ],
    questionEn: 'Which containment action stops the breach without breaking business uptime?',
    questionTe: 'బిజినెస్ ఆగకుండా దాడిని ఆపే సరైన చర్య ఏది?',
    options: [
      {
        id: 'block_b',
        labelEn: 'Isolate DB-Prod, block 185.220.101.9 & rotate root tokens',
        labelTe: 'DB-Prod ను వేరు చేసి, 185.220.101.9 బ్లాక్ & టోకెన్లు రొటేట్ చేయాలి',
        detailEn: 'Contains active lateral movement cleanly',
        detailTe: 'దాడి మరింత విస్తరించకుండా తక్షణమే అడ్డుకుంటుంది',
        correct: true,
        feedbackEn: 'Clean SOC containment! Lateral C2 traffic blocked while backups & SSO stay online.',
        feedbackTe: 'ఖచ్చితమైన SOC చర్య! దాడి ఆగిపోయింది, సాధారణ సేవలు ఆగకుండా నడుస్తున్నాయి.',
      },
      {
        id: 'shutdown_all',
        labelEn: 'Unplug the entire company internet router immediately',
        labelTe: 'కంపెనీ మొత్తం ఇంటర్నెట్ రౌటర్‌ను వెంటనే ఆపేయాలి',
        detailEn: 'Takes all customer production traffic offline',
        detailTe: 'కస్టమర్ సేవలన్నీ పూర్తిగా నిలిచిపోతాయి',
        correct: false,
        feedbackEn: 'Full blackout causes huge outage cost—targeted host isolation & token rotation is proper.',
        feedbackTe: 'మొత్తం ఆపేస్తే పెద్ద నష్టం వస్తుంది—ప్రభావిత సర్వర్‌ను మాత్రమే వేరు చేయాలి.',
      },
    ],
    successSummaryEn: 'Brute-force attacker blocked and compromised tokens revoked.',
    successSummaryTe: 'హ్యాకర్ IP బ్లాక్ చేసి లీక్ అయిన టోకెన్లు రద్దు చేశారు.',
  },
  teacher: {
    careerId: 'teacher',
    stationNameEn: 'Faculty Prep Desk',
    stationNameTe: 'ఫ్యాకల్టీ ప్రెప్ డెస్క్',
    titleEn: 'Rescue Mid-Class Comprehension Drop',
    titleTe: 'తరగతిలో విద్యార్థుల అవగాహనను పెంచండి',
    briefEn: 'Half the class missed Question 3 on the quick quadratic slope exit check with 15 minutes left in period.',
    briefTe: 'క్లాస్ ముగియడానికి 15 నిమిషాలు ఉంది, సగం మంది విద్యార్థులు 3వ ప్రశ్న తప్పు రాశారు.',
    artifactLabelEn: 'Classroom Exit Poll',
    artifactLabelTe: 'క్లాస్‌రూమ్ ఎగ్జిట్ పోల్',
    artifactLines: [
      'Q1 Basic Graph: 90% Correct  |  Q2 Vertex Formula: 78% Correct',
      'Q3 Real-World Word Problem: 38% Correct (Confusion spotted!)',
    ],
    questionEn: 'How do you adapt the remaining 15 minutes of class?',
    questionTe: 'మిగిలిన 15 నిమిషాల తరగతిని మీరు ఎలా నిర్వహిస్తారు?',
    options: [
      {
        id: 'visual_scaffold',
        labelEn: 'Pause new slides -> sketch 1 visual basketball arc & pair-solve',
        labelTe: 'కొత్త స్లైడ్స్ ఆపి, బాస్కెట్‌బాల్ ఆర్క్ బొమ్మతో జంటలుగా ప్రాక్టీస్ చేయించాలి',
        detailEn: 'Turns abstract symbols into visual intuition',
        detailTe: 'కష్టమైన ఫార్ములాను సులభమైన విజువల్‌గా మారుస్తుంది',
        correct: true,
        feedbackEn: 'Great pedagogy! Comprehension jumps to 88% on the follow-up check.',
        feedbackTe: 'అద్భుతమైన బోధన! తదుపరి పరీక్షలో 88% మంది సరిగ్గా సమాధానం చెప్పారు.',
      },
      {
        id: 'rush_chapter',
        labelEn: 'Speed through 12 more slides so the syllabus finishes on time',
        labelTe: 'సిలబస్ పూర్తి చేయడానికి వేగంగా మరో 12 స్లైడ్స్ చదివేయాలి',
        detailEn: 'Leaves half the room lost before tomorrow’s test',
        detailTe: 'సగం మంది విద్యార్థులకు ఏమీ అర్థం కాకుండా పోతుంది',
        correct: false,
        feedbackEn: 'Finishing slides while 62% are confused creates bigger learning gaps.',
        feedbackTe: 'అందరికీ అర్థం కాకుండా పాఠం ముగించడం వల్ల ఉపయోగం ఉండదు.',
      },
    ],
    successSummaryEn: 'Class comprehension lifted from 38% to 88% using visual scaffolding.',
    successSummaryTe: 'విజువల్ ఉదాహరణతో విద్యార్థుల అవగాహన 38% నుండి 88% కి పెరిగింది.',
  },
  architect: {
    careerId: 'architect',
    stationNameEn: '3D BIM & CAD Studio Desk',
    stationNameTe: '3D BIM & CAD స్టూడియో డెస్క్',
    titleEn: 'Daylight vs Heat-Load Design Fix',
    titleTe: 'డేలైట్ & హీట్-లోడ్ డిజైన్ సమతుల్యత',
    briefEn: 'Client loves an all-glass west facade, but BIM simulation shows 41°C indoor heat gain and failed fire exit width.',
    briefTe: 'క్లయింట్ పడమటి వైపు పూర్తి గాజు డిజైన్ కోరారు, కానీ లోపల 41°C వేడి & ఫైర్ ఎగ్జిట్ లోపం కనిపించాయి.',
    artifactLabelEn: 'BIM Energy & Code Audit',
    artifactLabelTe: 'BIM ఎనర్జీ & కోడ్ ఆడిట్',
    artifactLines: [
      'West Glazing Solar Gain: CRITICAL (+42% HVAC load)',
      'Corridor Egress Width: 1.05m (Code Min: 1.50m)',
    ],
    questionEn: 'What studio revision keeps beauty while passing energy & fire codes?',
    questionTe: 'అందం చెడిపోకుండా కోడ్ & వేడి నిబంధనలు పాటించే డిజైన్ ఏది?',
    options: [
      {
        id: 'louvers_egress',
        labelEn: 'Add deep vertical timber louvers + widen corridor to 1.60m',
        labelTe: 'పడమటి వైపు నిలువు షేడింగ్ లూవర్స్ & కారిడార్ 1.60m వెడల్పు చేయాలి',
        detailEn: 'Cuts heat load 36% while preserving airy daylight',
        detailTe: 'సహజ వెలుతురు ఉంచుతూ 36% వేడి తగ్గిస్తుంది',
        correct: true,
        feedbackEn: 'Award-worthy studio fix! Client loves the sculpted facade and code review passes.',
        feedbackTe: 'అద్భుతమైన ఆర్కిటెక్చర్ డిజైన్! వేడి తగ్గి, ఫైర్ సేఫ్టీ ఆమోదం లభించింది.',
      },
      {
        id: 'bigger_ac',
        labelEn: 'Keep unshaded glass & double AC chillers without changing corridor',
        labelTe: 'గాజు అలానే ఉంచి AC పరిమాణం రెట్టింపు చేయాలి',
        detailEn: 'Fails building permit due to 1.05m egress corridor',
        detailTe: '1.05m కారిడార్ వల్ల ప్రభుత్వ అనుమతి రాదు',
        correct: false,
        feedbackEn: 'No municipal officer will approve a 1.05m fire egress corridor.',
        feedbackTe: 'తక్కువ వెడల్పు ఫైర్ ఎగ్జిట్ ఉంటే భవనానికి అనుమతి లభించదు.',
      },
    ],
    successSummaryEn: 'Daylight balanced at 390 Lux and fire corridor approved at 1.60m.',
    successSummaryTe: '390 Lux డేలైట్ మరియు 1.60m ఫైర్ కారిడార్‌తో అనుమతి పొందారు.',
  },
  entrepreneur: {
    careerId: 'entrepreneur',
    stationNameEn: 'Founder Ops & Runway Desk',
    stationNameTe: 'ఫౌండర్ ఆప్స్ & రన్‌వే డెస్క్',
    titleEn: 'Fix Unit Economics & Cash Runway',
    titleTe: 'యూనిట్ ఎకనామిక్స్ & క్యాష్ రన్‌వే సరిచేయండి',
    briefEn: 'Board meeting is in 1 hour: bank balance gives 5.5 months runway because Paid Ads CAC exceeded customer LTV.',
    briefTe: '1 గంటలో బోర్డు మీటింగ్ ఉంది: యాడ్ ఖర్చు (CAC) కస్టమర్ విలువ (LTV) కంటే ఎక్కువై క్యాష్ రన్‌వే 5.5 నెలలకు పడిపోయింది.',
    artifactLabelEn: 'LaunchPad P&L Snapshot',
    artifactLabelTe: 'లాంచ్‌ప్యాడ్ P&L స్నాప్‌షాట్',
    artifactLines: [
      'Paid Ads CAC: ₹4,400  |  12-Mo Customer LTV: ₹3,200 (Losing ₹1,200/user)',
      'Organic Referral CAC: ₹650  |  Runway: 5.5 Months',
    ],
    questionEn: 'Which founder lever extends runway past 14 months cleanly?',
    questionTe: 'క్యాష్ రన్‌వేను 14 నెలలకు పైగా పెంచే సరైన ఫౌండర్ నిర్ణయం ఏది?',
    options: [
      {
        id: 'cut_bleed_ads',
        labelEn: 'Pause negative-ROI ads, double referral incentives & annual billing',
        labelTe: 'నష్టం తెచ్చే యాడ్స్ ఆపి, రిఫరల్స్ & వార్షిక ప్లాన్లు పెంచాలి',
        detailEn: 'Restores LTV/CAC > 3.8x immediately',
        detailTe: 'వెంటనే LTV/CAC 3.8x కు పెరిగి నగదు నిల్వ పెరుగుతుంది',
        correct: true,
        feedbackEn: 'Smart operator call! Monthly burn drops 44% and runway stretches to 15.2 months.',
        feedbackTe: 'తెలివైన ఫౌండర్ నిర్ణయం! ఖర్చు 44% తగ్గి రన్‌వే 15.2 నెలలకు పెరిగింది.',
      },
      {
        id: 'spend_more_ads',
        labelEn: 'Double ad budget hoping volume magically lowers CAC',
        labelTe: 'కస్టమర్లు పెరిగితే అదే తగ్గుతుందని యాడ్ బడ్జెట్ రెట్టింపు చేయాలి',
        detailEn: 'Burns cash reserves out in 2.5 months',
        detailTe: '2.5 నెలల్లోనే బ్యాంక్ బ్యాలెన్స్ ఖాళీ అవుతుంది',
        correct: false,
        feedbackEn: 'Scaling negative unit economics only accelerates running out of cash.',
        feedbackTe: 'నష్టపోయే మోడల్‌లో ఖర్చు పెంచితే కంపెనీ త్వరగా మూతపడుతుంది.',
      },
    ],
    successSummaryEn: 'Runway extended from 5.5 to 15.2 months with healthy 3.8x LTV/CAC.',
    successSummaryTe: '3.8x LTV/CAC తో రన్‌వే 5.5 నుండి 15.2 నెలలకు పెరిగింది.',
  },
  lawyer: {
    careerId: 'lawyer',
    stationNameEn: 'Legal Research & Case Desk',
    stationNameTe: 'లీగల్ రీసెర్చ్ & కేస్ డెస్క్',
    titleEn: 'Spot the Contract Indemnity Trap',
    titleTe: 'కాంట్రాక్ట్ లోని ప్రమాదకర నిబంధనను గుర్తించండి',
    briefEn: 'Your client is signing a ₹2 Crore software vendor agreement in 30 mins. Redline the hidden risk in Clause 8.2.',
    briefTe: 'మీ క్లయింట్ ₹2 కోట్ల కాంట్రాక్ట్ పై సంతకం చేయబోతున్నారు. క్లాజ్ 8.2 లోని రహస్య రిస్క్ గుర్తించండి.',
    artifactLabelEn: 'Draft Contract Excerpt',
    artifactLabelTe: 'డ్రాఫ్ట్ కాంట్రాక్ట్ భాగం',
    artifactLines: [
      'Clause 8.2: "Vendor shall indemnify Client for ALL indirect,',
      'consequential, and UNLIMITED damages without cap or fault limit."',
    ],
    questionEn: 'What redline protects your client fairly before signing?',
    questionTe: 'సంతకానికి ముందు మీ క్లయింట్‌ను రక్షించే సరైన మార్పు ఏది?',
    options: [
      {
        id: 'cap_liability',
        labelEn: 'Cap liability at 12 months fees & exclude indirect/consequential loss',
        labelTe: 'నష్టపరిహారాన్ని 12 నెలల ఫీజుకు పరిమితం చేసి పరోక్ష నష్టాలను మినహాయించాలి',
        detailEn: 'Standard commercial risk shield',
        detailTe: 'అన్ని పెద్ద కార్పొరేట్ ఒప్పందాల్లో ఉండే సురక్షిత నియమం',
        correct: true,
        feedbackEn: 'Sharp legal redline! Protects the company from existential uncapped lawsuits.',
        feedbackTe: 'అద్భుతమైన లీగల్ రెడ్‌లైన్! అపరిమిత నష్టపరిహార ప్రమాదం నుండి కంపెనీని కాపాడారు.',
      },
      {
        id: 'sign_as_is',
        labelEn: 'Tell client it is standard boilerplate and sign immediately',
        labelTe: 'ఇది సాధారణ నిబంధనే అని వెంటనే సంతకం చేయించాలి',
        detailEn: 'Exposes client to unlimited bankruptcy risk',
        detailTe: 'కంపెనీ పూర్తిగా దివాలా తీసే ప్రమాదం ఉంటుంది',
        correct: false,
        feedbackEn: 'Unlimited consequential indemnity can wipe out a business over a single bug.',
        feedbackTe: 'అపరిమిత బాధ్యత ఉంటే చిన్న లోపానికే మొత్తం వ్యాపారం దెబ్బతింటుంది.',
      },
    ],
    successSummaryEn: 'Liability capped at 12-month fees and Agreement cleared for signing.',
    successSummaryTe: 'బాధ్యతను 12 నెలల ఫీజుకు పరిమితం చేసి ఒప్పందాన్ని సురక్షితం చేశారు.',
  },
  ai_engineer: {
    careerId: 'ai_engineer',
    stationNameEn: 'LLM Eval & RAG Pipeline Desk',
    stationNameTe: 'LLM ఎవాల్యుయేషన్ & RAG డెస్క్',
    titleEn: 'Stop AI Bot Refund Policy Hallucination',
    titleTe: 'AI బాట్ తప్పుడు రీఫండ్ సమాధానాలను ఆపండి',
    briefEn: 'SynapseAI support bot told 40 customers they get a "90-day full cash refund", even though company policy allows 14 days only.',
    briefTe: 'సైనాప్స్ AI బాట్ కస్టమర్లకు "90 రోజుల పూర్తి రీఫండ్" అని తప్పుడు సమాధానం ఇస్తోంది (అసలు పాలసీ 14 రోజులు మాత్రమే).',
    artifactLabelEn: 'Live LLM Pipeline Config',
    artifactLabelTe: 'లైవ్ LLM పైప్‌లైన్ కాన్ఫిగ్',
    artifactLines: [
      'model: "gemini-4-hydrogen"',
      'temperature: 1.35   // creative guessing enabled!',
      'rag_context: DISABLED  // policy_docs.pdf not attached',
      'citation_guard: false  // invents 90-day policy if unsure',
    ],
    questionEn: 'Which fix eliminates fabricated policy answers in production?',
    questionTe: 'ప్రొడక్షన్‌లో AI తప్పుడు సమాధానాలు ఇవ్వకుండా చేసే సరైన మార్పు ఏమిటి?',
    options: [
      {
        id: 'rag_ground',
        labelEn: 'Enable RAG retrieval from policy_docs + require citations & low-confidence fallback',
        labelTe: 'పాలసీ డాక్యుమెంట్ల నుండి RAG గ్రౌండింగ్ ఆన్ చేసి, ఆధారాలు లేకపోతే స్పష్టంగా తెలియదని చెప్పేలా సెట్ చేయాలి',
        detailEn: 'Grounds answers in verified source documents',
        detailTe: 'ధృవీకరించిన డాక్యుమెంట్ల ఆధారంగానే సమాధానం వస్తుంది',
        correct: true,
        feedbackEn: 'Clean engineering! Hallucination rate drops from 18% to 0.4% in nightly evals.',
        feedbackTe: 'అద్భుతమైన పరిష్కారం! AI తప్పుడు సమాధానాలు 18% నుండి 0.4% కి తగ్గాయి.',
      },
      {
        id: 'all_caps',
        labelEn: 'Add "PLEASE DO NOT LIE!!" in capital letters to the prompt without RAG',
        labelTe: 'RAG లేకుండానే ప్రాంప్ట్‌లో "దయచేసి అబద్ధం చెప్పకు!!" అని పెద్ద అక్షరాల్లో రాయాలి',
        detailEn: 'Model still lacks actual policy text',
        detailTe: 'అసలు పాలసీ డేటా ఇవ్వకుండా కేవలం హెచ్చరిక సరిపోదు',
        correct: false,
        feedbackEn: 'All-caps prompts cannot supply policy facts the retriever never fetched.',
        feedbackTe: 'పాలసీ డాక్యుమెంట్ ఇవ్వకుండా కేవలం హెచ్చరికలు రాస్తే AI మళ్ళీ ఊహిస్తుంది.',
      },
    ],
    successSummaryEn: 'RAG grounding + citation check enabled; support eval score passed at 99.6%.',
    successSummaryTe: 'RAG గ్రౌండింగ్ & సైటేషన్ చెక్‌తో AI బాట్ 99.6% ఖచ్చితత్వం సాధించింది.',
  },
  uiux: {
    careerId: 'uiux',
    stationNameEn: 'Mobile Prototype & Usability Desk',
    stationNameTe: 'మొబైల్ ప్రోటోటైప్ & యూజబిలిటీ డెస్క్',
    titleEn: 'Rescue 38% Mobile Checkout Drop-Off',
    titleTe: 'మొబైల్ చెక్అవుట్‌లో 38% డ్రాప్-ఆఫ్ సరిచేయండి',
    briefEn: 'Analytics and user replays show 38% of shoppers abandon the Pay screen right before completing their order.',
    briefTe: '38% మంది కస్టమర్లు పేమెంట్ పూర్తి చేయకముందే స్క్రీన్ నుండి వెళ్ళిపోతున్నారు.',
    artifactLabelEn: 'Usability Audit Trace',
    artifactLabelTe: 'యూజబిలిటీ ఆడిట్ ట్రేస్',
    artifactLines: [
      'Screen: Mobile Checkout Step 3',
      '  ├─ Pay CTA contrast: 2.1:1 light gray on white (FAIL WCAG)',
      '  ├─ Forced "Create Account + 8-field form" before shipping total',
      '  └─ Users tap back or miss the CTA completely',
    ],
    questionEn: 'Which UX fix restores effortless, accessible checkout completion?',
    questionTe: 'యూజర్లకు సులభంగా పేమెంట్ పూర్తి చేసేలా చేసే సరైన డిజైన్ మార్పు ఏమిటి?',
    options: [
      {
        id: 'guest_contrast',
        labelEn: 'Add 1-tap Guest Checkout, show upfront total, and boost CTA contrast > 4.5:1',
        labelTe: 'గెస్ట్ చెక్అవుట్ ఇచ్చి, ముందుగానే పూర్తి ధర చూపించి బటన్ కాంట్రాస్ట్ 4.5:1 పెంచాలి',
        detailEn: 'Fixes both accessibility & cognitive friction',
        detailTe: 'యాక్సెసిబిలిటీ & అనవసర అడ్డంకులను ఒకేసారి తొలగిస్తుంది',
        correct: true,
        feedbackEn: 'Spot on! Checkout completion jumps +31% in A/B usability testing.',
        feedbackTe: 'సరైన డిజైన్ నిర్ణయం! చెక్అవుట్ పూర్తయ్యే రేటు 31% పెరిగింది.',
      },
      {
        id: 'confetti_popup',
        labelEn: 'Keep mandatory signup and add an animated discount countdown popup',
        labelTe: 'తప్పనిసరి సైన్-అప్ ఉంచి, కదిలే డిస్కౌంట్ పాప్-అప్ యాడ్ చేయాలి',
        detailEn: 'Adds distraction over an unreadable button',
        detailTe: 'కనిపించని బటన్‌పై మరింత గందరగోళం పెంచుతుంది',
        correct: false,
        feedbackEn: 'Popups add noise without fixing contrast or forced registration friction.',
        feedbackTe: 'అనవసర పాప్-అప్స్ వల్ల యూజర్లు మరింత చిరాకు పడి వెళ్ళిపోతారు.',
      },
    ],
    successSummaryEn: 'Checkout simplified with accessible contrast and upfront totals (+31% conversion).',
    successSummaryTe: 'సులభమైన గెస్ట్ చెక్అవుట్ & స్పష్టమైన బటన్‌తో కన్వర్షన్ 31% పెరిగింది.',
  },
  finance: {
    careerId: 'finance',
    stationNameEn: 'Corporate Audit & Liquidity Desk',
    stationNameTe: 'కార్పొరేట్ ఆడిట్ & లిక్విడిటీ డెస్క్',
    titleEn: 'Spot the Disguised Cashflow Crunch',
    titleTe: 'దాగి ఉన్న క్యాష్‌ఫ్లో సంక్షోభాన్ని గుర్తించండి',
    briefEn: 'Quarterly Income Statement shows ₹4.2 Cr net profit—yet operating cash in bank fell by ₹3.8 Cr and payroll is due Friday.',
    briefTe: 'పుస్తకాల్లో ₹4.2 కోట్ల లాభం చూపిస్తున్నా, బ్యాంక్ ఖాతాలో నగదు ₹3.8 కోట్లు తగ్గింది!',
    artifactLabelEn: 'Working Capital Audit Sheet',
    artifactLabelTe: 'వర్కింగ్ క్యాపిటల్ ఆడిట్ షీట్',
    artifactLines: [
      'Net Accounting Profit : +₹4.2 Cr',
      'Receivables (DSO)     : Jumped 30d -> 118d (+₹5.4 Cr unpaid!)',
      'Unsold Slow Inventory : +₹2.6 Cr tied up in warehouse',
      'Operating Cash Flow   : -₹3.8 Cr (NEGATIVE)',
    ],
    questionEn: 'What audit diagnosis and immediate action saves Friday liquidity?',
    questionTe: 'శుక్రవారం జీతాల చెల్లింపు & లిక్విడిటీని కాపాడే సరైన ఆర్థిక చర్య ఏమిటి?',
    options: [
      {
        id: 'collect_ar',
        labelEn: 'Flag credit sales trap: enforce overdue receivable collections & freeze excess stock buys',
        labelTe: 'అప్పు వసూళ్ళు (DSO 118d) వెంటనే కఠినతరం చేసి, అనవసర స్టాక్ కొనుగోళ్ళు ఆపాలి',
        detailEn: 'Unlocks trapped working capital without high-cost debt',
        detailTe: 'అప్పు తీసుకోకుండానే కంపెనీ చేతికి తక్షణ నగదు తెస్తుంది',
        correct: true,
        feedbackEn: 'Sharp CFO-level diagnosis! Working capital recovered before payroll crunch.',
        feedbackTe: 'అద్భుతమైన ఆడిట్ విశ్లేషణ! అప్పు లేకుండానే నగదు నిల్వను కాపాడారు.',
      },
      {
        id: 'celebrate_profit',
        labelEn: 'Declare a ₹2 Cr bonus payout because Net Profit is positive',
        labelTe: 'నికర లాభం పాజిటివ్‌గా ఉంది కాబట్టి ₹2 కోట్ల బోనస్ ప్రకటించాలి',
        detailEn: 'Burns the remaining cash reserve',
        detailTe: 'ఉన్న కొద్దిపాటి నగదు కూడా ఖాళీ అయి కంపెనీ ఆగిపోతుంది',
        correct: false,
        feedbackEn: 'Accounting profit cannot pay salaries when cash is trapped in unpaid invoices!',
        feedbackTe: 'పుస్తకాల్లోని లాభంతో జీతాలు ఇవ్వలేరు—చేతిలో నగదు ఉండాలి!',
      },
    ],
    successSummaryEn: 'Receivables tightened & inventory paused; 13-week liquidity buffer restored.',
    successSummaryTe: 'వసూళ్ళు మెరుగుపరచి 13 వారాల నగదు నిల్వను సురక్షితం చేశారు.',
  },
  marketing: {
    careerId: 'marketing',
    stationNameEn: 'Campaign Attribution & Funnel Desk',
    stationNameTe: 'క్యాంపెయిన్ అట్రిబ్యూషన్ & ఫన్నెల్ డెస్క్',
    titleEn: 'Fix Viral Ad Clicks with Zero Sign-Ups',
    titleTe: 'వైరల్ క్లిక్స్ ఉన్నా సైన్-అప్స్ లేని సమస్యను పరిష్కరించండి',
    briefEn: 'A new ad campaign doubled click-through rate (4.1% CTR), yet trial sign-ups dropped 52% and CAC doubled overnight.',
    briefTe: 'కొత్త యాడ్ క్లిక్స్ రెట్టింపు అయ్యాయి (4.1% CTR), కానీ సైన్-అప్స్ 52% పడిపోయి ఖర్చు రెట్టింపు అయింది.',
    artifactLabelEn: 'Funnel Attribution Snapshot',
    artifactLabelTe: 'ఫన్నెల్ అట్రిబ్యూషన్ రిపోర్ట్',
    artifactLines: [
      'Ad Headline  : "Get Everything 100% FREE Forever!"',
      'Landing Page : "Enter Credit Card — ₹2,999/mo Required"',
      'Bounce Rate  : 89% leave within 4 seconds of landing',
    ],
    questionEn: 'What growth fix repairs trust and lowers Customer Acquisition Cost (CAC)?',
    questionTe: 'కస్టమర్ నమ్మకాన్ని పునరుద్ధరించి CAC తగ్గించే సరైన మార్పు ఏమిటి?',
    options: [
      {
        id: 'align_hook',
        labelEn: 'Align ad hook with honest 14-day free trial + clear value proof on landing page',
        labelTe: 'యాడ్ ప్రకటనను నిజాయితీగా 14-రోజుల ట్రయల్ ఆఫర్‌తో సరిపోల్చి ల్యాండింగ్ పేజీ క్లారిటీ పెంచాలి',
        detailEn: 'Fixes ad-to-landing message match immediately',
        detailTe: 'యాడ్ & పేజీ మధ్య నమ్మకాన్ని వెంటనే పునరుద్ధరిస్తుంది',
        correct: true,
        feedbackEn: 'Smart growth call! Bounce rate fell to 34% and qualified sign-ups tripled.',
        feedbackTe: 'సరైన గ్రోత్ వ్యూహం! బౌన్స్ రేట్ తగ్గి నాణ్యమైన సైన్-అప్స్ 3 రెట్లు పెరిగాయి.',
      },
      {
        id: 'double_budget',
        labelEn: 'Double daily ad budget because 4.1% CTR looks exciting on the slide',
        labelTe: 'క్లిక్స్ బాగున్నాయి కాబట్టి రోజువారీ యాడ్ బడ్జెట్ రెట్టింపు చేయాలి',
        detailEn: 'Scales wasted ad spend 2x faster',
        detailTe: 'కన్వర్షన్ లేని క్లిక్స్ కోసం డబ్బు రెట్టింపు వృధా అవుతుంది',
        correct: false,
        feedbackEn: 'Pouring budget into a broken, mismatched funnel burns cash with zero ROI.',
        feedbackTe: 'నమ్మకం లేని ఫన్నెల్‌పై బడ్జెట్ పెంచితే డబ్బు పూర్తిగా వృధా అవుతుంది.',
      },
    ],
    successSummaryEn: 'Ad-to-landing message aligned; ROAS recovered 2.8x and CAC dropped 44%.',
    successSummaryTe: 'యాడ్ & ల్యాండింగ్ పేజీ సమన్వయంతో ROAS 2.8x కు పెరిగింది.',
  },
};

export function getMentorForCareer(careerId: CareerId): AvatarId {
  const found = (Object.keys(AVATARS) as AvatarId[]).find(
    (id) => AVATARS[id].districtId === careerId
  );
  return found ?? 'aarav';
}

export function getRoomTasksForCareer(
  careerId: CareerId,
  state: SavedCareerVerseState
): RoomTaskStep[] {
  const mentorId = getMentorForCareer(careerId);
  const mentorName = AVATARS[mentorId].name;
  const station = ROOM_HANDS_ON_CHALLENGES[careerId];
  const customDone = state.roomTasksDone?.[careerId] ?? [];

  return [
    {
      id: 'talk_mentor',
      titleEn: `Speak face-to-face with ${mentorName}`,
      titleTe: `${mentorName} తో ముఖాముఖి మాట్లాడండి`,
      hintEn: 'Press E near mentor or click to talk in room',
      hintTe: 'మెంటర్ దగ్గర E నొక్కండి లేదా క్లిక్ చేయండి',
      done: state.talkedAvatars.includes(mentorId) || customDone.includes('talk_mentor'),
    },
    {
      id: 'sit_desk',
      titleEn: `Sit at ${station.stationNameEn}`,
      titleTe: `${station.stationNameTe} లో కూర్చోండి`,
      hintEn: 'Walk to desk & press F or click Sit at Desk',
      hintTe: 'డెస్క్ దగ్గర F నొక్కండి లేదా క్లిక్ చేయండి',
      done: customDone.includes('sit_desk'),
    },
    {
      id: 'hands_on',
      titleEn: station.titleEn,
      titleTe: station.titleTe,
      hintEn: 'Complete the room workbench task',
      hintTe: 'ఈ గదిలోని ప్రాక్టికల్ టాస్క్ పూర్తి చేయండి',
      done: customDone.includes('hands_on'),
    },
    {
      id: 'shift',
      titleEn: 'Pass this room’s 60s Pressure Shift',
      titleTe: 'ఈ గది 60s ప్రెజర్ షిఫ్ట్ పూర్తి చేయండి',
      hintEn: 'Test yourself under real deadlines',
      hintTe: 'నిజమైన ఒత్తిడిలో మీ నైపుణ్యాన్ని పరీక్షించండి',
      done: Boolean(state.shiftResults[careerId]) || customDone.includes('shift'),
    },
  ];
}
