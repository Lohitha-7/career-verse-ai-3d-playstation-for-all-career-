import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  DollarSign,
  Landmark,
  Megaphone,
  Palette,
  Scale,
  ShieldAlert,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import MentorFaceViewport from '../three/MentorFaceViewport';
import type { AvatarId, CareerId, FacialExpression, LanguageMode, ShiftResult } from '../types/career';

interface VirtualShiftModalProps {
  careerId: CareerId;
  language: LanguageMode;
  onComplete: (result: ShiftResult) => void;
  onAbort: () => void;
}

const LEAD_AVATAR: Record<CareerId, AvatarId> = {
  software: 'aarav',
  ai_engineer: 'kavya',
  datascience: 'riya',
  uiux: 'zoya',
  doctor: 'meera',
  civil: 'arjun',
  mechanical: 'ananya',
  cybersecurity: 'kabir',
  finance: 'siddharth',
  marketing: 'tara',
  teacher: 'priya',
  architect: 'neha',
  entrepreneur: 'vikram',
  lawyer: 'dev',
};

interface SequenceStage {
  id: string;
  label: string;
  labelTe: string;
  sub: string;
  subTe: string;
}

const SEQUENCE_BY_CAREER: Partial<Record<CareerId, { order: string[]; nodes: SequenceStage[] }>> = {
  software: {
    order: ['auth', 'gateway', 'worker', 'cache'],
    nodes: [
      { id: 'auth', label: '1. Auth Service', labelTe: '1. Auth సర్వీస్', sub: '420ms latency spike', subTe: '420ms ఆలస్యం' },
      { id: 'gateway', label: '2. API Gateway', labelTe: '2. API గేట్‌వే', sub: '502 timeout', subTe: '502 టైమ్‌అవుట్' },
      { id: 'worker', label: '3. Async Worker', labelTe: '3. Async వర్కర్', sub: 'Queue backed up', subTe: 'క్యూ నిండిపోయింది' },
      { id: 'cache', label: '4. Redis Cache', labelTe: '4. Redis క్యాష్', sub: 'Cold miss storm', subTe: 'క్యాష్ మిస్' },
    ],
  },
  datascience: {
    order: ['nulls', 'outlier', 'leakage', 'deploy'],
    nodes: [
      { id: 'nulls', label: '1. Impute NULLs', labelTe: '1. NULLs పూరించు', sub: '18% missing survey', subTe: '18% మిస్సింగ్ డేటా' },
      { id: 'outlier', label: '2. Cap $99k Outlier', labelTe: '2. $99k అవుట్‌లయర్ క్యాప్', sub: 'Skewed mean MRR', subTe: 'తప్పుడు సగటు' },
      { id: 'leakage', label: '3. Strip exit_survey', labelTe: '3. exit_survey తొలగించు', sub: 'Post-churn leakage!', subTe: 'డేటా లీకేజ్!' },
      { id: 'deploy', label: '4. Ship Scorer', labelTe: '4. మోడల్ డిప్లాయ్', sub: 'Batch + ROC check', subTe: 'బ్యాచ్ + ROC చెక్' },
    ],
  },
  civil: {
    order: ['soil', 'rebar', 'pour', 'cube'],
    nodes: [
      { id: 'soil', label: '1. Bearing & Level', labelTe: '1. నేల బలం & లెవెల్', sub: 'Verify footing depth', subTe: 'ఫుటింగ్ లోతు చెక్' },
      { id: 'rebar', label: '2. Rebar Tie Audit', labelTe: '2. రీబార్ తనిఖీ', sub: 'Check 150mm spacing', subTe: '150mm అంతరం చెక్' },
      { id: 'pour', label: '3. Slump & Pour', labelTe: '3. స్లంప్ & కాంక్రీట్', sub: '75mm cone pass', subTe: '75mm కోన్ పాస్' },
      { id: 'cube', label: '4. 28-Day Curing Log', labelTe: '4. 28-రోజుల క్యూబ్', sub: '38 MPa sample', subTe: '38 MPa నమూనా' },
    ],
  },
  mechanical: {
    order: ['coolant', 'spindle', 'torque', 'safety'],
    nodes: [
      { id: 'coolant', label: '1. Coolant Loop', labelTe: '1. కూలెంట్ లూప్', sub: '4.5 bar prime', subTe: '4.5 bar ప్రెజర్' },
      { id: 'spindle', label: '2. CNC Spindle', labelTe: '2. CNC స్పిండిల్', sub: 'Zero-runout check', subTe: 'జీరో రన్‌అవుట్ చెక్' },
      { id: 'torque', label: '3. Torque Cell', labelTe: '3. టార్క్ సెల్', sub: 'Calibrate N·m curve', subTe: 'N·m కర్వ్ క్యాలిబ్రేట్' },
      { id: 'safety', label: '4. Thermal Interlock', labelTe: '4. థర్మల్ సేఫ్టీ', sub: 'Limit trip < 78°C', subTe: '< 78°C పరిమితి' },
    ],
  },
  cybersecurity: {
    order: ['triage', 'isolate', 'revoke', 'firewall'],
    nodes: [
      { id: 'triage', label: '1. SIEM Alert Triage', labelTe: '1. SIEM అలర్ట్ ట్రయాజ్', sub: 'Verify C2 beacon IP', subTe: 'C2 IP నిర్ధారణ' },
      { id: 'isolate', label: '2. Isolate Endpoint', labelTe: '2. హోస్ట్ ఐసోలేట్', sub: 'Contain lateral hop', subTe: 'వ్యాప్తి ఆపు' },
      { id: 'revoke', label: '3. Revoke IAM Tokens', labelTe: '3. IAM టోకెన్లు రద్దు', sub: 'Kill leaked keys', subTe: 'లీక్ కీలు ఆపు' },
      { id: 'firewall', label: '4. Block C2 & Patch', labelTe: '4. C2 బ్లాక్ & ప్యాచ్', sub: 'Drop egress rule', subTe: 'ట్రాఫిక్ బ్లాక్' },
    ],
  },
  teacher: {
    order: ['pulse', 'visual', 'practice', 'exit'],
    nodes: [
      { id: 'pulse', label: '1. 2-Min Pulse Check', labelTe: '1. 2-నిమి పల్స్ చెక్', sub: 'Spot lost learners', subTe: 'సందేహం గుర్తించు' },
      { id: 'visual', label: '2. Visual Analogy', labelTe: '2. విజువల్ ఉదాహరణ', sub: 'Draw concrete model', subTe: 'బొమ్మతో వివరణ' },
      { id: 'practice', label: '3. Guided Pair Task', labelTe: '3. జంటగా అభ్యాసం', sub: 'Scaffold step 1–2', subTe: 'స్టెప్ 1–2 గైడ్' },
      { id: 'exit', label: '4. Exit Ticket Check', labelTe: '4. ఎగ్జిట్ టికెట్', sub: 'Verify 85%+ grasp', subTe: '85%+ అవగాహన చెక్' },
    ],
  },
  architect: {
    order: ['zoning', 'egress', 'grid', 'daylight'],
    nodes: [
      { id: 'zoning', label: '1. Zoning Setback', labelTe: '1. జోనింగ్ సెట్‌బ్యాక్', sub: '6m street clearance', subTe: '6m రోడ్డు ఖాళీ' },
      { id: 'egress', label: '2. Fire Stair Egress', labelTe: '2. ఫైర్ మెట్ల దారి', sub: 'Dual 1.5m cores', subTe: 'రెండు 1.5m దారులు' },
      { id: 'grid', label: '3. Structural Grid', labelTe: '3. స్ట్రక్చరల్ గ్రిడ్', sub: 'Align 8m column bay', subTe: '8m కాలమ్ లైన్' },
      { id: 'daylight', label: '4. Facade Louvers', labelTe: '4. ఫసాడ్ లూవర్స్', sub: 'Cut glare & solar load', subTe: 'వేడి & వెలుతురు సమతుల్యం' },
    ],
  },
  lawyer: {
    order: ['object', 'custody', 'precedent', 'redline'],
    nodes: [
      { id: 'object', label: '1. Timely Objection', labelTe: '1. సరైన అభ్యంతరం', sub: 'Rule 802 Hearsay', subTe: 'రూల్ 802 హెర్సే' },
      { id: 'custody', label: '2. Chain of Custody', labelTe: '2. సాక్ష్యాల గొలుసు', sub: 'Audit exhibit log', subTe: 'డాక్యుమెంట్ తనిఖీ' },
      { id: 'precedent', label: '3. Cite Precedent', labelTe: '3. కోర్టు తీర్పు ఉదాహరణ', sub: 'Binding appellate case', subTe: 'హైకోర్టు తీర్పు' },
      { id: 'redline', label: '4. Cap Liability', labelTe: '4. నష్టపరిహార పరిమితి', sub: '12-mo fee indemnity', subTe: '12-నెలల ఫీజు క్యాప్' },
    ],
  },
  ai_engineer: {
    order: ['ground', 'prompt', 'guardrail', 'eval'],
    nodes: [
      { id: 'ground', label: '1. Fix RAG Retrieval', labelTe: '1. RAG సెర్చ్ సరిచేయి', sub: 'Top-k vector drift', subTe: 'వెక్టర్ రిజల్ట్స్ లోపం' },
      { id: 'prompt', label: '2. Pin System Schema', labelTe: '2. స్ట్రక్చర్డ్ ప్రాంప్ట్', sub: 'Strict JSON output', subTe: 'ఖచ్చితమైన JSON' },
      { id: 'guardrail', label: '3. Safety Filter Gate', labelTe: '3. సేఫ్టీ ఫిల్టర్ గేట్', sub: 'Block hallucinated claims', subTe: 'తప్పుడు సమాధానం ఆపు' },
      { id: 'eval', label: '4. Run Golden Eval Set', labelTe: '4. గోల్డెన్ ఎవాల్యుయేషన్', sub: '96% grounded pass', subTe: '96% ఖచ్చితత్వం చెక్' },
    ],
  },
  uiux: {
    order: ['friction', 'contrast', 'hierarchy', 'usability'],
    nodes: [
      { id: 'friction', label: '1. Cut Checkout Steps', labelTe: '1. చెకౌట్ దశలు తగ్గించు', sub: 'Users drop at step 4', subTe: 'స్టెప్ 4 వద్ద డ్రాప్' },
      { id: 'contrast', label: '2. Fix WCAG Contrast', labelTe: '2. WCAG కాంట్రాస్ట్ సరిచేయి', sub: 'CTA contrast 1.9:1!', subTe: 'బటన్ స్పష్టత తక్కువ!' },
      { id: 'hierarchy', label: '3. Primary CTA Clarity', labelTe: '3. ప్రధాన CTA స్పష్టత', sub: 'Competing 3 buttons', subTe: 'మూడు బటన్ల గందరగోళం' },
      { id: 'usability', label: '4. 5-User Mobile Test', labelTe: '4. 5-యూజర్ మొబైల్ టెస్ట్', sub: 'Verify <45s completion', subTe: '45 సెకన్లలో పూర్తి చెక్' },
    ],
  },
  finance: {
    order: ['reconcile', 'covenant', 'hedge', 'signoff'],
    nodes: [
      { id: 'reconcile', label: '1. Reconcile Ledger', labelTe: '1. లెడ్జర్ సరిపోల్చు', sub: '$1.4M suspense entry', subTe: '$1.4M తేడా గుర్తింపు' },
      { id: 'covenant', label: '2. Debt Covenant Check', labelTe: '2. డెట్ కవెనంట్ చెక్', sub: 'EBITDA coverage ratio', subTe: 'EBITDA నిష్పత్తి చెక్' },
      { id: 'hedge', label: '3. FX & Rate Hedge', labelTe: '3. వడ్డీ & FX హెడ్జ్', sub: 'Cap +150bps exposure', subTe: '+150bps రిస్క్ తగ్గింపు' },
      { id: 'signoff', label: '4. Audit Committee Sign', labelTe: '4. ఆడిట్ కమిటీ ఆమోదం', sub: 'Lock liquidity memo', subTe: 'లిక్విడిటీ మెమో లాక్' },
    ],
  },
  marketing: {
    order: ['attribution', 'creative', 'landing', 'reallocate'],
    nodes: [
      { id: 'attribution', label: '1. Audit ROAS Channel', labelTe: '1. ROAS ఛానల్ ఆడిట్', sub: 'Pause 0.6x ad set', subTe: 'నష్టపోయే యాడ్ ఆపు' },
      { id: 'creative', label: '2. Refresh Hook (3s)', labelTe: '2. 3s వీడియో హుక్ మార్చు', sub: 'Fix CTR fatigue drop', subTe: 'CTR పతనం ఆపు' },
      { id: 'landing', label: '3. Sync Page Message', labelTe: '3. ల్యాండింగ్ పేజ్ సరిచేయి', sub: 'Fix headline mismatch', subTe: 'హెడ్‌లైన్ సరిపోల్చు' },
      { id: 'reallocate', label: '4. Scale Winning Funnel', labelTe: '4. గెలిచిన ఫన్నెల్ పెంచు', sub: '3.2x CAC payback', subTe: '3.2x ROI స్కేల్' },
    ],
  },
};

