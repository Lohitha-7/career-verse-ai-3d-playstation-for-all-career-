import type { AvatarGender, CareerId, LanguageMode } from '../types/career';
import { AVATARS, DISTRICTS, matchMentorResponse } from './careerKnowledge';
import { ROOM_HANDS_ON_CHALLENGES } from './roomTasks';

export interface ColleagueProfile {
  id: string;
  careerId: CareerId;
  name: string;
  roleEn: string;
  roleTe: string;
  gender: AvatarGender;
  outfitColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'bun' | 'parted' | 'bob';
  hasGlasses?: boolean;
  voicePitch: number;
  voiceRate: number;
  localPos: [number, number];
  localRotY: number;
  greetingEn: string;
  greetingTe: string;
  taskHintEn: string;
  taskHintTe: string;
  tipOnRoleEn: string;
  tipOnRoleTe: string;
}

export interface RoomBriefingCopy {
  roleOverviewEn: string;
  roleOverviewTe: string;
  assignTaskEn: string;
  assignTaskTe: string;
}

export const ROOM_BRIEFINGS: Record<CareerId, RoomBriefingCopy> = {
  software: {
    roleOverviewEn:
      'As a Software Engineer here, you design reliable APIs, build user features, trace slow database calls, and ship code safely in sprints.',
    roleOverviewTe:
      'సాఫ్ట్‌వేర్ ఇంజనీర్‌గా మీరు APIలు నిర్మించడం, ఫీచర్లు కోడ్ చేయడం, స్లో డేటాబేస్ క్వెరీలను గుర్తించడం మరియు స్ప్రింట్లలో రిలీజ్ చేయడం చేస్తారు.',
    assignTaskEn:
      'Your assigned task in this room: investigate the checkout P95 latency spike on our Backend Workstation. Ask me or our engineers Kiran and Sneha if you want clues!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: బ్యాకెండ్ వర్క్‌స్టేషన్‌లో చెక్అవుట్ లేటెన్సీ స్పైక్ సమస్యను పరిష్కరించండి. సహాయం కావాలంటే నన్ను లేదా సహోద్యోగులు కిరణ్, స్నేహలను అడగండి!',
  },
  datascience: {
    roleOverviewEn:
      'In Data Science, 70% of the job is auditing messy SQL tables, catching target leakage, and translating metrics into clear product decisions.',
    roleOverviewTe:
      'డేటా సైన్స్‌లో 70% పని SQL డేటా శుభ్రం చేయడం, డేటా లీకేజ్‌ను ఆపడం మరియు వ్యాపార నిర్ణయాలకు ఉపయోగపడే మోడల్స్ నిర్మించడం.',
    assignTaskEn:
      'Your assigned task here: audit the Churn Model features at the ML Lab Desk and fix why it fails live users. Ask me or analysts Karthik and Divya anytime!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: ML ల్యాబ్ డెస్క్‌లో చర్న్ మోడల్ ఫీచర్లను తనిఖీ చేసి లైవ్ వైఫల్యాన్ని సరిచేయండి. కార్తీక్ మరియు దివ్య సహాయం కూడా తీసుకోండి!',
  },
  doctor: {
    roleOverviewEn:
      'Clinical medicine demands fast diagnostic triage, staying calm under high-stakes vitals, and coordinating nurses and labs accurately.',
    roleOverviewTe:
      'డాక్టర్ వృత్తిలో వేగంగా పేషెంట్ పరిస్థితిని అంచనా వేయడం, ఒత్తిడిలో ప్రశాంతంగా నిర్ణయాలు తీసుకోవడం మరియు నర్సులతో కలిసి పనిచేయడం ముఖ్యం.',
    assignTaskEn:
      'Your assigned task in this wing: triage the incoming chest-pain patient at the Consultation Desk. Nurse Anitha and Dr. Rohan are right here to help!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: ఛాతీ నొప్పితో వచ్చిన పేషెంట్‌కు కన్సల్టేషన్ డెస్క్‌లో తక్షణ ట్రయాజ్ నిర్ణయం తీసుకోండి. నర్సు అనిత & డా. రోహన్ సహాయం చేస్తారు!',
  },
  civil: {
    roleOverviewEn:
      'Civil engineers split time between structural load calculations in the site office and verifying rebar, concrete grade, and safety outdoors.',
    roleOverviewTe:
      'సివిల్ ఇంజనీర్లు ఆఫీస్‌లో లోడ్ లెక్కలు వేస్తూనే, నిర్మాణ స్థలంలో రీబార్, కాంక్రీట్ నాణ్యత మరియు భద్రతను స్వయంగా తనిఖీ చేస్తారు.',
    assignTaskEn:
      'Your assigned task here: complete the pre-pour rebar and concrete safety inspection before the slab pour. Talk with site leads Ramesh and Kavya for field clues!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: స్లాబ్ కాంక్రీట్ పోయడానికి ముందు రీబార్ & సేఫ్టీ తనిఖీ పూర్తి చేయండి. సైట్ లీడ్స్ రమేష్, కావ్యల సహాయం తీసుకోవచ్చు!',
  },
  mechanical: {
    roleOverviewEn:
      'Mechanical engineers turn CAD models into physical hardware—balancing RPM, cutting forces, material tolerances, and thermal limits.',
    roleOverviewTe:
      'మెకానికల్ ఇంజనీర్లు CAD డిజైన్లను అసలైన యంత్ర భాగాలుగా మార్చుతూ, వేగం, టాలరెన్స్ మరియు ఉష్ణోగ్రతలను నియంత్రిస్తారు.',
    assignTaskEn:
      'Your assigned task in this plant: calibrate the CNC spindle RPM and coolant flow before thermal seizure. Ask specialists Varun and Meenakshi for shop-floor help!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: యంత్రం వేడెక్కకుండా CNC స్పిండిల్ RPM మరియు కూలెంట్ ఫ్లో సరిచేయండి. వరుణ్ మరియు మీనాక్షితో మాట్లాడి సహాయం తీసుకోండి!',
  },
  cybersecurity: {
    roleOverviewEn:
      'Cybersecurity analysts defend live networks by filtering noisy SIEM logs, isolating breached hosts, and protecting uptime without panic.',
    roleOverviewTe:
      'సైబర్ సెక్యూరిటీ నిపుణులు SIEM అలర్ట్‌లను విశ్లేషించి, హ్యాక్ అయిన సర్వర్లను వేరు చేసి, సేవలు ఆగకుండా కంపెనీని రక్షిస్తారు.',
    assignTaskEn:
      'Your assigned task at the SOC Console: identify the real intrusion among three live alerts and contain it cleanly. Analysts Siddharth and Pooja can help you check logs!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: SOC కన్సోల్‌లో వచ్చిన 3 అలర్ట్‌లలో నిజమైన సైబర్ దాడిని గుర్తించి ఆపండి. సిద్ధార్థ్ మరియు పూజ సహాయం తీసుకోండి!',
  },
  teacher: {
    roleOverviewEn:
      'Great educators read the room live—spotting where students get stuck, switching to visual explanations, and adapting pacing with patience.',
    roleOverviewTe:
      'ఉత్తమ టీచర్లు విద్యార్థులు ఎక్కడ అర్థం చేసుకోలేకపోతున్నారో వెంటనే గుర్తించి, సులభమైన విజువల్ ఉదాహరణలతో ఓపికగా బోధిస్తారు.',
    assignTaskEn:
      'Your assigned task in this classroom: rescue student comprehension after a tricky exit poll. Co-teacher Harish and counselor Nisha can share classroom insights!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: క్విజ్ తర్వాత వెనుకబడిన విద్యార్థులకు పాఠం అర్థమయ్యేలా ప్రణాళిక మార్చండి. హరీష్ మరియు నిషాలతో మాట్లాడి సలహా తీసుకోండి!',
  },
  architect: {
    roleOverviewEn:
      'Architecture blends creative spatial form with strict building codes, daylight engineering, heat-load control, and client budgets.',
    roleOverviewTe:
      'ఆర్కిటెక్చర్ అంటే కేవలం బొమ్మలు వేయడమే కాదు—సహజ వెలుతురు, వేడి నియంత్రణ, ఫైర్ సేఫ్టీ నియమాలు మరియు బడ్జెట్ సమన్వయం చేయడం.',
    assignTaskEn:
      'Your assigned task in this studio: fix a hot west-facing facade and narrow fire corridor in our BIM model. Designers Aditya and Tara are here to guide you!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: BIM మోడల్‌లో పడమటి వేడి & ఫైర్ కారిడార్ సమస్యను డిజైన్‌తో సరిచేయండి. ఆదిత్య మరియు తార సహాయం తీసుకోండి!',
  },
  entrepreneur: {
    roleOverviewEn:
      'Startup founders juggle product, customer retention, hiring, and cash runway—making sharp unit-economics calls before cash runs out.',
    roleOverviewTe:
      'స్టార్టప్ ఫౌండర్లు ప్రొడక్ట్, కస్టమర్ రిటెన్షన్ మరియు క్యాష్ రన్‌వేను ఒకేసారి నిర్వహిస్తూ తక్షణ ఆర్థిక నిర్ణయాలు తీసుకోవాలి.',
    assignTaskEn:
      'Your assigned task at LaunchPad HQ: fix negative unit economics and extend runway before the board meeting. Co-founders Nikhil and Shreya are ready to brainstorm!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: బోర్డు మీటింగ్ ముందు కంపెనీ నష్టాలను తగ్గించి క్యాష్ రన్‌వే పెంచండి. నిఖిల్ మరియు శ్రేయతో మాట్లాడి సహాయం పొందండి!',
  },
  lawyer: {
    roleOverviewEn:
      'Lawyers spend 90% of their week reviewing dense contract clauses, spotting hidden liability traps, and preparing airtight arguments.',
    roleOverviewTe:
      'లాయర్లు 90% సమయం కాంట్రాక్టులను చదవడం, దాగి ఉన్న రిస్క్‌లను గుర్తించడం మరియు బలమైన లీగల్ వాదనలు సిద్ధం చేయడం చేస్తారు.',
    assignTaskEn:
      'Your assigned task in Chambers: redline an uncapped liability trap in a ₹2 Crore vendor contract. Associates Pranav and Keerthi can help review the clauses!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: ₹2 కోట్ల కాంట్రాక్ట్ లోని ప్రమాదకర నిబంధనను సరిచేయండి. అసోసియేట్లు ప్రణవ్ మరియు కీర్తిల సహాయం తీసుకోండి!',
  },
  ai_engineer: {
    roleOverviewEn:
      'AI Engineers build reliable LLM pipelines—tuning vector retrieval, running eval harnesses, and stopping hallucinations before users ever see them.',
    roleOverviewTe:
      'AI ఇంజనీర్లు నమ్మకమైన RAG పైప్‌లైన్లు నిర్మిస్తూ, మోడల్ తప్పుడు సమాధానాలు (Hallucinations) ఇవ్వకుండా వేగాన్ని నియంత్రిస్తారు.',
    assignTaskEn:
      'Your assigned task here: fix a customer support AI bot that keeps inventing fake refund rules. Ask me or AI engineers Rohan and Megha for pipeline clues!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: కస్టమర్ సపోర్ట్ AI బాట్ తప్పుడు రీఫండ్ రూల్స్ చెప్పకుండా RAG సిస్టమ్‌ను సరిచేయండి. రోహన్ మరియు మేఘలను అడగండి!',
  },
  uiux: {
    roleOverviewEn:
      'Product & UI/UX Designers watch where real users hesitate, cut visual noise, enforce contrast accessibility, and make complex workflows feel effortless.',
    roleOverviewTe:
      'UI/UX డిజైనర్లు యూజర్లు ఎక్కడ ఆగిపోతున్నారో గమనించి, స్క్రీన్‌ను సులభంగా మరియు స్పష్టంగా మారుస్తారు.',
    assignTaskEn:
      'Your assigned task here: fix a mobile payment screen losing 38% of users at checkout. Ask me or researchers Kabir and Tanya for usability clues!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: మొబైల్ పేమెంట్ స్క్రీన్‌లో 38% యూజర్లు ఎందుకు వెళ్ళిపోతున్నారో గుర్తించి డిజైన్ సరిచేయండి!',
  },
  finance: {
    roleOverviewEn:
      'Chartered Accountants and FinTech Risk leaders verify truth inside ledgers, catch disguised cash burn, and guard liquidity under rate shocks.',
    roleOverviewTe:
      'ఫైనాన్స్ & CA నిపుణులు లెడ్జర్‌లోని తప్పులను పట్టుకుని, కంపెనీ నగదు నిల్వ & ఆర్థిక భద్రతను కాపాడుతారు.',
    assignTaskEn:
      'Your assigned task at Meridian Desk: audit Q3 statements showing record profit while bank cash silently plunged. Analysts Nikhil and Anjali can help!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: పేపర్‌పై లాభం ఉన్నా బ్యాంక్ క్యాష్ ఎందుకు పడిపోయిందో ఆడిట్ చేసి గుర్తించండి. నిఖిల్ మరియు అంజలి సహాయం చేస్తారు!',
  },
  marketing: {
    roleOverviewEn:
      'Digital Growth Strategists combine compelling buyer hooks with strict attribution math—scaling high-ROAS funnels and pausing leaky ad spend fast.',
    roleOverviewTe:
      'డిజిటల్ మార్కెటర్లు ఆకట్టుకునే కథలతో పాటు యాడ్ డేటా విశ్లేషించి తక్కువ ఖర్చుతో ఎక్కువ కస్టమర్లను తెస్తారు.',
    assignTaskEn:
      'Your assigned task in PulseWave Studio: diagnose why ad clicks doubled while sign-ups crashed 52%. Strategists Aryan and Diya are ready to help!',
    assignTaskTe:
      'ఈ గదిలో మీ టాస్క్: యాడ్ క్లిక్స్ పెరిగినా సైన్-అప్స్ ఎందుకు 52% పడిపోయాయో గుర్తించి సరిచేయండి. ఆర్యన్ మరియు దియా సహాయం చేస్తారు!',
  },
};

