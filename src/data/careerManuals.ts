import type { CareerId } from '../types/career';

export interface CareerManual {
  id: CareerId;
  headlineEn: string;
  headlineTe: string;
  overviewEn: string;
  overviewTe: string;
  workEnvironment: string;
  coreTools: string[];
  daySchedule: { time: string; activity: string; realityNote: string }[];
  roadmaps: {
    school: string[];
    college: string[];
    switcher: string[];
  };
  thrivesIf: string[];
  burnoutRisks: string[];
  progression: { level: string; years: string; band: string; focus: string }[];
  realityQuestions: string[];
}

export const CAREER_MANUALS: Record<CareerId, CareerManual> = {
  software: {
    id: 'software',
    headlineEn: 'Architecting Reliable Systems, Debugging Uncertainty & Shipping Daily',
    headlineTe: 'సాఫ్ట్‌వేర్ డెవలపర్: సిస్టమ్‌లను నిర్మించడం, బగ్స్ పరిష్కరించడం & ప్రొడక్షన్ డిప్లాయ్‌మెంట్',
    overviewEn:
      'Software engineering is roughly 30% writing greenfield code and 70% reading existing codebases, debugging production edge cases, designing data contracts, reviewing pull requests, and coordinating trade-offs across product and infrastructure.',
    overviewTe:
      'సాఫ్ట్‌వేర్ ఇంజనీరింగ్‌లో కేవలం 30% మాత్రమే కొత్త కోడ్ రాయడం ఉంటుంది—మిగిలిన 70% పాత కోడ్ అర్థం చేసుకోవడం, బగ్స్ వెతకడం, కోడ్ రివ్యూలు మరియు సిస్టమ్ స్కేలింగ్.',
    workEnvironment: 'Modern engineering floor · Dual monitors, IDE, CI/CD pipelines, incident war-rooms & sprint standups',
    coreTools: ['TypeScript / Python / Go', 'Git & Code Review', 'SQL / Postgres / Redis', 'Docker & Kubernetes', 'Telemetry & Tracing'],
    daySchedule: [
      { time: '09:30 AM', activity: 'PR Reviews & Error Log Triage', realityNote: 'Checking overnight CI failures, Sentry alerts, and teammate pull requests.' },
      { time: '10:30 AM', activity: '15-Minute Engineering Standup', realityNote: 'Aligning blockers with PMs, designers, and backend peers without wasting time.' },
      { time: '11:00 AM', activity: 'Deep Focus Architecture & Coding', realityNote: 'Writing API endpoints, state machines, and automated integration tests.' },
      { time: '02:30 PM', activity: 'Design Critique / Latency Debugging', realityNote: 'Profiling slow SQL queries or race conditions under real load.' },
      { time: '04:30 PM', activity: 'Canary Release & On-Call Handoff', realityNote: 'Deploying behind feature flags and watching p95 latency dashboards.' },
    ],
    roadmaps: {
      school: ['Build 3 small interactive web or Python projects from scratch', 'Learn how HTTP requests, APIs, and basic logic work', 'Practice breaking bugs down line-by-line instead of guessing'],
      college: ['Ship 2 deployed full-stack apps with real databases and tests', 'Read open-source repositories to practice navigating unfamiliar code', 'Complete summer internships focusing on production reliability'],
      switcher: ['Pair existing domain expertise with TypeScript, SQL, and REST APIs', 'Build portfolio tools solving real operational bottlenecks', 'Target Associate SDE, Solutions Engineering, or QA Automation roles'],
    },
    thrivesIf: ['You stay calm when code breaks with cryptic stack traces', 'You enjoy systematic detective work and continuous learning', 'You care about edge cases, tests, and clarity over flashy hacks'],
    burnoutRisks: ['Long screen-heavy debugging stretches and on-call pager stress', 'Rapidly shifting frameworks requiring constant upskilling', 'Ambiguous requirements from non-technical stakeholders'],
    progression: [
      { level: 'Junior / SDE-1', years: '0–2 yrs', band: '₹6–14 LPA · $80–125K', focus: 'Feature execution, unit tests, reading team patterns' },
      { level: 'Senior / SDE-2', years: '3–6 yrs', band: '₹18–38 LPA · $140–210K', focus: 'System ownership, latency reliability, mentoring juniors' },
      { level: 'Staff / Principal', years: '7+ yrs', band: '₹45–90+ LPA · $220–360K', focus: 'Cross-team architecture, business-critical tech bets' },
    ],
    realityQuestions: [
      'When your code fails for 45 minutes straight, do you feel curious or exhausted?',
      'Do you enjoy reading someone else’s messy system to fix one root cause?',
    ],
  },
  datascience: {
    id: 'datascience',
    headlineEn: 'Turning Noisy Messy Tables Into Leakage-Free Predictions & Decisions',
    headlineTe: 'డేటా సైంటిస్ట్: అస్తవ్యస్తమైన డేటాను శుభ్రం చేసి ఖచ్చితమైన మోడల్స్ & వ్యాపార నిర్ణయాలు ఇవ్వడం',
    overviewEn:
      'Real Data Science is 75% cleaning dirty nulls, catching data leakage, writing sharp SQL aggregations, and framing metrics stakeholders trust—and only 25% fitting models.',
    overviewTe:
      'డేటా సైన్స్ అంటే కేవలం AI మోడల్స్ ట్రైన్ చేయడం కాదు—75% సమయం డేటా క్లీనింగ్, SQL క్వెరీలు, లీకేజ్ తనిఖీలు మరియు మేనేజ్‌మెంట్‌కు అర్థమయ్యే రిపోర్ట్స్ ఇవ్వడమే.',
    workEnvironment: 'Analytics lab · Jupyter/Python notebooks, SQL warehouses, experiment dashboards & executive briefings',
    coreTools: ['Python (Pandas / Scikit-learn)', 'Advanced SQL & dbt', 'A/B Testing & Hypothesis Design', 'Feature Engineering', 'BI Storytelling'],
    daySchedule: [
      { time: '09:30 AM', activity: 'Pipeline Freshness & Null Audit', realityNote: 'Checking whether upstream tracking events broke or spiked overnight.' },
      { time: '11:00 AM', activity: 'Exploratory SQL & Cohort Slicing', realityNote: 'Separating real churn drivers from seasonal noise or outlier test accounts.' },
      { time: '01:30 PM', activity: 'Leakage Check & Validation Split', realityNote: 'Ensuring future timestamps never sneak into training features.' },
      { time: '03:30 PM', activity: 'Model Evaluation (Precision vs Recall)', realityNote: 'Choosing thresholds based on real cost of false positives vs missed cases.' },
      { time: '05:00 PM', activity: 'Stakeholder Decision Memo', realityNote: 'Translating F1/ROC numbers into a concrete product action plan.' },
    ],
    roadmaps: {
      school: ['Explore public CSV datasets in spreadsheets and basic Python', 'Master percentages, conditional probability, and spotting misleading charts', 'Ask "what caused this?" before trusting averages'],
      college: ['Master SQL joins/window functions alongside Python validation loops', 'Publish 2 end-to-end projects with explicit leakage checks and ROI notes', 'Target Data Analyst, BI, or Applied ML internships'],
      switcher: ['Leverage domain intuition (finance, ops, retail) as your analytics edge', 'Build clean SQL + Python case studies with clear business impact', 'Bridge via Analytics Engineer or Product Analyst roles'],
    },
    thrivesIf: ['You love finding hidden patterns and questioning suspiciously good numbers', 'You enjoy bridging statistical rigor with clear business storytelling', 'You are patient with messy, incomplete real-world records'],
    burnoutRisks: ['Leadership ignoring data when it contradicts their favorite opinion', 'Endless ad-hoc dashboard requests with dirty source schemas', 'Models drifting silently in production if unmonitored'],
    progression: [
      { level: 'Data Analyst / DS-1', years: '0–2 yrs', band: '₹6–13 LPA · $75–115K', focus: 'SQL instrumentation, experiment analysis, baseline models' },
      { level: 'Senior Data Scientist', years: '3–6 yrs', band: '₹18–36 LPA · $135–195K', focus: 'Causal inference, production ML, cross-org metrics' },
      { level: 'Principal / Head of DS', years: '7+ yrs', band: '₹42–85+ LPA · $210–330K', focus: 'Company-wide decision science & ML platform strategy' },
    ],
    realityQuestions: [
      'If a model shows 99% accuracy, is your first instinct to celebrate or suspect a bug?',
      'Do you enjoy writing 40 lines of SQL to verify one executive claim?',
    ],
  },
  doctor: {
    id: 'doctor',
    headlineEn: 'High-Trust Clinical Judgment, Emergency Stamina & Human Empathy',
    headlineTe: 'డాక్టర్: అత్యవసర పరిస్థితుల్లో ప్రశాంతత, ఖచ్చితమైన డయాగ్నోసిస్ & రోగులపై శ్రద్ధ',
    overviewEn:
      'Medicine blends sharp pattern recognition, strict safety checklists, clear communication with anxious families, and long clinical training years where composure under fatigue saves lives.',
    overviewTe:
      'వైద్య రంగం కేవలం మందులు రాయడం కాదు—సమయానికి సరైన డయాగ్నోసిస్, ఆపరేషన్ థియేటర్ జాగ్రత్తలు మరియు రోగుల కుటుంబాలతో మానవీయంగా మాట్లాడే నైపుణ్యం.',
    workEnvironment: 'Hospital wards · OPD consultation rooms, Emergency triage bay, Operation Theatre & diagnostic labs',
    coreTools: ['Clinical Triage Protocols', 'ABG / ECG / Imaging Interpretation', 'Sterile Surgical Checklists', 'EHR Documentation', 'Patient Counseling'],
    daySchedule: [
      { time: '07:30 AM', activity: 'Morning Ward Rounds & Handover', realityNote: 'Reviewing overnight vitals, lab shifts, and post-op recovery notes.' },
      { time: '09:30 AM', activity: 'OPD Clinics / Scheduled Procedures', realityNote: 'Listening closely to vague symptoms while ruling out red-flag mimics.' },
      { time: '01:00 PM', activity: 'Emergency / Operation Theatre Call', realityNote: 'Managing sudden bleeding, hypoxia, or airway crises with team discipline.' },
      { time: '04:00 PM', activity: 'Family Updates & Consent Talks', realityNote: 'Explaining complex risks honestly without panic or false guarantees.' },
      { time: '06:30 PM', activity: 'Case Audits & Night Call Coverage', realityNote: 'Completing medical records accurately so the next shift has zero blind spots.' },
    ],
    roadmaps: {
      school: ['Build deep mastery in Biology, Chemistry, and disciplined memory recall', 'Volunteer in first-aid camps to test comfort around clinical environments', 'Develop steady daily study endurance'],
      college: ['Treat clinical rotations and triage observation seriously from day one', 'Practice structured differential diagnosis and calm bedside empathy', 'Compare surgical vs outpatient specialties before residency'],
      switcher: ['Verify multi-year medical licensure timelines realistically', 'Explore Nursing, Physician Associate, Healthcare Ops, or Clinical Research', 'Shadow active hospital teams before making major academic commitments'],
    },
    thrivesIf: ['You feel energized helping vulnerable people in tangible moments', 'You can remain decisive and methodical when alarms ring', 'You welcome lifelong structured medical study'],
    burnoutRisks: ['Long irregular shifts, night calls, and heavy charting load', 'Emotional weight of critical outcomes and anxious families', '8–12 years of training before independent senior practice'],
    progression: [
      { level: 'Intern / Junior Resident', years: 'Year 1–3', band: '₹7–14 LPA · $65–85K', focus: 'Ward triage, acute stabilization, supervised procedures' },
      { level: 'Attending / Specialist', years: '4–8 yrs', band: '₹20–45 LPA · $210–350K', focus: 'Independent clinic/OR leadership, complex referrals' },
      { level: 'Senior Consultant / Chief', years: '10+ yrs', band: '₹50–120+ LPA · $350–550K+', focus: 'Specialty department direction & complex surgical cases' },
    ],
    realityQuestions: [
      'Are you comfortable making high-stakes calls while sleep-deprived or under family stress?',
      'Do you still want this path knowing 8+ years of rigorous clinical study come first?',
    ],
  },
  civil: {
    id: 'civil',
    headlineEn: 'Turning Structural Calculations Into Bridges, Towers & Safe Cities',
    headlineTe: 'సివిల్ ఇంజనీర్: బలమైన నిర్మాణ డిజైన్, ఫీల్డ్ సైట్ తనిఖీలు & ప్రజా భద్రత',
    overviewEn:
      'Civil engineers hold physical responsibility for public safety: splitting time between structural modeling software in the office and muddy active construction sites verifying concrete slump, rebar spacing, and soil compaction.',
    overviewTe:
      'సివిల్ ఇంజనీర్ అంటే కేవలం ఆఫీసులో డ్రాయింగ్ వేయడం కాదు—నిర్మాణ సైట్‌లో కాంక్రీటు, స్టీల్ బార్స్ మరియు భూమి బలాన్ని ప్రత్యక్షంగా తనిఖీ చేయడం.',
    workEnvironment: 'Hybrid field & office · Construction sites, survey setups, CAD/BIM desks & materials testing labs',
    coreTools: ['AutoCAD & Revit BIM', 'STAAD.Pro / ETABS', 'IS-456 / Eurocode Standards', 'Slump & Cube Crush Testing', 'BOQ & Site Scheduling'],
    daySchedule: [
      { time: '08:00 AM', activity: 'Site Safety Walk & Rebar Inspection', realityNote: 'Checking bar spacing, cover blocks, and formwork bracing before concrete pours.' },
      { time: '10:30 AM', activity: 'Contractor Coordination & RFIs', realityNote: 'Resolving blueprint clashes between plumbing, MEP ducts, and beams.' },
      { time: '01:30 PM', activity: 'Load & Deflection Calculations', realityNote: 'Verifying wind, seismic, and slab bending safety factors in ETABS.' },
      { time: '03:30 PM', activity: 'Concrete Batch & Lab Cube Review', realityNote: 'Rejecting watered-down batches on the spot when slump fails.' },
      { time: '05:30 PM', activity: 'Progress Billing & Next-Day Pour Plan', realityNote: 'Signing quantity sheets and scheduling crane/material deliveries.' },
    ],
    roadmaps: {
      school: ['Master Physics mechanics (forces, equilibrium, moments, friction)', 'Sketch bridges, trusses, and retaining walls you see outdoors', 'Try basic 3D CAD or SketchUp modeling'],
      college: ['Learn AutoCAD + STAAD.Pro/ETABS alongside soil mechanics labs', 'Spend holidays shadowing real site engineers during foundation pours', 'Understand estimation, tender BOQs, and building safety codes'],
      switcher: ['Bridge via Construction Project Management, BIM Modeling, or Planning', 'Learn Primavera/MS Project scheduling and quality control checklists', 'Pair prior logistics/ops experience with infrastructure certifications'],
    },
    thrivesIf: ['You love seeing physical buildings and bridges stand for decades', 'You enjoy talking directly with contractors as much as running calculations', 'You refuse to cut safety corners even under tight deadlines'],
    burnoutRisks: ['Heat, dust, noise, and early morning site schedules', 'Contractor disputes over rework costs and schedule delays', 'Tight legal liability if structural checks are rushed'],
    progression: [
      { level: 'Site / Junior Structural Eng', years: '0–3 yrs', band: '₹4.5–9 LPA · $70–92K', focus: 'Drawings, BOQ quantities, daily QA site checks' },
      { level: 'Project / Senior Structural Lead', years: '4–8 yrs', band: '₹12–26 LPA · $100–145K', focus: 'Multi-acre execution, structural sign-offs, vendor contracts' },
      { level: 'Chief Engineer / Director', years: '10+ yrs', band: '₹30–65+ LPA · $150–230K', focus: 'Mega-infrastructure tenders, multi-site governance' },
    ],
    realityQuestions: [
      'Would you enjoy standing in an active dusty construction zone checking steel reinforcement at 8 AM?',
      'Are you confident saying NO to a contractor rushing a concrete pour?',
    ],
  },
  mechanical: {
    id: 'mechanical',
    headlineEn: 'Designing Mechanisms, Tolerances & Machines That Survive Reality',
    headlineTe: 'మెకానికల్ ఇంజనీర్: CAD డిజైన్, థర్మల్/స్ట్రెస్ టెస్టింగ్ & ఫ్యాక్టరీ మాన్యుఫ్యాక్చరింగ్',
    overviewEn:
      'Mechanical engineering turns physics equations into physical hardware—balancing weight, thermal dissipation, CNC tolerances, fatigue life, and factory manufacturability.',
    overviewTe:
      'మెకానికల్ ఇంజనీర్ అంటే కేవలం ఆటోమొబైల్స్ చూడటం కాదు—వేడి, లోడ్, మెటీరియల్ ఫెటీగ్ మరియు ఫ్యాక్టరీలో భాగాలు ఖచ్చితంగా తయారయ్యేలా డిజైన్ చేయడం.',
    workEnvironment: 'Manufacturing plant & test lab · CNC bays, CAD workstations, dynamometers & vibration rigs',
    coreTools: ['SolidWorks / Fusion 360 / Creo', 'ANSYS FEA & Thermal Sim', 'GD&T Tolerances', 'DFM / Assembly Fixtures', 'Oscilloscopes & Load Cells'],
    daySchedule: [
      { time: '09:00 AM', activity: 'Prototype Failure Teardown', realityNote: 'Inspecting worn bearings, snapped shafts, or thermal warping from overnight runs.' },
      { time: '10:45 AM', activity: '3D CAD Assembly & Tolerance Stack', realityNote: 'Checking whether ±0.05mm machining variance jams moving linkages.' },
      { time: '01:30 PM', activity: 'Shop Floor Machinist Review', realityNote: 'Simplifying pocket radii so CNC parts cost 40% less to produce.' },
      { time: '03:30 PM', activity: 'Stress / Vibration Rig Testing', realityNote: 'Measuring real torque curves vs theoretical textbook specs.' },
      { time: '05:15 PM', activity: 'BOM Revision & Supplier Sign-Off', realityNote: 'Updating drawings and releasing engineering change orders cleanly.' },
    ],
    roadmaps: {
      school: ['Take broken fans, bicycles, or gearboxes apart and sketch how forces flow', 'Focus on Physics (Newtonian mechanics, heat transfer, torque)', 'Build small Arduino motor or sensor rigs'],
      college: ['Master SolidWorks/Fusion 360 plus practical GD&T tolerancing', 'Join Formula SAE, robotics, or aero teams to build physical hardware', 'Learn machining constraints directly from workshop technicians'],
      switcher: ['Transition into CAD Detailing, Manufacturing Quality, or Automation Ops', 'Build documented hardware prototypes showing CAD-to-part testing', 'Target Robotics Maintenance, EV Battery/Thermal Ops, or Industrial PM'],
    },
    thrivesIf: ['You get excited holding a physical part you modeled on screen', 'You enjoy troubleshooting friction, heat, vibration, and real-world wear', 'You respect shop-floor craft and precise measurement'],
    burnoutRisks: ['Physical tooling bugs taking weeks to re-machine compared to software', 'Strict cost pressures from mass-manufacturing targets', 'Noisy factory environments during line ramp-ups'],
    progression: [
      { level: 'Design / Manufacturing Eng', years: '0–3 yrs', band: '₹5–10 LPA · $75–100K', focus: 'CAD detailing, test fixtures, tolerance analysis' },
      { level: 'Senior / Lead Hardware Eng', years: '4–8 yrs', band: '₹14–30 LPA · $115–160K', focus: 'Subsystem architecture, vendor tooling, DFMEA sign-off' },
      { level: 'Principal Mech / R&D Head', years: '10+ yrs', band: '₹32–70+ LPA · $165–240K', focus: 'Next-gen robotics, EV, or aerospace hardware platforms' },
    ],
    realityQuestions: [
      'When a prototype snaps during testing, do you enjoy diagnosing why the stress concentrated there?',
      'Are you patient with multi-week hardware iteration cycles?',
    ],
  },
  cybersecurity: {
    id: 'cybersecurity',
    headlineEn: 'Defending Networks at 2 AM, Hunting Threats & Containing Breaches',
    headlineTe: 'సైబర్ సెక్యూరిటీ అనలిస్ట్: హ్యాకింగ్ దాడులను గుర్తించడం, లాగ్స్ విశ్లేషించడం & సిస్టమ్ రక్షణ',
    overviewEn:
      'Cybersecurity is 90% careful log correlation, IAM hygiene, vulnerability patching, and calm incident containment—and 10% high-adrenaline breach response when an attacker probes your perimeter.',
    overviewTe:
      'సైబర్ సెక్యూరిటీ అంటే సినిమాల్లో లాగా వేగంగా టైప్ చేయడం కాదు—90% నెట్‌వర్క్ లాగ్స్, పర్మిషన్లు సరిచేయడం మరియు దాడి జరిగినప్పుడు నిమిషాల్లో నష్టాన్ని ఆపడం.',
    workEnvironment: 'Security Operations Center (SOC) · SIEM alert walls, terminal windows, packet logs & incident playbooks',
    coreTools: ['Linux / Bash / Python', 'SIEM (Splunk / Sentinel)', 'Wireshark & TCP/IP', 'Cloud IAM & Zero-Trust', 'MITRE ATT&CK & OWASP'],
    daySchedule: [
      { time: '09:00 AM', activity: 'SOC Shift Handover & Alert Triage', realityNote: 'Filtering 300 noisy false positives to catch the 1 real credential abuse.' },
      { time: '11:00 AM', activity: 'Threat Hunting & Log Correlation', realityNote: 'Tracing suspicious PowerShell scripts or unusual outbound DNS beacons.' },
      { time: '01:30 PM', activity: 'Cloud IAM & AppSec Review', realityNote: 'Locking down over-permissive S3 buckets and validating SQLi/XSS patches.' },
      { time: '03:30 PM', activity: 'Phishing & Endpoint Containment Drill', realityNote: 'Isolating compromised laptops and rotating leaked API tokens.' },
      { time: '05:00 PM', activity: 'Post-Incident Report & Rule Tuning', realityNote: 'Writing detection rules so the same attack pattern triggers immediately next time.' },
    ],
    roadmaps: {
      school: ['Learn Linux command line, DNS, HTTP, and how operating systems boot', 'Solve beginner legal CTF challenges (TryHackMe / PicoCTF)', 'Practice password and phishing defense discipline'],
      college: ['Set up a home SIEM lab and analyze real Wireshark packet captures', 'Master OWASP Top 10 fixes and AWS/GCP IAM least-privilege policies', 'Earn foundational practical certs + document incident playbooks'],
      switcher: ['Pivot from IT Support, SysAdmin, Networking, or Backend Dev into SecOps', 'Learn log analysis and cloud security posture tools', 'Target SOC Tier-1, GRC, or Cloud Security Analyst paths'],
    },
    thrivesIf: ['You think adversarially—always asking "how could someone abuse this?"', 'You love reading raw network logs and connecting faint clues', 'You keep a cool head during active incident escalations'],
    burnoutRisks: ['Alert fatigue from high volumes of noisy false alarms', '24/7 rotational SOC shifts during critical outbreaks', 'Convincing fast-moving product teams to slow down for security fixes'],
    progression: [
      { level: 'SOC Analyst / SecOps-1', years: '0–2 yrs', band: '₹6–13 LPA · $78–110K', focus: 'Alert triage, containment playbooks, endpoint hygiene' },
      { level: 'Senior Security / AppSec Eng', years: '3–6 yrs', band: '₹18–36 LPA · $135–190K', focus: 'Threat hunting, pentesting, cloud zero-trust design' },
      { level: 'Principal / CISO Track', years: '8+ yrs', band: '₹45–95+ LPA · $210–350K', focus: 'Enterprise resilience, incident governance & board risk' },
    ],
    realityQuestions: [
      'Do you enjoy sifting through hundreds of quiet log lines to find one subtle anomaly?',
      'Can you stay sharp and procedural when an incident alert hits outside business hours?',
    ],
  },
  teacher: {
    id: 'teacher',
    headlineEn: 'Designing Clear Lessons, Reading the Room & Unlocking Student Confidence',
    headlineTe: 'టీచర్: క్లాస్‌రూమ్ బోధన, విద్యార్థుల సందేహాలను తీర్చడం & నేర్చుకునే ఉత్సాహం నింపడం',
    overviewEn:
      'Great teaching is live cognitive engineering: breaking abstract ideas into relatable visuals, noticing the exact second half the room gets lost, balancing shy vs loud students, and inspiring resilience.',
    overviewTe:
      'గొప్ప టీచింగ్ అంటే కేవలం పాఠం చదవడం కాదు—పిల్లల ఆలోచనకు తగ్గట్టు ఉదాహరణలు మార్చడం, సందేహాలను ప్రేమగా తీర్చడం మరియు ఆత్మవిశ్వాసం పెంచడం.',
    workEnvironment: 'Classroom & staff studio · Chalkboards, interactive labs, small-group tables & curriculum rubrics',
    coreTools: ['Formative Checks & Exit Tickets', 'Visual Concept Mapping', 'Differentiated Pacing', 'Classroom Empathy', 'EdTech & Lab Demos'],
    daySchedule: [
      { time: '08:15 AM', activity: 'Lesson Hook & Material Prep', realityNote: 'Setting up simple physical/visual props before students walk in.' },
      { time: '09:00 AM', activity: 'Interactive Instruction Blocks', realityNote: 'Teaching 10 minutes, then testing understanding with real questions.' },
      { time: '11:30 AM', activity: '1-on-1 Doubt Clearing & Scaffolding', realityNote: 'Helping struggling learners without embarrassing them in front of peers.' },
      { time: '02:00 PM', activity: 'Grading & Misconception Spotting', realityNote: 'Identifying which concept 40% of the class misunderstood so tomorrow fixes it.' },
      { time: '04:00 PM', activity: 'Parent / Mentor Sync & Next Plan', realityNote: 'Collaborating on student confidence, attendance, and curiosity.' },
    ],
    roadmaps: {
      school: ['Practice explaining tough math or science topics simply to younger students', 'Notice why certain explanations click immediately while others confuse', 'Build comfort speaking warmly in front of groups'],
      college: ['Lead peer study circles, coding/science workshops, or tutoring labs', 'Study pedagogy, formative assessment, and active learning methods', 'Complete teaching practicums or EdTech curriculum fellowships'],
      switcher: ['Try corporate L&D training, bootcamp instruction, or subject mentoring first', 'Check regional teaching credentials (B.Ed / licensure) early', 'Build a crisp portfolio of interactive visual lesson modules'],
    },
    thrivesIf: ['Seeing a confused student suddenly say "Oh, I get it now!" lights you up', 'You possess deep patience and creative adaptability on your feet', 'You care deeply about human growth beyond test scores'],
    burnoutRisks: ['Grading, admin paperwork, and preparing lessons after school hours', 'Managing diverse learning speeds and classroom distractions simultaneously', 'Compensation ceiling in traditional schools unless stepping into leadership/EdTech'],
    progression: [
      { level: 'Classroom Educator / Fellow', years: '0–3 yrs', band: '₹4–9 LPA · $50–70K', focus: 'Lesson execution, classroom culture, formative mastery' },
      { level: 'Lead Educator / Dept Head', years: '4–8 yrs', band: '₹10–20 LPA · $72–105K', focus: 'Curriculum architecture, coaching new teachers' },
      { level: 'Principal / Curriculum Director', years: '9+ yrs', band: '₹22–45+ LPA · $110–175K', focus: 'School/EdTech academic strategy & faculty excellence' },
    ],
    realityQuestions: [
      'If you have to explain the same concept 4 different ways to one student, do you feel patient or frustrated?',
      'Does standing up and holding a classroom’s energy give you momentum?',
    ],
  },
  architect: {
    id: 'architect',
    headlineEn: 'Balancing Human Light, Spatial Flow, Building Codes & Structural Budgets',
    headlineTe: 'ఆర్కిటెక్ట్: అందమైన & పర్యావరణ హితమైన 3D డిజైన్లు, లైటింగ్ & నిర్మాణ కోడ్స్ సమన్వయం',
    overviewEn:
      'Architecture is far more than pretty renders: it is choreographing how sunlight, air, wheelchairs, fire exits, acoustic walls, and structural columns harmonize inside strict municipal codes and client budgets.',
    overviewTe:
      'ఆర్కిటెక్ట్ అంటే కేవలం బ్యూటిఫుల్ 3D బొమ్మలు గీయడం కాదు—సహజ గాలి, సూర్యరశ్మి, ఫైర్ సేఫ్టీ మరియు ఖర్చు నియంత్రణ అన్నీ కలిపి డిజైన్ చేయడం.',
    workEnvironment: 'Design studio & build sites · 3D BIM stations, physical scale models, material boards & site walks',
    coreTools: ['Revit BIM & Rhino / Grasshopper', 'Solar & Daylight Simulation', 'Fire / Egress Building Codes', 'Material Specifying', 'Construction Administration'],
    daySchedule: [
      { time: '09:30 AM', activity: 'Spatial Massing & Daylight Studies', realityNote: 'Testing sun angles and shading louvers so glass facades do not overheat.' },
      { time: '11:30 AM', activity: 'Structural & MEP Coordination', realityNote: 'Adjusting ceiling depths and core shafts with civil & HVAC engineers.' },
      { time: '02:00 PM', activity: 'Client Design Critique & Budget Check', realityNote: 'Defending functional circulation when clients request impractical swaps.' },
      { time: '04:00 PM', activity: 'Code Compliance & Stair Egress Audit', realityNote: 'Verifying corridor widths, ADA ramps, and fire-rated partitions.' },
      { time: '05:30 PM', activity: 'Site Walkthrough / Material Samples', realityNote: 'Inspecting stone finishes, joinery mockups, and lighting warmth on site.' },
    ],
    roadmaps: {
      school: ['Sketch local spaces noting light, human movement, and scale', 'Study geometry, climate orientation, and sustainable materials', 'Build simple massing studies in Blender or SketchUp'],
      college: ['Combine bold studio concepts with strict Revit BIM & egress code fluency', 'Build physical models alongside daylight/energy analyses', 'Intern at practices handling active construction administration'],
      switcher: ['Target Interior Spatial Design, BIM Management, or 3D Visualization', 'Check B.Arch/M.Arch accreditation rules if seeking legal stamp authority', 'Assemble a focused 4-project portfolio showing problem -> spatial solution'],
    },
    thrivesIf: ['You notice how room proportions, natural light, and materials make people feel', 'You enjoy solving 3D spatial puzzles under tight code and cost constraints', 'You handle studio critiques calmly and refine iteratively'],
    burnoutRisks: ['Long studio hours during competition and tender deadlines', 'Clients trimming bold design features for budget cuts', 'Slow entry pay growth early in architectural apprenticeships'],
    progression: [
      { level: 'Junior Architect / Designer', years: '0–3 yrs', band: '₹4.5–9 LPA · $60–82K', focus: 'BIM drafting, detailing, municipal submission sets' },
      { level: 'Project Architect', years: '4–8 yrs', band: '₹12–24 LPA · $88–130K', focus: 'Client leadership, consultant coordination, site execution' },
      { level: 'Principal / Studio Partner', years: '10+ yrs', band: '₹28–70+ LPA · $140–250K+', focus: 'Signature commissions, studio vision & business growth' },
    ],
    realityQuestions: [
      'When a client says "cut 20% of the budget tomorrow", can you preserve the spatial soul without bitterness?',
      'Do you love technical floor plans and fire codes as much as 3D aesthetics?',
    ],
  },
  entrepreneur: {
    id: 'entrepreneur',
    headlineEn: 'Finding Real Pain, Guarding Cash Runway & Shipping Under Uncertainty',
    headlineTe: 'ఎంటర్‌ప్రెన్యూర్: కస్టమర్ సమస్యను గుర్తించడం, నగదు నిల్వ కాపాడటం & జట్టును నడపడం',
    overviewEn:
      'Entrepreneurship is rarely glamorous keynote speeches: it is talking to reluctant buyers, debugging why users churned, managing payroll runway, fixing broken operations yourself, and owning every hard call.',
    overviewTe:
      'స్టార్టప్ నడపడం అంటే కేవలం ఫండింగ్ తెచ్చుకోవడం కాదు—రోజూ కస్టమర్లతో మాట్లాడటం, ఖర్చులు నియంత్రించడం మరియు ప్రతి సమస్యకు బాధ్యత వహించడం.',
    workEnvironment: 'Startup floor · Whiteboard war-rooms, user interview calls, unit-economics sheets & product sprints',
    coreTools: ['Unit Economics (CAC / LTV)', 'Customer Discovery Interviews', 'MVP Shipping & Distribution', 'Cash Runway Modeling', 'Hiring & Sales'],
    daySchedule: [
      { time: '09:00 AM', activity: 'Cash Burn & Funnel Metric Check', realityNote: 'Watching activation drop-offs, churned accounts, and remaining runway months.' },
      { time: '10:30 AM', activity: '5 Raw Customer / Sales Calls', realityNote: 'Hearing why prospects refused to pay—and fixing the real objection.' },
      { time: '01:30 PM', activity: 'Product Scope Cut & Sprint Push', realityNote: 'Killing distracting nice-to-haves so the 1 core workflow ships this week.' },
      { time: '03:30 PM', activity: 'Ops Firefighting & Partner Deals', realityNote: 'Unblocking vendor delays, legal contracts, or angry enterprise tickets.' },
      { time: '05:30 PM', activity: 'Investor / Team Weekly Narrative', realityNote: 'Reporting honest numbers—both wins and misses—with clear next experiments.' },
    ],
    roadmaps: {
      school: ['Run a small club store, event budget, or weekend micro-service', 'Talk to 10 real buyers before designing anything', 'Learn profit margins vs vanity revenue early'],
      college: ['Get 5 real strangers to pay for something you built before raising money', 'Work inside an early-stage startup (growth/ops/product) to see the chaos', 'Master CAC, LTV, payback period, and distribution channels'],
      switcher: ['Validate paying customer demand nights/weekends before quitting salary', 'Build 9–12 months of personal cash runway', 'Gain operational leverage via Product Management or RevOps'],
    },
    thrivesIf: ['Uncertainty energizes you instead of paralyzing you', 'You love hearing blunt rejection from customers because it reveals the truth', 'You happily switch from sales call to spreadsheet to customer support in 10 minutes'],
    burnoutRisks: ['Financial stress, payroll anxiety, and zero guaranteed playbook', 'Emotional whiplash between great days and brutal rejections', 'High failure rate if chasing hype instead of real customer pain'],
    progression: [
      { level: 'Early Builder / Operator', years: 'Year 0–2', band: 'Variable / Equity-heavy', focus: 'Problem discovery, first paying users, survival' },
      { level: 'Seed / Series A Founder', years: '2–5 yrs', band: 'Market salary + Equity', focus: 'Repeatable sales engine, hiring A-players, unit economics' },
      { level: 'Scale CEO / Multi-Exit', years: '6+ yrs', band: 'Equity upside & scale comp', focus: 'Category leadership, capital allocation & org culture' },
    ],
    realityQuestions: [
      'Can you pitch 20 strangers in a row, hear 18 say "no", and still improve for call #21?',
      'Are you building to solve an urgent user pain, or just chasing founder status?',
    ],
  },
  lawyer: {
    id: 'lawyer',
    headlineEn: 'Precision Reading, Statutory Strategy & Persuasive Oral Advocacy',
    headlineTe: 'లాయర్: చట్టపరమైన పరిశోధన, సాక్ష్యాల విశ్లేషణ & కోర్టులో స్పష్టమైన వాదన',
    overviewEn:
      'Law demands surgical attention to wording: 80% of winning a case or closing a contract happens in quiet hours reading dense precedents, spotting one fatal clause, and structuring ironclad logic before stepping into court.',
    overviewTe:
      'లాయర్ పనిలో 80% నిశ్శబ్దంగా కేస్ ఫైళ్లు, చట్ట నిబంధనలు చదివి బలమైన వాదన తయారు చేయడమే—మిగిలిన 20% కోర్టులో ఆత్మవిశ్వాసంతో వాదించడం.',
    workEnvironment: 'Law chambers & courtrooms · Case libraries, contract redlines, client intake rooms & judge benches',
    coreTools: ['IRAC Legal Reasoning', 'Statutory & Case Law Databases', 'Contract Redlining', 'Evidence & Cross-Examination', 'Written Brief Precision'],
    daySchedule: [
      { time: '09:00 AM', activity: 'Morning Cause List & Brief Review', realityNote: 'Double-checking citations, exhibit page numbers, and relief prayers before court.' },
      { time: '10:30 AM', activity: 'Courtroom Oral Submissions', realityNote: 'Answering sharp judge interruptions in 30 seconds without losing your core issue.' },
      { time: '01:30 PM', activity: 'Client Counseling & Fact Extraction', realityNote: 'Asking tough questions so hidden client contradictions never ambush you later.' },
      { time: '03:30 PM', activity: 'Contract / Plaint Drafting', realityNote: 'Closing liability loopholes, indemnity caps, and jurisdiction ambiguities.' },
      { time: '05:30 PM', activity: 'Precedent Research for Tomorrow', realityNote: 'Reading appellate judgments line-by-line to distinguish unfavorable rulings.' },
    ],
    roadmaps: {
      school: ['Read dense editorials quickly and summarize Facts, Issue, Rule, Conclusion', 'Join debate or mock parliament to practice calm rebuttal', 'Sharpen clear, exact written grammar'],
      college: ['Participate in moot courts, legal aid clinics, and contract drafting labs', 'Intern across both litigation chambers and corporate law desks', 'Master statutory interpretation instead of memorizing quotes blindly'],
      switcher: ['Explore Compliance, Privacy, Contract Management, or Policy Advisory first', 'Verify national bar / LLB degree prerequisites before targeting litigation', 'Leverage industry expertise (tech, finance, healthcare) as legal niche'],
    },
    thrivesIf: ['You spot subtle ambiguity in a sentence that everyone else skimmed past', 'You enjoy structured logical debate backed by evidence', 'You respect deadlines, ethics, and high-stakes client trust'],
    burnoutRisks: ['Heavy reading volumes and tight filing deadlines', 'Long slow court timelines and adversarial negotiations', 'Steep early-year grind in litigation chambers before independent billing'],
    progression: [
      { level: 'Junior Associate / Counsel', years: '0–3 yrs', band: '₹5–15 LPA · $75–160K', focus: 'Research, pleadings, due diligence, court filings' },
      { level: 'Senior Associate / Counsel', years: '4–8 yrs', band: '₹18–42 LPA · $170–290K', focus: 'Lead arguments, deal negotiation, client advisory' },
      { level: 'Partner / Senior Advocate', years: '9+ yrs', band: '₹55–150+ LPA · $320K–1M+', focus: 'High-stakes trials, M&A strategy, practice leadership' },
    ],
    realityQuestions: [
      'Can you stay deeply engaged reading 60 pages of dense documents to uncover one critical inconsistency?',
      'When a judge interrupts your prepared speech sharply, do you freeze or pivot smoothly?',
    ],
  },
  ai_engineer: {
    id: 'ai_engineer',
    headlineEn: 'Architecting Grounded LLM Systems, Evals & Fast AI Products',
    headlineTe: 'AI ఇంజనీర్: నమ్మకమైన RAG సిస్టమ్స్, ఎవాల్యుయేషన్లు & తక్కువ లేటెన్సీ AI యాప్స్',
    overviewEn:
      'Production AI engineering is 20% writing prompts and 80% building retrieval pipelines, automated evaluation datasets, latency caching, cost budgets, and deterministic fallbacks when models hallucinate.',
    overviewTe:
      'నిజమైన AI ఇంజనీరింగ్‌లో కేవలం 20% మాత్రమే ప్రాంప్టింగ్ ఉంటుంది—మిగిలిన 80% RAG పైప్‌లైన్లు, ఎవాల్యుయేషన్ టెస్టులు, వేగం & భద్రతా నియంత్రణ.',
    workEnvironment: 'AI Systems Studio · GPU cluster telemetry, eval regression dashboards, vector indexers & API consoles',
    coreTools: ['@google/genai SDK', 'Python / TypeScript', 'Vector Databases', 'Eval Harnesses', 'Redis & Streaming APIs'],
    daySchedule: [
      { time: '09:30 AM', activity: 'Nightly Eval Regression Audit', realityNote: 'Inspecting which user queries triggered hallucinations or schema breaks.' },
      { time: '11:00 AM', activity: 'RAG Chunking & Reranker Tuning', realityNote: 'Improving top-k document recall so answers cite verified facts.' },
      { time: '02:00 PM', activity: 'Latency & Token Cost Optimization', realityNote: 'Cutting p95 response delay with streaming and semantic caching.' },
      { time: '04:30 PM', activity: 'Red-Team Safety Guardrail Check', realityNote: 'Testing prompt-injection defenses before rolling out model updates.' },
    ],
    roadmaps: {
      school: ['Build 2 simple API projects in Python or JavaScript', 'Compare how AI fails on math/facts vs reasoning', 'Learn how HTTP JSON APIs exchange data'],
      college: ['Ship 2 grounded RAG apps with automated test suites (not toy wrappers)', 'Measure precision, latency & token cost on real edge cases', 'Target Applied AI, ML Systems, or Full-Stack AI roles'],
      switcher: ['Pair backend/data/domain background with @google/genai structured outputs & evals', 'Build an automated evaluator showing before/after hallucination drop', 'Target AI Solutions Engineer or Applied AI Product Engineer'],
    },
    thrivesIf: ['You treat LLM outputs scientifically with eval metrics instead of vibes', 'You enjoy rapid iteration across rapidly evolving models', 'You care deeply about grounding, reliability, and user trust'],
    burnoutRisks: ['Model behavior shifting across versions requiring re-tuning', 'Chasing hype demos without building defensible reliability', 'Debugging non-deterministic edge failures in production'],
    progression: [
      { level: 'Applied AI Engineer', years: '0–2 yrs', band: '₹12–24 LPA · $115–165K', focus: 'RAG pipelines, tool calling, structured JSON evals' },
      { level: 'Senior AI Systems Lead', years: '3–6 yrs', band: '₹30–58 LPA · $175–255K', focus: 'Multi-agent orchestration, latency & cost scale' },
      { level: 'Principal AI Architect', years: '7+ yrs', band: '₹65–120+ LPA · $260–400K+', focus: 'Org-wide AI platform safety & architecture' },
    ],
    realityQuestions: [
      'When an AI gives a brilliant answer 9 times and lies dangerously the 10th time, do you enjoy building systematic tests to catch it?',
      'Are you comfortable rebuilding workflows every few months as foundation models evolve?',
    ],
  },
  uiux: {
    id: 'uiux',
    headlineEn: 'Designing Clear, Accessible Flows Backed by Real User Behavior',
    headlineTe: 'UI/UX డిజైనర్: యూజర్ రీసెర్చ్, సులభమైన ఫ్లోలు & యాక్సెసిబుల్ ప్రొడక్ట్ డిజైన్',
    overviewEn:
      'Product design goes far beyond visual polish—most weeks are spent interviewing confused users, mapping error & empty states, simplifying multi-step funnels, and enforcing WCAG accessibility with engineers.',
    overviewTe:
      'UI/UX డిజైన్ అంటే కేవలం రంగులు & బటన్లు కాదు—యూజర్ ఎక్కడ కష్టపడుతున్నారో గుర్తించి, సులభమైన ఫ్లోలు & యాక్సెసిబుల్ స్క్రీన్లు రూపొందించడం.',
    workEnvironment: 'Design Atelier · Figma token systems, usability replay labs, wireframe critiques & dev handoff syncs',
    coreTools: ['Figma Variables & Auto-Layout', 'Usability Testing', 'WCAG Accessibility', 'Information Architecture', 'Design Systems'],
    daySchedule: [
      { time: '09:30 AM', activity: 'User Replay & Funnel Drop-Off Review', realityNote: 'Spotting exactly which button or form label confused real buyers.' },
      { time: '11:00 AM', activity: 'Wireframing & Edge-State Mapping', realityNote: 'Designing loading, empty, error, and mobile-thumb states—not just happy paths.' },
      { time: '02:00 PM', activity: 'Cross-Team Design Critique', realityNote: 'Defending simplicity when stakeholders want extra banners crammed in.' },
      { time: '04:30 PM', activity: 'Engineering Handoff & QA', realityNote: 'Verifying spacing, contrast ratios, and focus states in staging builds.' },
    ],
    roadmaps: {
      school: ['Redesign 2 confusing everyday apps on paper and test with family members', 'Notice button contrast, font readability, and wasted clicks', 'Learn visual hierarchy fundamentals'],
      college: ['Master Figma auto-layout, components, and WCAG 4.5:1 contrast standards', 'Publish 3 real problem-to-metric UX case studies (skip Dribbble-only pretty shots)', 'Intern in fast-moving SaaS or consumer product teams'],
      switcher: ['Leverage customer-support, marketing, or frontend insight into UX empathy', 'Conduct 5 real usability tests and document measurable improvements', 'Target Product Designer or UX Research Engineer paths'],
    },
    thrivesIf: ['You genuinely enjoy observing how humans think and stumble on screens', 'You stay calm receiving blunt critique and iterating cleanly', 'You value clarity and accessibility over ego or flashiness'],
    burnoutRisks: ['Subjective stakeholder opinions overriding user research', 'Repetitive pixel tweaks before tight sprint freezes', 'Proving business ROI of subtle UX improvements'],
    progression: [
      { level: 'Associate / Product Designer', years: '0–2 yrs', band: '₹6–15 LPA · $80–120K', focus: 'Flows, components, usability sessions' },
      { level: 'Senior Product Designer', years: '3–6 yrs', band: '₹18–38 LPA · $135–195K', focus: 'End-to-end product areas, design systems' },
      { level: 'Principal / Head of Design', years: '7+ yrs', band: '₹42–80+ LPA · $210–320K', focus: 'Design org strategy & cross-product craft' },
    ],
    realityQuestions: [
      'If a stakeholder tears apart a screen you worked 3 days on, can you extract the valid user insight without taking it personally?',
      'Do you enjoy designing boring error states and form validations as much as hero screens?',
    ],
  },
  finance: {
    id: 'finance',
    headlineEn: 'Auditing Financial Truth, Cash Liquidity & Capital Risk Under Pressure',
    headlineTe: 'ఫైనాన్స్ & CA: లెడ్జర్ ఆడిట్, క్యాష్‌ఫ్లో విశ్లేషణ & ఆర్థిక రిస్క్ నిర్వహణ',
    overviewEn:
      'Finance and Chartered Accountancy demand intellectual honesty with numbers: reconciling ledgers to the last rupee, catching disguised working-capital burn, ensuring tax compliance, and stress-testing liquidity.',
    overviewTe:
      'ఫైనాన్స్ & CA అంటే కేవలం లాభాలు లెక్కించడం కాదు—లెడ్జర్ తప్పులను పట్టుకోవడం, పన్ను నిబంధనలు పాటించడం & కంపెనీ నగదు నిల్వను కాపాడడం.',
    workEnvironment: 'Capital & Audit Floor · Financial modeling desks, ERP audit logs, treasury screens & board briefings',
    coreTools: ['Excel DCF & Financial Modeling', 'ERP & GL Audits', 'IndAS / IFRS / Tax Law', 'SQL Risk Queries', 'Working Capital Forecasting'],
    daySchedule: [
      { time: '09:00 AM', activity: 'Treasury Cash & DSO Aging Check', realityNote: 'Verifying customer cash collections vs booked credit revenue.' },
      { time: '11:30 AM', activity: 'Subsidiary Ledger & Expense Audit', realityNote: 'Catching misclassified capex or hidden operating liabilities.' },
      { time: '02:30 PM', activity: 'Rate-Shock & Margin Sensitivity Model', realityNote: 'Stress-testing debt covenants under adverse market shifts.' },
      { time: '05:00 PM', activity: 'CFO Liquidity Sign-Off Memo', realityNote: 'Translating balance-sheet risks into concrete cash decisions.' },
    ],
    roadmaps: {
      school: ['Strengthen arithmetic accuracy, percentages, compound interest & accounting basics', 'Read annual business reports to compare profit vs real cash flow', 'Build household or club budgets tracking actual variance'],
      college: ['Pursue CA / CFA / Commerce / Quantitative Finance alongside Excel mastery', 'Learn financial statement tri-linking (P&L, Balance Sheet, Cash Flow)', 'Intern in statutory audit, corporate FP&A, or FinTech risk teams'],
      switcher: ['Pair operations/tech analytics skills with SQL + FP&A financial modeling', 'Target Revenue Operations, FinOps, or Corporate Treasury Analytics', 'Verify regulatory certifications needed for sign-off roles'],
    },
    thrivesIf: ['You notice a ₹10,000 discrepancy inside a ₹50 Crore sheet immediately', 'You value precision, ethics, and calm skepticism under audit deadlines', 'You enjoy connecting balance-sheet numbers to real business survival'],
    burnoutRisks: ['Long 12-hour quarter-end and tax-season close marathons', 'Zero tolerance for clerical errors in statutory filings', 'Pushback from growth teams when you enforce budget discipline'],
    progression: [
      { level: 'Analyst / Newly Qualified CA', years: '0–2 yrs', band: '₹8–16 LPA · $75–115K', focus: 'Reconciliations, audit schedules, variance models' },
      { level: 'Finance Manager / VP Risk', years: '3–7 yrs', band: '₹20–45 LPA · $135–210K', focus: 'Treasury strategy, tax structuring, deal diligence' },
      { level: 'CFO / Audit Partner', years: '8+ yrs', band: '₹55–140+ LPA · $250–500K+', focus: 'Capital allocation, M&A & governance' },
    ],
    realityQuestions: [
      'Can you stay patient auditing 200 rows of ledger variances at 7 PM without rushing?',
      'Are you comfortable saying "no" to flashy spending when cash reserves look tight?',
    ],
  },
  marketing: {
    id: 'marketing',
    headlineEn: 'Blending Creative Storytelling With Ruthless Funnel & ROAS Math',
    headlineTe: 'డిజిటల్ మార్కెటింగ్: క్రియేటివ్ స్ట్రాటజీ, ఫన్నెల్ సైకాలజీ & ROI విశ్లేషణ',
    overviewEn:
      'Modern growth marketing is half buyer psychology and half experimental science—testing positioning hooks, auditing landing-page conversion friction, tracking CAC/ROAS cohorts, and killing non-performing spend quickly.',
    overviewTe:
      'ఆధునిక డిజిటల్ మార్కెటింగ్ సగం సృజనాత్మకత & సగం డేటా సైన్స్—కస్టమర్ మనస్తత్వాన్ని అర్థం చేసుకుంటూ CAC/ROAS లెక్కలతో లాభదాయక వృద్ధి సాధించడం.',
    workEnvironment: 'Growth & Brand Studio · Campaign attribution screens, copy labs, heatmap replays & creative reviews',
    coreTools: ['GA4 & Cohort Attribution', 'Meta / Google Ads', 'A/B Landing Experiments', 'Conversion Copywriting', 'CRM Lifecycle Flows'],
    daySchedule: [
      { time: '09:30 AM', activity: 'Morning CAC & ROAS Cohort Check', realityNote: 'Pausing high-click campaigns that fail to convert paying users.' },
      { time: '11:30 AM', activity: 'Landing Page Heatmap & Message Audit', realityNote: 'Fixing trust gaps between ad promise and signup screen.' },
      { time: '02:00 PM', activity: 'Creative Hook Scripting & A/B Setup', realityNote: 'Writing 3 crisp angles addressing real customer objections.' },
      { time: '04:30 PM', activity: 'Sales & Product Feedback Sync', realityNote: 'Checking lead quality—not just cheap vanity impressions.' },
    ],
    roadmaps: {
      school: ['Analyze why certain ads or thumbnails made you click—and why you left', 'Run promotion for a school club event tracking actual turnout', 'Practice writing clear 1-sentence value propositions'],
      college: ['Run real small-budget campaigns or grow a niche newsletter/community', 'Learn funnel analytics (CTR -> Signup -> Paid Conversion -> Churn)', 'Intern in performance growth or product marketing teams'],
      switcher: ['Combine sales, writing, or design background with attribution math', 'Document 2 before/after landing-page conversion case studies', 'Target Growth Marketing, Lifecycle CRM, or Product Marketing'],
    },
    thrivesIf: ['You enjoy studying human motivation alongside crisp spreadsheet metrics', 'You treat failed campaigns as fast data rather than personal defeat', 'You write clearly without jargon or empty hype'],
    burnoutRisks: ['Weekly pipeline targets and sudden ad-platform algorithm drops', 'Pressure to chase vanity clicks instead of profitable customers', 'Constant creative fatigue requiring fresh hooks every week'],
    progression: [
      { level: 'Growth / Performance Associate', years: '0–2 yrs', band: '₹5–12 LPA · $65–95K', focus: 'Ad execution, copy tests, funnel reporting' },
      { level: 'Growth Lead / PMM', years: '3–6 yrs', band: '₹16–35 LPA · $125–185K', focus: 'Channel strategy, positioning, retention loops' },
      { level: 'VP Growth / CMO', years: '7+ yrs', band: '₹40–90+ LPA · $200–340K', focus: 'Revenue engine, brand equity & unit economics' },
    ],
    realityQuestions: [
      'When a campaign you loved loses money after 48 hours, can you kill it objectively and test a better angle?',
      'Do you enjoy reading conversion spreadsheets just as much as brainstorming creative hooks?',
    ],
  },
};