export default function VirtualShiftModal({
  careerId,
  language,
  onComplete,
  onAbort,
}: VirtualShiftModalProps) {
  const isTe = language === 'te';
  const district = DISTRICTS[careerId];
  const mentorId = LEAD_AVATAR[careerId];
  const mentor = AVATARS[mentorId];

  const [timeLeft, setTimeLeft] = useState(60.0);
  const [finished, setFinished] = useState(false);
  const [callout, setCallout] = useState(
    isTe
      ? `${mentor.name}: 60 సెకన్ల లైవ్ షిఫ్ట్ ప్రారంభమైంది! ప్రశాంతంగా నిర్ణయాలు తీసుకోండి.`
      : `${mentor.name}: 60-second live shift active. Stay composed and follow domain priority!`
  );

  const lipSyncRef = useRef(0);
  const exprRef = useRef<FacialExpression>('serious');

  const [stepsDone, setStepsDone] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [primarySlider, setPrimarySlider] = useState(72);
  const [secondarySlider, setSecondarySlider] = useState(58);
  const [systemStrain, setSystemStrain] = useState(56);

  const [selectedPatient, setSelectedPatient] = useState<'A' | 'B' | 'C' | null>(null);
  const [medTestOrdered, setMedTestOrdered] = useState(false);
  const [medStabilized, setMedStabilized] = useState(false);
  const [medSpo2, setMedSpo2] = useState(84);
  const [medBpm, setMedBpm] = useState(128);
  const [medMistakes, setMedMistakes] = useState(0);
  const ecgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [bizPrice, setBizPrice] = useState(49);
  const [bizMarketing, setBizMarketing] = useState(35);
  const [bizQuality, setBizQuality] = useState(70);
  const [bizRunway, setBizRunway] = useState(18);
  const [bizTrust, setBizTrust] = useState(74);
  const [bizProfit, setBizProfit] = useState(12);

  const speakCallout = (msg: string, expr: FacialExpression = 'serious') => {
    setCallout(msg);
    exprRef.current = expr;
    soundEngine.speakText(msg, {
      language,
      careerId,
      pitch: mentor.voicePitch,
      rate: 1.04,
      onLipSync: (amp) => {
        lipSyncRef.current = amp;
      },
    });
  };

  useEffect(() => {
    const startMs = performance.now();
    let lastWholeSec = 60;
    let callout40 = false;
    let callout20 = false;

    const interval = window.setInterval(() => {
      if (finished) return;
      const elapsed = (performance.now() - startMs) / 1000;
      const rem = Math.max(0, 60 - elapsed);
      setTimeLeft(rem);

      const whole = Math.ceil(rem);
      if (whole !== lastWholeSec) {
        lastWholeSec = whole;
        if (whole <= 15 && whole > 0) soundEngine.playTimerTick(true);
        else if (whole % 5 === 0 && whole > 0) soundEngine.playTimerTick(false);
      }

      if (rem < 42 && !callout40) {
        callout40 = true;
        const msgMapEn: Record<CareerId, string> = {
          software: 'Traffic spike hitting API Gateway! Restore services 1→4 and hold CPU under 82%.',
          ai_engineer: 'Hallucinations spiking on enterprise queries! Ground RAG retrieval before tightening safety filters.',
          datascience: 'Watch out for exit_survey column—strip leakage first and tune threshold near 68–76%!',
          uiux: 'Mobile users are abandoning at Step 4! Fix checkout friction and contrast before pushing prototype.',
          doctor: 'Patient A SpO2 is dropping! Prioritize critical airway & run rapid ECG before O2.',
          civil: 'Concrete trucks arriving! Complete bearing & rebar check before pouring—hold Safety >= 1.8x.',
          mechanical: 'Spindle load rising—prime coolant before running torque calibration below 78°C!',
          cybersecurity: 'Beacon traffic escalating! Isolate infected host before revoking IAM tokens.',
          finance: 'Quarterly close in 40 seconds! Reconcile that $1.4M suspense entry before FX hedging.',
          marketing: 'Paid CPA just doubled! Pause the fatigued ad set and align landing page copy fast.',
          teacher: 'Half the back row looks stuck—switch to a visual analogy and slow pace near 65%!',
          architect: 'Client asked for 90% glass facade! Keep glazing balanced near 45–60% or HVAC load fails code.',
          entrepreneur: 'Wave 2: Competitor just cut prices 20%! Protect quality and margin.',
          lawyer: 'Opposing counsel slipped in unverified chat logs—raise hearsay objection before citing precedent!',
        };
        const msgMapTe: Record<CareerId, string> = {
          software: 'API గేట్‌వేపై ట్రాఫిక్ పెరిగింది! 1 నుండి 4 వరుసలో సర్వీసులు ఆన్ చేసి CPU లోడ్ 82% లోపు ఉంచండి.',
          ai_engineer: 'AI తప్పుడు సమాధానాలు పెరిగాయి! ముందుగా RAG రిట్రీవల్ సరిచేసి సేఫ్టీ గేట్ పెట్టండి.',
          datascience: 'exit_survey కాలమ్‌లో లీకేజ్ ఉంది! ముందుగా దాన్ని తీసి థ్రెషోల్డ్ 68–76% మధ్య సెట్ చేయండి.',
          uiux: 'మొబైల్ యూజర్లు స్టెప్ 4 వద్ద వెళ్ళిపోతున్నారు! ఫ్రిక్షన్ & కాంట్రాస్ట్ సరిచేయండి.',
          doctor: 'పేషెంట్ A ఆక్సిజన్ (SpO2) పడిపోతోంది! ముందుగా Case A ఎంచుకుని ECG చేయండి.',
          civil: 'కాంక్రీట్ ట్రక్కులు వస్తున్నాయి! ముందుగా నేల బలం & రీబార్ తనిఖీ చేసి సేఫ్టీ కాపాడండి.',
          mechanical: 'స్పిండిల్ వేడెక్కుతోంది! టార్క్ టెస్ట్ ముందు కూలెంట్ ప్రైమ్ చేసి 78°C లోపు ఉంచండి.',
          cybersecurity: 'హ్యాకింగ్ ట్రాఫిక్ పెరుగుతోంది! IAM టోకెన్ల కంటే ముందు ఇన్ఫెక్ట్ అయిన హోస్ట్‌ను ఐసోలేట్ చేయండి.',
          finance: 'క్వార్టర్లీ ఆడిట్ ముగింపు దగ్గరపడింది! ముందుగా $1.4M లెడ్జర్ తేడా సరిపోల్చండి.',
          marketing: 'యాడ్ ఖర్చు రెట్టింపైంది! నష్టపోయే యాడ్ ఆపి ల్యాండింగ్ పేజ్ సందేశం సరిచేయండి.',
          teacher: 'వెనుక వరుస విద్యార్థులు తికమక పడుతున్నారు! విజువల్ ఉదాహరణ చూపి వేగం 65% వద్ద ఉంచండి.',
          architect: 'క్లయింట్ 90% గ్లాస్ కావాలంటున్నారు! గ్లేజింగ్ 55–72% వద్ద ఉంచి వేడి తగ్గించండి.',
          entrepreneur: 'వేవ్ 2: పోటీదారు ధర 20% తగ్గించాడు! నాణ్యత మరియు రన్‌వే కాపాడండి.',
          lawyer: 'ఎదుటి లాయర్ నిర్ధారణ లేని చాట్ లాగ్ ఇచ్చారు! ముందుగా హెర్సే అభ్యంతరం చెప్పండి.',
        };
        speakCallout(isTe ? msgMapTe[careerId] : msgMapEn[careerId]);
      }

      if (rem < 20 && !callout20) {
        callout20 = true;
        const msgMapEn: Record<CareerId, string> = {
          software: 'Final 20 seconds! Complete Redis Cache warm-up and execute canary cutover.',
          ai_engineer: 'Final 20 seconds! Run the golden evaluation suite and hold groundedness above 92%!',
          datascience: 'Final 20 seconds! Balance Precision vs Recall and ship the clean scorer.',
          uiux: 'Final 20 seconds! Validate mobile usability test and freeze handoff specs!',
          doctor: 'Final 20 seconds! Stabilize Patient A vitals above 94% SpO2.',
          civil: 'Final 20 seconds! Log 28-day curing sample and lock structural sign-off.',
          mechanical: 'Final 20 seconds! Keep thermal interlock stable and confirm tolerance lock.',
          cybersecurity: 'Final 20 seconds! Drop C2 egress rule cleanly without blocking customer login traffic.',
          finance: 'Final 20 seconds! Lock Audit Committee sign-off with healthy liquidity reserve.',
          marketing: 'Final 20 seconds! Reallocate spend into the winning funnel before budget closes.',
          teacher: 'Final 20 seconds! Run exit ticket check so comprehension hits 85%+.',
          architect: 'Final 20 seconds! Confirm fire egress cores and solar louvers pass inspection.',
          entrepreneur: 'Wave 3: Viral demand surge! Scale quality without burning cash runway.',
          lawyer: 'Final 20 seconds! Lock 12-month indemnity cap without killing deal close!',
        };
        const msgMapTe: Record<CareerId, string> = {
          software: 'చివరి 20 సెకన్లు! Redis క్యాష్ పూర్తి చేసి ప్రొడక్షన్ కట్‌ఓవర్ నొక్కండి.',
          ai_engineer: 'చివరి 20 సెకన్లు! గోల్డెన్ ఎవాల్యుయేషన్ పూర్తి చేసి AI రిలీజ్ ఆమోదించండి.',
          datascience: 'చివరి 20 సెకన్లు! మోడల్ డిప్లాయ్ చేసి ఫలితం లాక్ చేయండి.',
          uiux: 'చివరి 20 సెకన్లు! 5-యూజర్ మొబైల్ టెస్ట్ పూర్తి చేసి డిజైన్ హ్యాండాఫ్ చేయండి.',
          doctor: 'చివరి 20 సెకన్లు! పేషెంట్ A ఆక్సిజన్ 94% పైకి స్థిరపరచండి.',
          civil: 'చివరి 20 సెకన్లు! 28-రోజుల క్యూబ్ లాగ్ చేసి సైట్ అనుమతి ఇవ్వండి.',
          mechanical: 'చివరి 20 సెకన్లు! థర్మల్ సేఫ్టీ లాక్ చేసి టాలరెన్స్ నిర్ధారించండి.',
          cybersecurity: 'చివరి 20 సెకన్లు! C2 ట్రాఫిక్ బ్లాక్ చేసి ఇన్సిడెంట్ క్లోజ్ చేయండి.',
          finance: 'చివరి 20 సెకన్లు! ఆడిట్ కమిటీ మెమోపై సంతకం చేసి క్లోజ్ చేయండి.',
          marketing: 'చివరి 20 సెకన్లు! గెలిచిన క్యాంపెయిన్ ఫన్నెల్‌కు బడ్జెట్ మార్చండి.',
          teacher: 'చివరి 20 సెకన్లు! ఎగ్జిట్ టికెట్ ద్వారా 85%+ అవగాహన నిర్ధారించండి.',
          architect: 'చివరి 20 సెకన్లు! ఫైర్ మెట్ల దారి & లూవర్స్ ఆమోదించండి.',
          entrepreneur: 'వేవ్ 3: డిమాండ్ పెరిగింది! క్యాష్ రన్‌వే కోల్పోకుండా నాణ్యత పెంచండి.',
          lawyer: 'చివరి 20 సెకన్లు! 12-నెలల ఫీజు క్యాప్ ఖరారు చేసి కేసు ముగించండి.',
        };
        speakCallout(isTe ? msgMapTe[careerId] : msgMapEn[careerId]);
      }

      if (careerId === 'doctor') {
        setMedSpo2((prev) => Math.round(prev + ((medStabilized ? 97 : 81) - prev) * 0.08));
        setMedBpm((prev) => Math.round(prev + ((medStabilized ? 82 : 134) - prev) * 0.08));
      } else if (careerId === 'entrepreneur') {
        const wave = rem > 40 ? 1 : rem > 20 ? 2 : 3;
        const unitCost = wave === 1 ? 28 : 22;
        const margin = bizPrice - unitCost;
        const demand = Math.max(
          10,
          (wave === 3 ? 95 : 65) + bizQuality * 0.35 + bizMarketing * 0.25 - (bizPrice - 45) * 1.1
        );
        const netProfit = Math.round((margin * demand) / 100 - bizMarketing * 0.45);
        setBizProfit(netProfit);
        setBizTrust((prev) =>
          Math.round(
            prev +
              (Math.min(99, Math.max(25, 45 + bizQuality * 0.55 - Math.max(0, bizPrice - 65) * 0.7)) - prev) * 0.12
          )
        );
        setBizRunway((prev) =>
          Math.max(2, Math.min(30, Number((prev + (netProfit > 0 ? 0.06 : -0.14)).toFixed(1))))
        );
      } else {
        setSystemStrain((prev) => {
          const target = Math.min(
            98,
            Math.max(
              22,
              40 + Math.abs(primarySlider - 68) * 0.9 + Math.abs(secondarySlider - 55) * 0.35 - stepsDone.length * 5
            )
          );
          return Math.round(prev + (target - prev) * 0.14);
        });
      }

      if (rem <= 0) {
        finishShift(0);
      }
    }, 100);

    return () => {
      window.clearInterval(interval);
      soundEngine.stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, careerId, isTe, primarySlider, secondarySlider, stepsDone.length, medStabilized, bizPrice, bizMarketing, bizQuality]);

  useEffect(() => {
    if (careerId !== 'doctor') return;
    const canvas = ecgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let x = 0;
    let animId = 0;

    ctx.fillStyle = '#050A14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 10, 20, 0.16)';
      ctx.fillRect(x, 0, 14, canvas.height);

      const mid = canvas.height / 2;
      const cycle = x % 68;
      let y = mid;
      if (cycle > 18 && cycle < 24) y = mid - 28;
      else if (cycle >= 24 && cycle < 29) y = mid + 18;
      else if (cycle >= 29 && cycle < 36) y = mid - 8;
      else y = mid + Math.sin(x * 0.12) * (medStabilized ? 2 : 5);

      ctx.strokeStyle = medStabilized ? '#10B981' : '#F43F5E';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.max(0, x - 3), mid);
      ctx.lineTo(x, y);
      ctx.stroke();

      x = (x + 3) % canvas.width;
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [careerId, medStabilized]);

  const finishShift = (timeBonusRemain: number) => {
    if (finished) return;
    setFinished(true);
    soundEngine.stopSpeech();
    soundEngine.playSuccess();

    let accuracy = 70;
    let composure = 75;
    let summary = '';

    if (careerId === 'doctor') {
      accuracy = Math.round(
        (selectedPatient === 'A' ? 40 : 15) + (medTestOrdered ? 30 : 0) + (medStabilized ? 30 : 0) - medMistakes * 12
      );
      composure = Math.round(Math.max(45, medSpo2 - 10 + timeBonusRemain * 0.4));
      summary = isTe
        ? `పేషెంట్ A కు ప్రాధాన్యత ఇచ్చి SpO2 ${medSpo2}%, HR ${medBpm} BPM వద్ద స్థిరపరిచారు.`
        : `Triaged Patient A priority, SpO2 stabilized at ${medSpo2}%, HR ${medBpm} BPM.`;
    } else if (careerId === 'entrepreneur') {
      accuracy = Math.round(Math.min(100, Math.max(35, 55 + bizProfit * 1.4 + (bizTrust - 60) * 0.6)));
      composure = Math.round(Math.min(100, Math.max(40, bizRunway * 4.5)));
      summary = isTe
        ? `3 మార్కెట్ అలలను తట్టుకుని ${bizRunway} నెలల రన్‌వే, ${bizTrust}% నమ్మకం, $${bizProfit}k నికర ఫలితం సాధించారు.`
        : `Survived 3 market waves with ${bizRunway}mo runway, ${bizTrust}% trust, $${bizProfit}k/mo net.`;
    } else {
      const ratio = stepsDone.length / 4;
      const wellTuned = primarySlider >= 55 && primarySlider <= 82;
      accuracy = Math.round(Math.max(35, ratio * 80 + (wellTuned ? 20 : 6) - mistakes * 11));
      composure = Math.round(Math.max(40, 100 - Math.max(0, systemStrain - 68) * 1.6 + timeBonusRemain * 0.35));
      summary = isTe
        ? `${stepsDone.length}/4 కీలక దశలను ${systemStrain}% రిస్క్/లోడ్‌తో పూర్తి చేశారు.`
        : `Completed ${stepsDone.length}/4 critical workflow stages cleanly with ${systemStrain}% load/risk.`;
    }

    accuracy = Math.max(25, Math.min(100, accuracy));
    composure = Math.max(30, Math.min(100, composure));
    const score = Math.round(accuracy * 0.58 + composure * 0.42);

    onComplete({
      careerId,
      score,
      accuracy,
      composure,
      completedAt: new Date().toISOString(),
      summary,
    });
  };

  const seqSpec = SEQUENCE_BY_CAREER[careerId];
  const handleStepClick = (nodeId: string) => {
    if (!seqSpec || stepsDone.includes(nodeId)) return;
    const expected = seqSpec.order[stepsDone.length];
    if (nodeId === expected) {
      soundEngine.playClick();
      const next = [...stepsDone, nodeId];
      setStepsDone(next);
      if (next.length === 4 && systemStrain <= 76) {
        finishShift(timeLeft);
      }
    } else {
      soundEngine.playAlert();
      setMistakes((m) => m + 1);
      setSystemStrain((s) => Math.min(100, s + 10));
      const expectedNode = seqSpec.nodes.find((n) => n.id === expected);
      const expectedLabel = isTe ? expectedNode?.labelTe ?? expected : expectedNode?.label ?? expected;
      speakCallout(
        isTe
          ? `క్రమం తప్పు! ముందుగా ${expectedLabel} పూర్తి చేయండి.`
          : `Priority order error! Complete ${expectedLabel} first.`
      );
    }
  };

  const urgent = timeLeft <= 15;

  const sliderLabels: Partial<
    Record<
      CareerId,
      {
        pLabel: string;
        pLabelTe: string;
        sLabel: string;
        sLabelTe: string;
        strainLabel: string;
        strainLabelTe: string;
        actionLabel: string;
        actionLabelTe: string;
        icon: React.ReactNode;
      }
    >
  > = {
    software: {
      pLabel: 'Canary Rollout Rate (Target: 60–80%)',
      pLabelTe: 'క్యానరీ రోల్‌అవుట్ రేట్ (లక్ష్యం: 60–80%)',
      sLabel: 'Worker Concurrency',
      sLabelTe: 'వర్కర్ కంకరెన్సీ',
      strainLabel: 'Cluster CPU Overload',
      strainLabelTe: 'క్లస్టర్ CPU లోడ్',
      actionLabel: 'Execute Production Cutover',
      actionLabelTe: 'ప్రొడక్షన్ కట్‌ఓవర్ పూర్తి చేయి',
      icon: <Cpu className="w-4 h-4 text-[#00F5D4]" />,
    },
    datascience: {
      pLabel: 'Classifier Threshold (Target: 62–78%)',
      pLabelTe: 'క్లాసిఫైయర్ థ్రెషోల్డ్ (లక్ష్యం: 62–78%)',
      sLabel: 'Feature Regularization',
      sLabelTe: 'ఫీచర్ రెగ్యులరైజేషన్',
      strainLabel: 'False-Positive / Leakage Risk',
      strainLabelTe: 'లీకేజ్ / తప్పు రిస్క్',
      actionLabel: 'Deploy Clean Churn Model',
      actionLabelTe: 'క్లీన్ చర్న్ మోడల్ డిప్లాయ్ చేయి',
      icon: <Database className="w-4 h-4 text-[#38BDF8]" />,
    },
    civil: {
      pLabel: 'Concrete Safety Reserve % (Target: 60–80%)',
      pLabelTe: 'కాంక్రీట్ సేఫ్టీ రిజర్వ్ % (లక్ష్యం: 60–80%)',
      sLabel: 'Curing Moisture Control',
      sLabelTe: 'క్యూరింగ్ తేమ నియంత్రణ',
      strainLabel: 'Structural Stress Load',
      strainLabelTe: 'స్ట్రక్చరల్ స్ట్రెస్ లోడ్',
      actionLabel: 'Sign Structural Pour Clearance',
      actionLabelTe: 'కాంక్రీట్ పోయడానికి అనుమతి ఇవ్వు',
      icon: <Building2 className="w-4 h-4 text-[#F59E0B]" />,
    },
    mechanical: {
      pLabel: 'Spindle Feed & Voltage Band (Target: 58–78%)',
      pLabelTe: 'స్పిండిల్ ఫీడ్ & వోల్టేజ్ (లక్ష్యం: 58–78%)',
      sLabel: 'Coolant Pressure %',
      sLabelTe: 'కూలెంట్ ప్రెజర్ %',
      strainLabel: 'Rig Thermal Load',
      strainLabelTe: 'రిగ్ థర్మల్ లోడ్',
      actionLabel: 'Lock Tolerance & Pass Test',
      actionLabelTe: 'టాలరెన్స్ లాక్ చేసి టెస్ట్ పాస్ చేయి',
      icon: <Wrench className="w-4 h-4 text-[#A855F7]" />,
    },
    cybersecurity: {
      pLabel: 'Firewall Rule Strictness (Target: 60–78%)',
      pLabelTe: 'ఫైర్‌వాల్ నియంత్రణ (లక్ష్యం: 60–78%)',
      sLabel: 'Token TTL Tightness',
      sLabelTe: 'టోకెన్ సెక్యూరిటీ %',
      strainLabel: 'Blast Radius / Outage Risk',
      strainLabelTe: 'అవుటేజ్ & దాడి రిస్క్',
      actionLabel: 'Seal Perimeter & Close Incident',
      actionLabelTe: 'పెరిమీటర్ లాక్ చేసి ఇన్సిడెంట్ ముగించు',
      icon: <ShieldAlert className="w-4 h-4 text-[#F43F5E]" />,
    },
    teacher: {
      pLabel: 'Lesson Pacing & Depth (Target: 58–76%)',
      pLabelTe: 'పాఠ్య వేగం & లోతు (లక్ష్యం: 58–76%)',
      sLabel: 'Active Student Participation %',
      sLabelTe: 'విద్యార్థుల భాగస్వామ్యం %',
      strainLabel: 'Class Confusion / Drift',
      strainLabelTe: 'క్లాస్ గందరగోళం',
      actionLabel: 'Complete Mastery Lesson',
      actionLabelTe: 'పాఠం విజయవంతంగా పూర్తి చేయి',
      icon: <BookOpen className="w-4 h-4 text-[#FBBF24]" />,
    },
    architect: {
      pLabel: 'Window Glazing vs Shading % (Target: 55–76%)',
      pLabelTe: 'కిటికీ గ్లేజింగ్ % (లక్ష్యం: 55–76%)',
      sLabel: 'Natural Ventilation Depth',
      sLabelTe: 'సహజ గాలి ప్రవాహం %',
      strainLabel: 'Solar Heat / Code Risk',
      strainLabelTe: 'సోలార్ వేడి / కోడ్ రిస్క్',
      actionLabel: 'Approve Blueprint Review',
      actionLabelTe: 'బ్లూప్రింట్ ఆమోదించు',
      icon: <Compass className="w-4 h-4 text-[#EC4899]" />,
    },
    lawyer: {
      pLabel: 'Liability Negotiation Posture (Target: 58–78%)',
      pLabelTe: 'చట్టపరమైన బేరసారాల స్థాయి (లక్ష్యం: 58–78%)',
      sLabel: 'Evidentiary Scrutiny',
      sLabelTe: 'సాక్ష్యాల పరిశీలన %',
      strainLabel: 'Client Exposure / Deal Stall',
      strainLabelTe: 'క్లయింట్ రిస్క్ / డీల్ ఆటంకం',
      actionLabel: 'Rest Case & Lock Contract',
      actionLabelTe: 'వాదన ముగించి కాంట్రాక్ట్ ఖరారు చేయి',
      icon: <Scale className="w-4 h-4 text-[#818CF8]" />,
    },
    ai_engineer: {
      pLabel: 'Context Grounding & Temperature Balance (Target: 58–78%)',
      pLabelTe: 'RAG గ్రౌండింగ్ & ఉష్ణోగ్రత సమతుల్యత (లక్ష్యం: 58–78%)',
      sLabel: 'Latency Budget Utilization %',
      sLabelTe: 'లేటెన్సీ బడ్జెట్ %',
      strainLabel: 'Hallucination & Latency Risk',
      strainLabelTe: 'హాలూసినేషన్ & ఆలస్య రిస్క్',
      actionLabel: 'Approve & Ship LLM Endpoint',
      actionLabelTe: 'LLM ఎండ్‌పాయింట్ రిలీజ్ చేయి',
      icon: <Sparkles className="w-4 h-4 text-[#06B6D4]" />,
    },
    uiux: {
      pLabel: 'Visual Hierarchy & Spacing Clarity (Target: 60–80%)',
      pLabelTe: 'విజువల్ క్లారిటీ & స్పేసింగ్ (లక్ష్యం: 60–80%)',
      sLabel: 'Accessibility Contrast Ratio %',
      sLabelTe: 'యాక్సెసిబిలిటీ కాంట్రాస్ట్ %',
      strainLabel: 'User Drop-Off & Friction Risk',
      strainLabelTe: 'యూజర్ డ్రాప్-ఆఫ్ రిస్క్',
      actionLabel: 'Lock Figma Spec & Dev Handoff',
      actionLabelTe: 'డిజైన్ స్పెక్ హ్యాండాఫ్ పూర్తి చేయి',
      icon: <Palette className="w-4 h-4 text-[#F472B6]" />,
    },
    finance: {
      pLabel: 'Capital Liquidity vs Yield Allocation (Target: 58–78%)',
      pLabelTe: 'లిక్విడిటీ & రాబడి సమతుల్యత (లక్ష్యం: 58–78%)',
      sLabel: 'Audit Sample Coverage %',
      sLabelTe: 'ఆడిట్ శాంపిల్ కవరేజ్ %',
      strainLabel: 'Audit Exception & Liquidity Risk',
      strainLabelTe: 'ఆడిట్ & లిక్విడిటీ రిస్క్',
      actionLabel: 'Sign Quarterly Close & Board Memo',
      actionLabelTe: 'క్వార్టర్లీ ఆడిట్ క్లోజ్ సంతకం చేయి',
      icon: <Landmark className="w-4 h-4 text-[#34D399]" />,
    },
    marketing: {
      pLabel: 'Retention vs Paid Acquisition Split (Target: 58–78%)',
      pLabelTe: 'రిటెన్షన్ vs పెయిడ్ గ్రోత్ బ్యాలెన్స్ (లక్ష్యం: 58–78%)',
      sLabel: 'Creative Refresh Velocity %',
      sLabelTe: 'క్రియేటివ్ అప్‌డేట్ వేగం %',
      strainLabel: 'Ad Fatigue & Burned CPA Risk',
      strainLabelTe: 'యాడ్ ఫ్యాటీగ్ & CPA రిస్క్',
      actionLabel: 'Publish Reallocated Growth Plan',
      actionLabelTe: 'కొత్త గ్రోత్ బడ్జెట్ ప్లాన్ పబ్లిష్ చేయి',
      icon: <Megaphone className="w-4 h-4 text-[#FB7185]" />,
    },
  };

  const activeLabels = sliderLabels[careerId];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-3 sm:p-5 overflow-y-auto custom-scroll">
      <div className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-[#080F22] p-5 sm:p-6 shadow-2xl space-y-5">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="space-y-1">
            <p className="text-xs font-semibold" style={{ color: district.color }}>
              {isTe ? '60 సెకన్ల వర్చువల్ షిఫ్ట్' : '60-Second Virtual Workday Shift'} · {isTe ? district.nameTe : district.shortName}
            </p>
            <h2 className="text-xl font-bold text-slate-50">
              {isTe ? district.shiftTitleTe : district.shiftTitleEn}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div
              className={`rounded-xl border px-4 py-2 text-center ${
                urgent ? 'border-rose-500 bg-rose-500/15 text-rose-300' : 'border-slate-700 bg-slate-900 text-slate-50'
              }`}
            >
              <span className="block text-[10px] text-slate-400">{isTe ? 'మిగిలిన సమయం' : 'TIME LEFT'}</span>
              <span className="font-mono text-2xl font-bold tabular-nums">{timeLeft.toFixed(1)}s</span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.stopSpeech();
                onAbort();
              }}
              aria-label="Exit shift"
              className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mentor Live Callout */}
        <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#050A16] p-3">
          <MentorFaceViewport avatarId={mentorId} lipSyncRef={lipSyncRef} expressionRef={exprRef} size="sm" />
          <div className="min-w-0">
            <p className="text-xs font-bold" style={{ color: mentor.accentColor }}>
              {mentor.name} · {isTe ? 'లైవ్ సూచనలు' : 'Live Comms'}
            </p>
            <p className="text-sm text-slate-200 mt-0.5 leading-snug">{callout}</p>
          </div>
        </div>

        {/* --- DOCTOR ER TRIAGE SHIFT --- */}
        {careerId === 'doctor' && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-5 rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
              <p className="text-xs font-semibold text-slate-200">
                {isTe ? '1. అత్యవసర పేషెంట్‌ను ఎంచుకోండి' : '1. Select Highest-Priority Patient'}
              </p>
              {[
                {
                  id: 'A' as const,
                  name: isTe ? 'కేస్ A · 58 ఏళ్ళ ఛాతీ నొప్పి' : 'Case A · 58yo Chest Pain',
                  vitals: `SpO2 ${medSpo2}% · HR ${medBpm}`,
                },
                {
                  id: 'B' as const,
                  name: isTe ? 'కేస్ B · మణికట్టు బెణుకు' : 'Case B · Wrist Sprain',
                  vitals: 'SpO2 98% · HR 82',
                },
                {
                  id: 'C' as const,
                  name: isTe ? 'కేస్ C · చిన్న గాయం' : 'Case C · Minor Cut',
                  vitals: 'SpO2 99% · HR 76',
                },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedPatient(p.id);
                    if (p.id !== 'A') {
                      setMedMistakes((m) => m + 1);
                      soundEngine.playAlert();
                      speakCallout(
                        isTe
                          ? 'ట్రయాజ్ హెచ్చరిక! కేస్ B/C స్థిరంగా ఉన్నారు—కేస్ A ఆక్సిజన్ పడిపోతోంది, వెంటనే A చూడండి!'
                          : 'Triage warning! Case B/C are stable—Case A is hypoxic and needs immediate priority!'
                      );
                    }
                  }}
                  className={`w-full p-3 rounded-xl border text-left cursor-pointer ${
                    selectedPatient === p.id
                      ? 'border-[#10B981] bg-emerald-500/15'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-100">{p.name}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">{p.vitals}</p>
                </button>
              ))}
            </div>

            <div className="sm:col-span-7 rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#10B981]" />
                  {isTe ? 'లైవ్ టెలిమెట్రీ · కేస్ A' : 'Live Telemetry · Case A'}
                </span>
                <span className="font-mono text-xs text-emerald-300">
                  SpO2 {medSpo2}% · {medBpm} BPM
                </span>
              </div>
              <canvas ref={ecgCanvasRef} width={440} height={86} className="w-full h-[86px] rounded-lg border border-slate-800" />

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (selectedPatient !== 'A') {
                      setMedMistakes((m) => m + 1);
                      soundEngine.playAlert();
                      speakCallout(isTe ? 'ముందుగా క్లిష్టమైన కేస్ A ఎంచుకోండి!' : 'Select Critical Case A first!');
                      return;
                    }
                    soundEngine.playClick();
                    setMedTestOrdered(true);
                  }}
                  className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                    medTestOrdered
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700 bg-slate-950 text-slate-100 hover:border-[#10B981]'
                  }`}
                >
                  {isTe ? '2. ECG + ట్రోపోనిన్ పరీక్ష చేయి' : '2. Order 12-Lead ECG + Troponin'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!medTestOrdered) {
                      setMedMistakes((m) => m + 1);
                      soundEngine.playAlert();
                      speakCallout(
                        isTe
                          ? 'చికిత్స ముందు ECG + ట్రోపోనిన్ నిర్ధారణ తప్పనిసరి!'
                          : 'Protocol breach! Run rapid ECG + Troponin diagnostic before treatment.'
                      );
                      return;
                    }
                    soundEngine.playSuccess();
                    setMedStabilized(true);
                    window.setTimeout(() => finishShift(timeLeft), 900);
                  }}
                  className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                    medStabilized
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-200'
                      : 'border-slate-700 bg-[#10B981] text-[#060B19] font-bold'
                  }`}
                >
                  {isTe ? '3. ఆక్సిజన్ ఇచ్చి స్థిరపరచు' : '3. Apply High-Flow O2 & Stabilize'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- ENTREPRENEUR 3-WAVE MARKET SHOCK SHIFT --- */}
        {careerId === 'entrepreneur' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <span className="text-[11px] text-slate-400">{isTe ? 'నగదు రన్‌వే' : 'Cash Runway'}</span>
                <p className="font-mono text-xl font-bold text-amber-400">{bizRunway} mo</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <span className="text-[11px] text-slate-400">{isTe ? 'నెలవారీ నికర P&L' : 'Monthly Net P&L'}</span>
                <p className={`font-mono text-xl font-bold ${bizProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {bizProfit >= 0 ? `+$${bizProfit}k` : `-$${Math.abs(bizProfit)}k`}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                <span className="text-[11px] text-slate-400">{isTe ? 'కస్టమర్ నమ్మకం' : 'Customer Trust'}</span>
                <p className="font-mono text-xl font-bold text-sky-300">{bizTrust}%</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
                <span className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4" />
                  {timeLeft > 40
                    ? isTe
                      ? 'వేవ్ 1/3: సప్లయర్ ఖర్చు +25% పెరిగింది'
                      : 'Wave 1/3: Supplier Cost Spike (+25% COGS)'
                    : timeLeft > 20
                    ? isTe
                      ? 'వేవ్ 2/3: పోటీదారు ధర -20% తగ్గించాడు'
                      : 'Wave 2/3: Competitor Price Drop (-20%)'
                    : isTe
                    ? 'వేవ్ 3/3: వైరల్ డిమాండ్ (+50% ట్రాఫిక్)'
                    : 'Wave 3/3: Viral Demand Surge (+50% Traffic)'}
                </span>
                <button
                  type="button"
                  onClick={() => finishShift(timeLeft)}
                  className="px-3 py-1.5 rounded-lg bg-[#FB923C] text-[#060B19] font-bold cursor-pointer"
                >
                  {isTe ? 'ఫోర్‌కాస్ట్ లాక్ చేయి' : 'Lock Quarterly Forecast'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{isTe ? 'యూనిట్ ధర' : 'Unit Price'}</span>
                    <span className="font-mono text-amber-300">${bizPrice}</span>
                  </div>
                  <input type="range" min={25} max={85} value={bizPrice} onChange={(e) => setBizPrice(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{isTe ? 'మార్కెటింగ్ ఖర్చు' : 'Marketing Spend'}</span>
                    <span className="font-mono text-sky-300">${bizMarketing}k</span>
                  </div>
                  <input type="range" min={5} max={75} value={bizMarketing} onChange={(e) => setBizMarketing(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{isTe ? 'ఉత్పత్తి నాణ్యత' : 'Product Quality'}</span>
                    <span className="font-mono text-emerald-300">{bizQuality}%</span>
                  </div>
                  <input type="range" min={30} max={95} value={bizQuality} onChange={(e) => setBizQuality(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- SEQUENCE + CALIBRATION SHIFTS --- */}
        {seqSpec && activeLabels && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
                <span className="flex items-center gap-1.5">
                  {activeLabels.icon}
                  {isTe ? 'కీలక చర్యలను క్రమంలో చేయండి (1 → 4)' : 'Execute Critical Actions in Order (1 → 4)'}
                </span>
                <span className="font-mono" style={{ color: district.color }}>
                  {stepsDone.length}/4 {isTe ? 'పూర్తి' : 'Verified'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {seqSpec.nodes.map((node) => {
                  const done = stepsDone.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => handleStepClick(node.id)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        done
                          ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                          : 'border-slate-700 bg-slate-950/70 text-slate-100 hover:border-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold">{isTe ? node.labelTe : node.label}</span>
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <span className="block text-[11px] font-mono text-slate-400 mt-1">
                        {done ? (isTe ? 'పూర్తయింది' : 'VERIFIED') : isTe ? node.subTe : node.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-200">{isTe ? activeLabels.strainLabelTe : activeLabels.strainLabel}</span>
                  <span className={`font-mono ${systemStrain > 76 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {systemStrain}%
                  </span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all ${systemStrain > 76 ? 'bg-rose-500' : ''}`}
                    style={{
                      width: `${systemStrain}%`,
                      backgroundColor: systemStrain > 76 ? undefined : district.color,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-200">{isTe ? activeLabels.pLabelTe : activeLabels.pLabel}</span>
                    <span className="font-mono text-sky-300">{primarySlider}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={98}
                    value={primarySlider}
                    onChange={(e) => setPrimarySlider(Number(e.target.value))}
                    className="w-full"
                    style={{ accentColor: district.color }}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-200">{isTe ? activeLabels.sLabelTe : activeLabels.sLabel}</span>
                    <span className="font-mono text-slate-300">{secondarySlider}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={95}
                    value={secondarySlider}
                    onChange={(e) => setSecondarySlider(Number(e.target.value))}
                    className="w-full"
                    style={{ accentColor: district.color }}
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={stepsDone.length < 4}
                onClick={() => finishShift(timeLeft)}
                className="w-full py-2.5 rounded-xl disabled:bg-slate-800 disabled:text-slate-500 text-[#060B19] text-xs font-bold cursor-pointer"
                style={{ backgroundColor: stepsDone.length < 4 ? undefined : district.color }}
              >
                {stepsDone.length < 4
                  ? isTe
                    ? 'ముందుగా మొత్తం 4 దశలు పూర్తి చేయండి'
                    : 'Complete All 4 Priority Steps First'
                  : isTe
                  ? activeLabels.actionLabelTe
                  : activeLabels.actionLabel}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