export const COLLEAGUES: ColleagueProfile[] = [
  // SOFTWARE
  {
    id: 'col_sw_1',
    careerId: 'software',
    name: 'Kiran',
    roleEn: 'Database Performance Engineer',
    roleTe: 'డేటాబేస్ పెర్ఫార్మెన్స్ ఇంజనీర్',
    gender: 'male',
    outfitColor: '#0E7490',
    skinTone: '#C8906B',
    hairColor: '#18181B',
    hairStyle: 'short',
    hasGlasses: true,
    voicePitch: 0.94,
    voiceRate: 1.02,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! I am Kiran from the Database team. Need help debugging why checkout slowed down after v2.4?',
    greetingTe: 'హాయ్! నేను కిరణ్, డేటాబేస్ టీమ్ నుండి. v2.4 తర్వాత చెక్అవుట్ ఎందుకు స్లో అయిందో చూద్దామా?',
    taskHintEn: 'Look at the trace on the desk: SELECT items runs 48 times in a loop! Replacing that loop with 1 SQL JOIN + cache solves 95% of the delay.',
    taskHintTe: 'ట్రేస్ చూడండి: SELECT items క్వెరీ 48 సార్లు లూప్ అవుతోంది! దానిని 1 JOIN + క్యాష్‌గా మార్చితే సమస్య వెంటనే తీరుతుంది.',
    tipOnRoleEn: 'Real software work is reading logs and fixing slow loops much more than writing greenfield code.',
    tipOnRoleTe: 'సాఫ్ట్‌వేర్ ఉద్యోగంలో కొత్త కోడ్ రాయడం కంటే లాగ్స్ చూసి స్లో లూప్స్ సరిచేయడమే ఎక్కువ ఉంటుంది.',
  },
  {
    id: 'col_sw_2',
    careerId: 'software',
    name: 'Sneha',
    roleEn: 'Site Reliability Engineer',
    roleTe: 'సైట్ రిలయబిలిటీ ఇంజనీర్',
    gender: 'female',
    outfitColor: '#1E3A8A',
    skinTone: '#D9A582',
    hairColor: '#1E1B18',
    hairStyle: 'bob',
    voicePitch: 1.09,
    voiceRate: 1.0,
    localPos: [3.6, 0.3],
    localRotY: -0.75,
    greetingEn: 'Hi, I am Sneha! I guard production uptime and security checks here at CloudForge.',
    greetingTe: 'హాయ్, నేను స్నేహ! ప్రొడక్షన్ సర్వర్లు సురక్షితంగా మరియు ఆగకుండా నడిచేలా చూస్తాను.',
    taskHintEn: 'Do not restart pods or skip verifyToken—token checks take only 4ms and keep user payments safe. Fix the DB query loop instead!',
    taskHintTe: 'పాడ్స్ రీస్టార్ట్ చేయడం లేదా సెక్యూరిటీ టోకెన్ ఆపడం చేయవద్దు—అది కేవలం 4ms మాత్రమే. డేటాబేస్ క్వెరీ లూప్ సరిచేయండి!',
    tipOnRoleEn: 'Good engineers fix root causes rather than rebooting servers.',
    tipOnRoleTe: 'మంచి ఇంజనీర్లు సర్వర్ రీస్టార్ట్ చేయకుండా అసలు కారణాన్ని సరిచేస్తారు.',
  },
  // DATA SCIENCE
  {
    id: 'col_ds_1',
    careerId: 'datascience',
    name: 'Karthik',
    roleEn: 'ML Pipeline Engineer',
    roleTe: 'ML పైప్‌లైన్ ఇంజనీర్',
    gender: 'male',
    outfitColor: '#1D4ED8',
    skinTone: '#C58C68',
    hairColor: '#111827',
    hairStyle: 'parted',
    voicePitch: 0.95,
    voiceRate: 1.02,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! I maintain our feature store at NexusMind. Trying to figure out why our 99.4% model flops on new users?',
    greetingTe: 'హాయ్! నేను కార్తీక్. 99.4% ఖచ్చితత్వం చూపిన మోడల్ లైవ్ యూజర్లపై ఎందుకు విఫలమవుతుందో చూద్దామా?',
    taskHintEn: 'Check the 3rd column: "account_closed_reason" is only filled AFTER someone cancels! Remove that leakage column and use time-split validation.',
    taskHintTe: '3వ కాలమ్ "account_closed_reason" చూడండి—అది యూజర్ క్యాన్సిల్ చేసిన తర్వాతే నింపబడుతుంది! దాన్ని తీసేసి టైమ్-స్ప్లిట్ చేయాలి.',
    tipOnRoleEn: 'Whenever accuracy looks magically above 98% on messy human behavior, always suspect data leakage first!',
    tipOnRoleTe: 'మోడల్ ఖచ్చితత్వం అసాధారణంగా 98% దాటితే, ముందుగా డేటా లీకేజ్ ఉందేమో అనుమానించాలి!',
  },
  {
    id: 'col_ds_2',
    careerId: 'datascience',
    name: 'Divya',
    roleEn: 'Product Data Analyst',
    roleTe: 'ప్రొడక్ట్ డేటా అనలిస్ట్',
    gender: 'female',
    outfitColor: '#6D28D9',
    skinTone: '#DAB08D',
    hairColor: '#1C1917',
    hairStyle: 'bun',
    hasGlasses: true,
    voicePitch: 1.07,
    voiceRate: 1.0,
    localPos: [3.6, 0.3],
    localRotY: -0.75,
    greetingEn: 'Hello! I partner with product managers on SQL cohorts and retention reports.',
    greetingTe: 'హలో! నేను దివ్య, ప్రొడక్ట్ టీమ్ కోసం SQL డేటా మరియు రిటెన్షన్ రిపోర్టులు సిద్ధం చేస్తాను.',
    taskHintEn: 'Adding more Random Forest trees will not help if a future-only column is inside features. Clean the features cleanly first.',
    taskHintTe: 'తప్పుడు కాలమ్ లోపల ఉంటే ఎన్ని ట్రీలు పెంచినా ఉపయోగం లేదు. ముందుగా ఫీచర్లను శుభ్రం చేయండి.',
    tipOnRoleEn: 'Clear SQL hygiene beats complex neural nets every day.',
    tipOnRoleTe: 'క్లిష్టమైన మోడల్స్ కంటే శుభ్రమైన SQL డేటా ఎప్పుడూ మెరుగైన ఫలితాలిస్తుంది.',
  },
  // DOCTOR
  {
    id: 'col_doc_1',
    careerId: 'doctor',
    name: 'Nurse Anitha',
    roleEn: 'Senior ER Triage Nurse',
    roleTe: 'సీనియర్ ER ట్రయాజ్ నర్సు',
    gender: 'female',
    outfitColor: '#047857',
    skinTone: '#D49E7B',
    hairColor: '#18181B',
    hairStyle: 'bun',
    voicePitch: 1.08,
    voiceRate: 1.0,
    localPos: [-2.4, -1.2],
    localRotY: 0.7,
    greetingEn: 'Doctor, glad you are here! I just took the incoming patient’s vitals in Bay 1.',
    greetingTe: 'డాక్టర్, మీరు రావడం మంచిదైంది! బే 1 లో ఉన్న పేషెంట్ వైటల్స్ ఇప్పుడే రికార్డ్ చేశాను.',
    taskHintEn: 'SpO2 dropped to 88% with substernal chest pressure! Start Oxygen immediately and order a 12-Lead ECG + Troponin within 10 minutes.',
    taskHintTe: 'పేషెంట్ SpO2 88% కి పడిపోయింది మరియు ఛాతీ నొప్పి ఉంది! వెంటనే ఆక్సిజన్ పెట్టి 10 నిమిషాల్లో ECG & ట్రోపోనిన్ తీయాలి.',
    tipOnRoleEn: 'In the ER, team communication between doctor and triage nurse saves minutes and lives.',
    tipOnRoleTe: 'ER లో డాక్టర్ మరియు నర్సు సమన్వయం విలువైన నిమిషాలను, ప్రాణాలను కాపాడుతుంది.',
  },
  {
    id: 'col_doc_2',
    careerId: 'doctor',
    name: 'Dr. Rohan',
    roleEn: 'Cardiology Resident',
    roleTe: 'కార్డియాలజీ రెసిడెంట్',
    gender: 'male',
    outfitColor: '#F8FAFC',
    skinTone: '#C88D68',
    hairColor: '#171717',
    hairStyle: 'short',
    hasGlasses: true,
    voicePitch: 0.93,
    voiceRate: 1.01,
    localPos: [3.6, 0.4],
    localRotY: -0.7,
    greetingEn: 'Hi! I am Dr. Rohan on cardiac call. Reviewing the emergency monitor?',
    greetingTe: 'హాయ్! నేను డాక్టర్ రోహన్. ఎమర్జెన్సీ మానిటర్ రిపోర్టులు చూస్తున్నారా?',
    taskHintEn: 'Never route acute chest pain + low oxygen to the regular OPD queue. Oxygen + stat ECG rules out heart attack immediately.',
    taskHintTe: 'ఆక్సిజన్ తక్కువగా ఉండి ఛాతీ నొప్పి ఉన్నప్పుడు ఎప్పుడూ సాధారణ OPD క్యూకి పంపకూడదు. తక్షణ ECG అత్యవసరం.',
    tipOnRoleEn: 'Always check Airway & Breathing (SpO2) first, then confirm urgent labs.',
    tipOnRoleTe: 'ఎప్పుడూ ముందుగా శ్వాస & ఆక్సిజన్ (SpO2) సరిచూసి, తర్వాతే పరీక్షలు చేయించాలి.',
  },
  // CIVIL
  {
    id: 'col_civ_1',
    careerId: 'civil',
    name: 'Ramesh',
    roleEn: 'Site Foreman & QC Lead',
    roleTe: 'సైట్ ఫోర్‌మాన్ & QC లీడ్',
    gender: 'male',
    outfitColor: '#B45309',
    skinTone: '#BE8460',
    hairColor: '#18181B',
    hairStyle: 'short',
    voicePitch: 0.9,
    voiceRate: 0.99,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Good morning engineer! Ready concrete mixer trucks just pulled up outside, waiting on your sign-off.',
    greetingTe: 'గుడ్ మార్నింగ్ ఇంజనీర్! కాంక్రీట్ మిక్సర్ ట్రక్కులు బయట సిద్ధంగా ఉన్నాయి, మీ అనుమతి కోసం వేచి చూస్తున్నాము.',
    taskHintEn: 'Look closely at the steel stirrup spacing: workers tied them at 260mm instead of the 150mm design spec! Hold the pour until rebar is fixed.',
    taskHintTe: 'రీబార్ స్టిరప్ దూరం గమనించండి: 150mm కు బదులు 260mm వద్ద కట్టారు! ముందు అది సరిచేసే వరకు కాంక్రీట్ ఆపండి.',
    tipOnRoleEn: 'Standing firm against contractor rush pressure is the hardest and proudest skill in civil engineering.',
    tipOnRoleTe: 'కాంట్రాక్టర్ తొందరపెట్టినా నాణ్యత విషయంలో రాజీ పడకుండా నిలబడటమే సివిల్ ఇంజనీర్ గొప్పతనం.',
  },
  {
    id: 'col_civ_2',
    careerId: 'civil',
    name: 'Kavya',
    roleEn: 'Structural QA Engineer',
    roleTe: 'స్ట్రక్చరల్ QA ఇంజనీర్',
    gender: 'female',
    outfitColor: '#0F766E',
    skinTone: '#D69E7A',
    hairColor: '#1E1B18',
    hairStyle: 'bun',
    hasGlasses: true,
    voicePitch: 1.06,
    voiceRate: 1.0,
    localPos: [3.4, 0.2],
    localRotY: -0.75,
    greetingEn: 'Hi! I verify structural shear safety and M30 mix logs before any slab pour.',
    greetingTe: 'హాయ్! నేను కావ్య, కాంక్రీట్ పోసే ముందు బిల్డింగ్ లోడ్ మరియు షియర్ సేఫ్టీని తనిఖీ చేస్తాను.',
    taskHintEn: 'Wide stirrup spacing weakens beam shear strength dangerously. A short delay fixing rebar is way cheaper than structural cracks later.',
    taskHintTe: 'స్టిరప్ దూరం ఎక్కువైతే బీమ్ బలం తగ్గిపోతుంది. ట్రక్ ఆలస్యం కంటే భవన భద్రత ఎంతో ముఖ్యం.',
    tipOnRoleEn: 'Once concrete hardens, hiding a rebar error is impossible.',
    tipOnRoleTe: 'కాంక్రీట్ గట్టిపడిన తర్వాత లోపల ఉన్న రీబార్ తప్పును సరిచేయలేము.',
  },
  // MECHANICAL
  {
    id: 'col_mec_1',
    careerId: 'mechanical',
    name: 'Varun',
    roleEn: 'Senior CNC Machinist',
    roleTe: 'సీనియర్ CNC మెషినిస్ట్',
    gender: 'male',
    outfitColor: '#6B21A8',
    skinTone: '#C8926E',
    hairColor: '#18181B',
    hairStyle: 'short',
    voicePitch: 0.93,
    voiceRate: 1.0,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! Listen to that chatter on the spindle—the bracket surface tolerance drifted to ±0.05mm.',
    greetingTe: 'హాయ్! స్పిండిల్ శబ్దం వింటున్నారా—వైబ్రేషన్ వల్ల పార్ట్ కొలత ±0.05mm కు మారిపోయింది.',
    taskHintEn: 'Spindle hit 84°C because RPM (12,000) is too high for 40% coolant! Dial RPM down to 9,200 and boost Coolant Flow to 85%.',
    taskHintTe: '40% కూలెంట్ వద్ద 12,000 RPM ఎక్కువవడంతో 84°C వేడి వచ్చింది! 9,200 RPM కు తగ్గించి కూలెంట్ 85% పెంచండి.',
    tipOnRoleEn: 'Respect thermal limits in hardware—you cannot Ctrl+Z a melted cutter.',
    tipOnRoleTe: 'హార్డ్‌వేర్‌లో ఉష్ణోగ్రత పరిమితిని గౌరవించాలి—కరిగిన టూల్‌ను Ctrl+Z తో వెనక్కి తేలేము.',
  },
  {
    id: 'col_mec_2',
    careerId: 'mechanical',
    name: 'Meenakshi',
    roleEn: 'Thermal & Metrology Specialist',
    roleTe: 'థర్మల్ & మెట్రాలజీ నిపుణురాలు',
    gender: 'female',
    outfitColor: '#0F766E',
    skinTone: '#DAB08D',
    hairColor: '#1F1B24',
    hairStyle: 'bob',
    hasGlasses: true,
    voicePitch: 1.08,
    voiceRate: 1.0,
    localPos: [3.6, 0.3],
    localRotY: -0.75,
    greetingEn: 'Hello! I run CMM precision measurements and thermal sensors on every test batch.',
    greetingTe: 'హలో! నేను మీనాక్షి, ప్రతి బ్యాచ్ యొక్క ఖచ్చితత్వం మరియు ఉష్ణోగ్రత సెన్సార్లను పర్యవేక్షిస్తాను.',
    taskHintEn: 'Pushing to 15,000 RPM would snap the tool at 95°C+. Moderate RPM + high coolant puts us safely at 71°C and ±0.015mm.',
    taskHintTe: '15,000 RPM పెంచితే టూల్ విరిగిపోతుంది. మితమైన వేగం + ఎక్కువ కూలెంట్ వల్ల 71°C వద్ద ±0.015mm వస్తుంది.',
    tipOnRoleEn: 'Precision manufacturing rewards steady balance over brute speed.',
    tipOnRoleTe: 'మెకానికల్ రంగంలో అతి వేగం కంటే నిలకడైన సమతుల్యత విజయాన్ని ఇస్తుంది.',
  },
  // CYBERSECURITY
  {
    id: 'col_cyb_1',
    careerId: 'cybersecurity',
    name: 'Siddharth',
    roleEn: 'Tier-2 Threat Hunter',
    roleTe: 'టైర్-2 థ్రెట్ హంటర్',
    gender: 'male',
    outfitColor: '#9F1239',
    skinTone: '#CFA07A',
    hairColor: '#14161D',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.94,
    voiceRate: 1.03,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! Three alerts popped on the SIEM wall at once. Let us separate noise from the real attacker.',
    greetingTe: 'హాయ్! SIEM వాల్ పై ఒకేసారి 3 అలర్ట్‌లు వచ్చాయి. అసలైన హ్యాకర్ ఎవరో కలిసి గుర్తిద్దాం.',
    taskHintEn: 'Alert [A] is our signed internal backup, and [C] is one typo. Alert [B] (185.220.101.9 doing 420 SSH attempts + root token dump) is active intrusion—isolate DB-Prod & rotate tokens!',
    taskHintTe: '[A] మన సాధారణ బ్యాకప్, [C] చిన్న పొరపాటు మాత్రమే. [B] లో 420 SSH దాడులు & రూట్ టోకెన్ దొంగతనం జరుగుతోంది—వెంటనే DB-Prod వేరు చేసి IP బ్లాక్ చేయండి!',
    tipOnRoleEn: 'Most SOC alerts are false positives—your sharp eye for real lateral movement is what matters.',
    tipOnRoleTe: 'చాలా అలర్ట్‌లు సాధారణమైనవే ఉంటాయి—అసలైన దాడిని వేరుగా గుర్తించడమే సైబర్ నిపుణుడి నైపుణ్యం.',
  },
  {
    id: 'col_cyb_2',
    careerId: 'cybersecurity',
    name: 'Pooja',
    roleEn: 'Incident Response Lead',
    roleTe: 'ఇన్సిడెంట్ రెస్పాన్స్ లీడ్',
    gender: 'female',
    outfitColor: '#3730A3',
    skinTone: '#D69E7A',
    hairColor: '#18181B',
    hairStyle: 'bun',
    voicePitch: 1.07,
    voiceRate: 1.01,
    localPos: [3.6, 0.3],
    localRotY: -0.75,
    greetingEn: 'Hi! I coordinate business continuity during cyber incidents so customer apps stay online.',
    greetingTe: 'హాయ్! నేను పూజ, సైబర్ దాడుల సమయంలో కస్టమర్ సేవలు ఆగకుండా చూసే బాధ్యత నాది.',
    taskHintEn: 'Never unplug the whole company router—surgical host isolation + IP block stops the attacker while keeping users online.',
    taskHintTe: 'మొత్తం ఇంటర్నెట్ ఆపేయకూడదు—ప్రభావిత సర్వర్‌ను మాత్రమే వేరు చేసి హ్యాకర్ IP బ్లాక్ చేయాలి.',
    tipOnRoleEn: 'Precision containment protects both security and business revenue.',
    tipOnRoleTe: 'ఖచ్చితమైన కంటైన్‌మెంట్ సెక్యూరిటీని మరియు వ్యాపారాన్ని రెండింటినీ కాపాడుతుంది.',
  },
  // TEACHER
  {
    id: 'col_tch_1',
    careerId: 'teacher',
    name: 'Harish',
    roleEn: 'STEM Co-Teacher',
    roleTe: 'STEM కో-టీచర్',
    gender: 'male',
    outfitColor: '#B45309',
    skinTone: '#C8906B',
    hairColor: '#18181B',
    hairStyle: 'short',
    hasGlasses: true,
    voicePitch: 0.95,
    voiceRate: 0.99,
    localPos: [-3.8, -1.4],
    localRotY: 0.75,
    greetingEn: 'Hey colleague! Look at the exit poll results—students got Q1 & Q2, yet stumbled badly on the Q3 word problem.',
    greetingTe: 'హలో! ఎగ్జిట్ పోల్ చూడండి—విద్యార్థులు Q1, Q2 చేశారు కానీ Q3 వర్డ్ ప్రాబ్లమ్ దగ్గర తికమకపడ్డారు.',
    taskHintEn: 'Pause the remaining slides! Draw a quick visual basketball arc on the board and let pairs solve one example together.',
    taskHintTe: 'కొత్త స్లైడ్స్ ఆపి, బోర్డుపై బాస్కెట్‌బాల్ ఆర్క్ బొమ్మ గీసి జంటలుగా ప్రాక్టీస్ చేయిస్తే వెంటనే అర్థమవుతుంది.',
    tipOnRoleEn: 'Teaching is responsive—slowing down 10 minutes today saves re-teaching an entire week later.',
    tipOnRoleTe: 'ఈరోజు 10 నిమిషాలు ఆగి వివరంగా చెబితే, తర్వాత ఒక వారం పాటు మళ్ళీ చెప్పాల్సిన అవసరం తప్పుతుంది.',
  },
  {
    id: 'col_tch_2',
    careerId: 'teacher',
    name: 'Nisha',
    roleEn: 'Student Learning Counselor',
    roleTe: 'స్టూడెంట్ లెర్నింగ్ కౌన్సెలర్',
    gender: 'female',
    outfitColor: '#047857',
    skinTone: '#DEAB89',
    hairColor: '#1E1B18',
    hairStyle: 'bob',
    voicePitch: 1.09,
    voiceRate: 0.99,
    localPos: [4.4, -1.4],
    localRotY: -0.75,
    greetingEn: 'Hi! I track student confidence and peer-learning habits across Horizon Academy.',
    greetingTe: 'హలో! నేను నిషా, తరగతిలో విద్యార్థుల ఆత్మవిశ్వాసం మరియు నేర్చుకునే అలవాట్లను గమనిస్తుంటాను.',
    taskHintEn: 'Rushing through 12 more slides just makes quiet students shut down. Visual pair-work lifts participation right away!',
    taskHintTe: 'వేగంగా 12 స్లైడ్స్ పూర్తి చేస్తే వెనుకబడిన పిల్లలు భయపడతారు. విజువల్ ఉదాహరణ & జంటగా సాధన చాలా బాగా పనిచేస్తాయి.',
    tipOnRoleEn: 'True teaching is measured by comprehension, not slide count.',
    tipOnRoleTe: 'నిజమైన బోధన అంటే పూర్తి చేసిన పేజీల సంఖ్య కాదు, విద్యార్థులకు అర్థమైన స్థాయి.',
  },
  // ARCHITECT
  {
    id: 'col_arc_1',
    careerId: 'architect',
    name: 'Aditya',
    roleEn: 'BIM & Sustainability Architect',
    roleTe: 'BIM & సస్టైనబిలిటీ ఆర్కిటెక్ట్',
    gender: 'male',
    outfitColor: '#9D174D',
    skinTone: '#D19A78',
    hairColor: '#18181B',
    hairStyle: 'parted',
    voicePitch: 0.95,
    voiceRate: 1.0,
    localPos: [-1.9, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! Reviewing our west glass facade simulation? The solar heat spike and fire corridor need smart revision.',
    greetingTe: 'హాయ్! పడమటి గాజు గోడ సిమ్యులేషన్ చూస్తున్నారా? వేడి & ఫైర్ కారిడార్ రెండింటినీ డిజైన్‌తో సరిచేయాలి.',
    taskHintEn: 'Add deep vertical timber louvers on the west facade to block afternoon glare (-36% heat) AND widen the corridor to 1.60m to pass fire code!',
    taskHintTe: 'పడమటి వైపు నిలువు షేడింగ్ లూవర్స్ పెడితే 36% వేడి తగ్గుతుంది, కారిడార్ 1.60m చేస్తే ఫైర్ సేఫ్టీ అనుమతి వస్తుంది!',
    tipOnRoleEn: 'Great architecture turns climate and safety constraints into sculptural beauty.',
    tipOnRoleTe: 'మంచి ఆర్కిటెక్చర్ అంటే వాతావరణ & భద్రతా నియమాలను అందమైన డిజైన్‌గా మార్చడమే.',
  },
  {
    id: 'col_arc_2',
    careerId: 'architect',
    name: 'Tara',
    roleEn: 'Building Code & Egress Reviewer',
    roleTe: 'బిల్డింగ్ కోడ్ & ఎగ్జిట్ రివ్యూయర్',
    gender: 'female',
    outfitColor: '#1E293B',
    skinTone: '#CFA07E',
    hairColor: '#1E1B18',
    hairStyle: 'bun',
    hasGlasses: true,
    voicePitch: 1.07,
    voiceRate: 1.0,
    localPos: [3.8, 0.4],
    localRotY: -0.75,
    greetingEn: 'Hello! I verify municipal permit rules before any drawing goes to construction.',
    greetingTe: 'హలో! నేను తార, డిజైన్ నిర్మాణానికి వెళ్ళే ముందు ప్రభుత్వ నిబంధనలన్నీ సరిగ్గా ఉన్నాయో చూస్తాను.',
    taskHintEn: 'Bigger AC units will never fix a 1.05m fire egress violation. Corridor width must reach 1.50m+ to earn the permit.',
    taskHintTe: 'ఎంత పెద్ద AC పెట్టినా 1.05m ఫైర్ కారిడార్ ఉంటే అనుమతి రాదు. కనీసం 1.50m+ వెడల్పు ఉండాలి.',
    tipOnRoleEn: 'Code compliance protects lives inside every building you design.',
    tipOnRoleTe: 'బిల్డింగ్ కోడ్ నియమాలు భవనంలో ఉండే ప్రతి మనిషి ప్రాణాన్ని కాపాడతాయి.',
  },
  // ENTREPRENEUR
  {
    id: 'col_ent_1',
    careerId: 'entrepreneur',
    name: 'Nikhil',
    roleEn: 'Growth & Unit Economics Lead',
    roleTe: 'గ్రోత్ & యూనిట్ ఎకనామిక్స్ లీడ్',
    gender: 'male',
    outfitColor: '#C2410C',
    skinTone: '#C8926E',
    hairColor: '#18181B',
    hairStyle: 'short',
    voicePitch: 0.92,
    voiceRate: 1.03,
    localPos: [-1.9, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! Have you seen the P&L sheet? Paid Ads cost ₹4,400 per customer while LTV is only ₹3,200!',
    greetingTe: 'హాయ్! P&L షీట్ చూశారా? యాడ్స్ ద్వారా కస్టమర్‌ను తేవడానికి ₹4,400 ఖర్చవుతుంటే, వచ్చే ఆదాయం ₹3,200 మాత్రమే!',
    taskHintEn: 'Pause those negative-ROI paid ads immediately, double organic referrals (₹650 CAC), and push annual billing to lift runway past 14 months!',
    taskHintTe: 'నష్టం తెచ్చే యాడ్స్ వెంటనే ఆపేసి, తక్కువ ఖర్చు రిఫరల్స్ (₹650) & వార్షిక ప్లాన్లు పెంచితే రన్‌వే 14 నెలలు దాటుతుంది!',
    tipOnRoleEn: 'Revenue without healthy unit economics just burns cash faster.',
    tipOnRoleTe: 'లాభం లేని ఆదాయం పెంచుకుంటూ పోతే కంపెనీ నగదు త్వరగా ఖాళీ అవుతుంది.',
  },
  {
    id: 'col_ent_2',
    careerId: 'entrepreneur',
    name: 'Shreya',
    roleEn: 'Head of Finance & Ops',
    roleTe: 'ఫైనాన్స్ & ఆపరేషన్స్ హెడ్',
    gender: 'female',
    outfitColor: '#0F766E',
    skinTone: '#D69E7A',
    hairColor: '#1E1B18',
    hairStyle: 'bob',
    hasGlasses: true,
    voicePitch: 1.06,
    voiceRate: 1.01,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hi! I watch our bank runway day-by-day ahead of board meetings.',
    greetingTe: 'హలో! నేను శ్రేయ, బోర్డు మీటింగ్ల ముందు మన బ్యాంక్ రన్‌వే ప్రతిరోజూ పర్యవేక్షిస్తాను.',
    taskHintEn: 'Never double budget on a losing channel hoping scale fixes it—cut burn first, scale what already returns 3x LTV/CAC.',
    taskHintTe: 'నష్టపోతున్న యాడ్స్ పై బడ్జెట్ రెట్టింపు చేయకండి—ముందు ఖర్చు తగ్గించి లాభదాయకమైన ఛానెల్‌ను పెంచండి.',
    tipOnRoleEn: 'Cash runway gives your startup time to learn and win.',
    tipOnRoleTe: 'క్యాష్ రన్‌వే ఉంటేనే స్టార్టప్ నేర్చుకుని విజయం సాధించడానికి సమయం దొరుకుతుంది.',
  },
  // LAWYER
  {
    id: 'col_law_1',
    careerId: 'lawyer',
    name: 'Pranav',
    roleEn: 'Senior Contract Associate',
    roleTe: 'సీనియర్ కాంట్రాక్ట్ అసోసియేట్',
    gender: 'male',
    outfitColor: '#312E81',
    skinTone: '#D29B76',
    hairColor: '#16171F',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.91,
    voiceRate: 0.99,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Welcome to Chambers! Spotted the hidden liability trap in Clause 8.2 of this ₹2 Crore vendor agreement?',
    greetingTe: 'చాంబర్స్‌కు స్వాగతం! ₹2 కోట్ల ఒప్పందంలోని క్లాజ్ 8.2 లో దాగి ఉన్న పెద్ద ప్రమాదాన్ని గమనించారా?',
    taskHintEn: 'Clause 8.2 imposes UNLIMITED indirect & consequential liability! Redline it to cap liability at 12 months fees and exclude indirect losses.',
    taskHintTe: 'క్లాజ్ 8.2 లో "అపరిమిత" నష్టపరిహారం అని ఉంది! బాధ్యతను 12 నెలల ఫీజుకు పరిమితం చేసి పరోక్ష నష్టాలను తొలగించాలి.',
    tipOnRoleEn: 'One un-redlined word like "unlimited" can bankrupt an entire client company.',
    tipOnRoleTe: 'కాంట్రాక్టులో "అపరిమిత" అనే ఒకే ఒక్క పదం సరిచేయకపోతే క్లయింట్ కంపెనీ దివాలా తీయవచ్చు.',
  },
  {
    id: 'col_law_2',
    careerId: 'lawyer',
    name: 'Keerthi',
    roleEn: 'Commercial Litigation Counsel',
    roleTe: 'కమర్షియల్ లిటిగేషన్ కౌన్సెల్',
    gender: 'female',
    outfitColor: '#1E1B4B',
    skinTone: '#DAB08D',
    hairColor: '#18181B',
    hairStyle: 'bun',
    voicePitch: 1.07,
    voiceRate: 0.99,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hello! I handle courtroom disputes when vague contract clauses turn into lawsuits.',
    greetingTe: 'హలో! నేను కీర్తి, కాంట్రాక్టులో తప్పుల వల్ల కోర్టు కేసులు వచ్చినప్పుడు నేను వాదిస్తాను.',
    taskHintEn: 'Never wave away indemnity as "boilerplate"—tight caps negotiated before signing prevent 90% of commercial lawsuits.',
    taskHintTe: 'నష్టపరిహార నిబంధనలను సాధారణమని వదిలేయకండి—సంతకం ముందే స్పష్టంగా రాయడం 90% కోర్టు కేసులను ఆపుతుంది.',
    tipOnRoleEn: 'Sharp preventive drafting is stronger than winning an expensive trial later.',
    tipOnRoleTe: 'కోర్టులో గెలవడం కంటే ముందుగానే బలమైన కాంట్రాక్ట్ రాయడం ఎంతో శక్తివంతమైనది.',
  },
  // AI ENGINEER
  {
    id: 'col_ai_1',
    careerId: 'ai_engineer',
    name: 'Rohan V.',
    roleEn: 'RAG & Vector Search Engineer',
    roleTe: 'RAG & వెక్టర్ సెర్చ్ ఇంజనీర్',
    gender: 'male',
    outfitColor: '#0E7490',
    skinTone: '#C8906B',
    hairColor: '#18181B',
    hairStyle: 'short',
    hasGlasses: true,
    voicePitch: 0.95,
    voiceRate: 1.02,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! I am Rohan from the RAG Retrieval team. Seeing our AI bot invent fake 90-day refund policies?',
    greetingTe: 'హాయ్! నేను రోహన్, RAG టీమ్ నుండి. మన AI బాట్ తప్పుడు 90-రోజుల రీఫండ్ పాలసీ ఎందుకు చెబుతుందో చూద్దామా?',
    taskHintEn: 'Look at the prompt config: temperature was 1.3 and chunk grounding was OFF! Switching to strict retrieval context + citation verification eliminates hallucinations.',
    taskHintTe: 'కాన్ఫిగ్ చూడండి: మోడల్ డాక్యుమెంట్లను చదవకుండా ఊహించి సమాధానం ఇస్తోంది! రిట్రీవల్ గ్రౌండింగ్ & సైటేషన్ చెక్ ఆన్ చేస్తే హాలూసినేషన్ ఆగిపోతుంది.',
    tipOnRoleEn: 'Evaluating failure cases beats endlessly tweaking adjectives in prompts.',
    tipOnRoleTe: 'ప్రాంప్ట్ మార్చడం కంటే ఎవాల్యుయేషన్ టెస్టులు రాయడమే AI ఇంజనీరింగ్‌లో అసలైన బలం.',
  },
  {
    id: 'col_ai_2',
    careerId: 'ai_engineer',
    name: 'Megha',
    roleEn: 'LLM Eval & Safety Lead',
    roleTe: 'LLM ఎవాల్యుయేషన్ & సేఫ్టీ లీడ్',
    gender: 'female',
    outfitColor: '#155E75',
    skinTone: '#DFB38F',
    hairColor: '#271A15',
    hairStyle: 'bun',
    voicePitch: 1.07,
    voiceRate: 1.0,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hi! I guard model accuracy and safety guardrails before any prompt ships to users.',
    greetingTe: 'హాయ్! నేను మేఘ. ఏ AI అప్‌డేట్ అయినా యూజర్లకు వెళ్ళే ముందు సేఫ్టీ & ఖచ్చితత్వం చెక్ చేస్తాను.',
    taskHintEn: 'Never "ask the LLM nicely" to stop lying without giving it retrieved policy docs + structured refusal fallback when confidence is low.',
    taskHintTe: 'అసలైన పాలసీ డాక్యుమెంట్లు ఇవ్వకుండా కేవలం "నిజం చెప్పు" అనడం పనిచేయదు—సరైన డాక్యుమెంట్లు & రిఫ్యూజల్ రూల్ పెట్టాలి.',
    tipOnRoleEn: 'Shipping AI without an eval dataset is flying blind.',
    tipOnRoleTe: 'ఎవాల్యుయేషన్ టెస్టులు లేకుండా AI మోడల్‌ను లైవ్ చేయడం కళ్ళు మూసుకుని నడవడమే.',
  },
  // UI/UX DESIGNER
  {
    id: 'col_ux_1',
    careerId: 'uiux',
    name: 'Kabir V.',
    roleEn: 'UX Researcher',
    roleTe: 'UX రీసెర్చర్',
    gender: 'male',
    outfitColor: '#BE185D',
    skinTone: '#D49E7B',
    hairColor: '#1E293B',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.94,
    voiceRate: 1.0,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! I just finished watching 12 user checkout recordings—the drop-off pattern is wild!',
    greetingTe: 'హాయ్! నేను 12 మంది యూజర్ల చెక్అవుట్ వీడియోలు చూశాను—యూజర్లు ఎక్కడ ఆగుతున్నారో స్పష్టంగా కనిపించింది!',
    taskHintEn: 'Users miss the gray-on-light-gray Pay button (2.1:1 contrast) and abandon because they are forced to create an account before seeing shipping total.',
    taskHintTe: 'పే బటన్ రంగు సరిగా కనిపించడం లేదు మరియు షిప్పింగ్ ఛార్జ్ చూపకుండానే అకౌంట్ క్రియేట్ చేయమనడం వల్ల యూజర్లు వెళ్ళిపోతున్నారు!',
    tipOnRoleEn: 'One 20-minute user test reveals truths ten internal meetings miss.',
    tipOnRoleTe: 'ఒక్క 20 నిమిషాల యూజర్ టెస్ట్ పది మీటింగ్‌లలో తెలియని నిజాలను బయటపెడుతుంది.',
  },
  {
    id: 'col_ux_2',
    careerId: 'uiux',
    name: 'Tanya',
    roleEn: 'Design Systems & A11y Lead',
    roleTe: 'డిజైన్ సిస్టమ్స్ & యాక్సెసిబిలిటీ లీడ్',
    gender: 'female',
    outfitColor: '#9D174D',
    skinTone: '#D6A27E',
    hairColor: '#18181B',
    hairStyle: 'bob',
    voicePitch: 1.08,
    voiceRate: 0.99,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hi! I make sure every button, state, and focus ring works smoothly for all mobile users.',
    greetingTe: 'హాయ్! నేను తన్య. ప్రతి బటన్ మరియు ఫ్లో అందరికీ సులభంగా ఉండేలా డిజైన్ సిస్టమ్ చూస్తాను.',
    taskHintEn: 'Raise CTA contrast above 4.5:1, show transparent total upfront, and offer Guest Checkout!',
    taskHintTe: 'బటన్ కాంట్రాస్ట్ 4.5:1 కంటే ఎక్కువగా ఉంచి, ముందుగానే పూర్తి ధర చూపించి గెస్ట్ చెక్అవుట్ ఇవ్వండి!',
    tipOnRoleEn: 'Clarity always beats clever visual decoration.',
    tipOnRoleTe: 'అందం కంటే యూజర్‌కు స్పష్టత ఇవ్వడమే గొప్ప UX.',
  },
  // FINANCE & CA
  {
    id: 'col_fin_1',
    careerId: 'finance',
    name: 'Nikhil R.',
    roleEn: 'Forensic Audit Associate',
    roleTe: 'ఫోరెన్సిక్ ఆడిట్ అసోసియేట్',
    gender: 'male',
    outfitColor: '#166534',
    skinTone: '#C8906B',
    hairColor: '#18181B',
    hairStyle: 'parted',
    hasGlasses: true,
    voicePitch: 0.92,
    voiceRate: 0.99,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hello! Spotted why P&L shows ₹4.2 Cr profit while cash reserves fell ₹3.8 Cr?',
    greetingTe: 'హలో! ఆదాయం ₹4.2 కోట్లు ఉన్నా బ్యాంక్‌లో క్యాష్ ఎందుకు ₹3.8 కోట్లు తగ్గిందో గమనించారా?',
    taskHintEn: 'Check Accounts Receivable days (DSO jumped from 30 to 118 days!) + ₹5 Cr inventory piled unsold—revenue was booked on credit without collecting cash!',
    taskHintTe: 'కస్టమర్లకు అప్పుపై అమ్మడం వల్ల (DSO 118 రోజులకు పెరిగింది!) పుస్తకాల్లో లాభం కనిపిస్తోంది కానీ చేతికి డబ్బు రాలేదు!',
    tipOnRoleEn: 'Profit is an accounting opinion; cash flow is survival reality.',
    tipOnRoleTe: 'లాభం అనేది లెక్క; చేతిలో ఉండే నగదు (Cash Flow) అసలైన ప్రాణం.',
  },
  {
    id: 'col_fin_2',
    careerId: 'finance',
    name: 'Anjali',
    roleEn: 'Treasury & Risk Analyst',
    roleTe: 'ట్రెజరీ & రిస్క్ అనలిస్ట్',
    gender: 'female',
    outfitColor: '#14532D',
    skinTone: '#DAB08D',
    hairColor: '#18181B',
    hairStyle: 'bun',
    voicePitch: 1.05,
    voiceRate: 1.0,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hi! I model liquidity buffers and interest-rate shock survival for Meridian.',
    greetingTe: 'హాయ్! నేను అంజలి, కంపెనీ నగదు నిల్వ & వడ్డీ రిస్క్ మోడల్స్ చూస్తాను.',
    taskHintEn: 'Tighten credit collections immediately and pause slow-moving inventory buys before borrowing expensive emergency debt.',
    taskHintTe: 'వసూళ్ళు వేగవంతం చేసి అనవసర స్టాక్ కొనుగోళ్ళు ఆపితే అత్యవసర అప్పు తీసుకోవాల్సిన అవసరం రాదు.',
    tipOnRoleEn: 'Great finance leaders protect downside before chasing yield.',
    tipOnRoleTe: 'ముందు నష్టాన్ని ఆపడం నేర్చుకుంటే లాభం దానంతట అదే వస్తుంది.',
  },
  // DIGITAL MARKETING
  {
    id: 'col_mkt_1',
    careerId: 'marketing',
    name: 'Aryan',
    roleEn: 'Paid Growth & Attribution Analyst',
    roleTe: 'పెయిడ్ గ్రోత్ & అట్రిబ్యూషన్ అనలిస్ట్',
    gender: 'male',
    outfitColor: '#BE123C',
    skinTone: '#D29B76',
    hairColor: '#1B1E28',
    hairStyle: 'short',
    hasGlasses: false,
    voicePitch: 0.96,
    voiceRate: 1.03,
    localPos: [-2.1, -1.3],
    localRotY: 0.65,
    greetingEn: 'Hey! Our ad CTR jumped to 4.1% overnight, yet sign-ups dropped 52%. Want to see the funnel numbers?',
    greetingTe: 'హాయ్! యాడ్ క్లిక్స్ 4.1% కి పెరిగాయి కానీ సైన్-అప్స్ 52% పడిపోయాయి. ఫన్నెల్ డేటా చూద్దామా?',
    taskHintEn: 'The viral meme ad promised "Free Lifetime Access" while the landing page asks for a ₹2,999/mo card upfront—message mismatch killed trust!',
    taskHintTe: 'యాడ్‌లో "ఉచితం" అని చెప్పి, పేజీలో వెంటనే ₹2,999 కార్డు అడగడం వల్ల యూజర్లు మోసపోయామని వెళ్ళిపోయారు!',
    tipOnRoleEn: 'Never optimize clickbait CTR at the cost of landing-page trust.',
    tipOnRoleTe: 'కేవలం క్లిక్స్ కోసం అబద్ధపు యాడ్లు వేస్తే కన్వర్షన్ పూర్తిగా దెబ్బతింటుంది.',
  },
  {
    id: 'col_mkt_2',
    careerId: 'marketing',
    name: 'Diya',
    roleEn: 'Creative Copy & Funnel Strategist',
    roleTe: 'క్రియేటివ్ కాపీ & ఫన్నెల్ స్ట్రాటజిస్ట్',
    gender: 'female',
    outfitColor: '#9F1239',
    skinTone: '#DFB38F',
    hairColor: '#18181B',
    hairStyle: 'bob',
    voicePitch: 1.08,
    voiceRate: 1.01,
    localPos: [3.6, 0.6],
    localRotY: -0.75,
    greetingEn: 'Hi! I write landing-page hooks and test buyer objections across every stage of the funnel.',
    greetingTe: 'హాయ్! నేను దియా, కస్టమర్ సందేహాలకు స్పందించే విధంగా యాడ్ & ల్యాండింగ్ పేజీ మెసేజింగ్ రాస్తాను.',
    taskHintEn: 'Align the ad promise with a clear 14-day interactive trial on the landing page so qualified buyers convert cleanly.',
    taskHintTe: 'యాడ్ వాగ్దానాన్ని & ల్యాండింగ్ పేజీ ఆఫర్‌ను ఒక్కటిగా ఉంచి 14-రోజుల ట్రయల్ చూపిస్తే కన్వర్షన్ పెరుగుతుంది.',
    tipOnRoleEn: 'Clarity and honest positioning outperform hype every quarter.',
    tipOnRoleTe: 'నిజాయితీ గల స్పష్టమైన మెసేజ్ ఎల్లప్పుడూ హంగు ఆర్భాటాల కంటే ఎక్కువ ఫలితమిస్తుంది.',
  },
];

export function getColleaguesForCareer(careerId: CareerId): ColleagueProfile[] {
  return COLLEAGUES.filter((c) => c.careerId === careerId);
}

export function getColleagueById(colleagueId: string): ColleagueProfile | undefined {
  return COLLEAGUES.find((c) => c.id === colleagueId);
}

export function matchColleagueResponse(
  colleague: ColleagueProfile,
  question: string,
  language: LanguageMode
): string {
  const q = question.toLowerCase();
  const isTe = language === 'te';

  if (
    q.includes('hint') ||
    q.includes('help') ||
    q.includes('task') ||
    q.includes('fix') ||
    q.includes('solve') ||
    q.includes('what') ||
    q.includes('clue') ||
    q.includes('సహాయం') ||
    q.includes('టాస్క్') ||
    q.includes('ఎలా') ||
    q.includes('చిట్కా')
  ) {
    return isTe ? colleague.taskHintTe : colleague.taskHintEn;
  }

  if (
    q.includes('role') ||
    q.includes('job') ||
    q.includes('day') ||
    q.includes('work') ||
    q.includes('advice') ||
    q.includes('పని') ||
    q.includes('రోజు')
  ) {
    return isTe ? colleague.tipOnRoleTe : colleague.tipOnRoleEn;
  }

  // Fallback to domain mentor QA for general questions like salary/stress/entry
  const guide = Object.values(AVATARS).find((a) => a.districtId === colleague.careerId);
  if (guide) {
    const matched = matchMentorResponse(guide, question, language);
    return `${isTe ? colleague.tipOnRoleTe : colleague.tipOnRoleEn} ${matched.answer}`;
  }
  return isTe ? colleague.taskHintTe : colleague.taskHintEn;
}

export function buildGuideArrivalBriefing(careerId: CareerId, language: LanguageMode): string {
  const district = DISTRICTS[careerId];
  const guide = Object.values(AVATARS).find((a) => a.districtId === careerId) ?? AVATARS.aarav;
  const brief = ROOM_BRIEFINGS[careerId];
  const task = ROOM_HANDS_ON_CHALLENGES[careerId];

  if (language === 'te') {
    return `${district.nameTe} కు స్వాగతం! నేను ${guide.name} (${guide.roleTe}). ${brief.roleOverviewTe} మీకు అసైన్ చేసిన టాస్క్: "${task.titleTe}". ${brief.assignTaskTe}`;
  }
  return `Welcome to ${district.companyName} (${district.shortName})! I'm ${guide.name}, your ${guide.roleEn}. ${brief.roleOverviewEn} Assigned Task: "${task.titleEn}". ${brief.assignTaskEn}`;
}
