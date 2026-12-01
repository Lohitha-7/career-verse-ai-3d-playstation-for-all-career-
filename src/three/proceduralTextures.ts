import * as THREE from 'three';

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCampusFloorTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#DCE6F2';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(100, 116, 139, 0.14)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.25)' : 'rgba(148,163,184,0.08)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(28, 28);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createOfficeCarpetTexture(
  anisotropy: number,
  baseHex = '#151E32',
  gridHex = '#23314D'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = gridHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 126, 126);
  ctx.strokeRect(129, 1, 126, 126);
  ctx.strokeRect(1, 129, 126, 126);
  ctx.strokeRect(129, 129, 126, 126);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createWhiteboardTexture(
  title: string,
  accent: string,
  diagramType:
    | 'software'
    | 'ai_engineer'
    | 'datascience'
    | 'uiux'
    | 'doctor'
    | 'civil'
    | 'mechanical'
    | 'cybersecurity'
    | 'finance'
    | 'marketing'
    | 'teacher'
    | 'architect'
    | 'entrepreneur'
    | 'lawyer',
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 280;
  const ctx = canvas.getContext('2d')!;

  const isChalk = diagramType === 'teacher';
  ctx.fillStyle = isChalk ? '#123524' : '#F1F5F9';
  ctx.fillRect(0, 0, 512, 280);

  ctx.fillStyle = isChalk ? '#F8FAFC' : '#0F172A';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(title, 22, 34);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(22, 46);
  ctx.lineTo(490, 46);
  ctx.stroke();

  ctx.fillStyle = isChalk ? '#E2E8F0' : '#1E293B';
  ctx.strokeStyle = isChalk ? '#FDE68A' : '#334155';
  ctx.lineWidth = 2;
  ctx.font = '14px monospace';

  if (diagramType === 'software') {
    ctx.fillText('CI/CD: Git Push -> Unit Tests -> Canary 10% -> Prod', 22, 86);
    ctx.strokeRect(30, 110, 110, 54);
    ctx.strokeRect(190, 110, 120, 54);
    ctx.strokeRect(360, 110, 110, 54);
    ctx.fillText('API Gateway', 40, 142);
    ctx.fillText('Microservices', 202, 142);
    ctx.fillText('Postgres DB', 372, 142);
    ctx.fillText('Error Budget: 99.95% | P95 < 45ms', 24, 218);
  } else if (diagramType === 'datascience') {
    ctx.fillText('SELECT segment, COUNT(*) FROM customers GROUP BY 1;', 22, 86);
    ctx.fillStyle = '#B91C1C';
    ctx.fillText('LEAKAGE GUARD: Exclude exit_survey before fit()', 22, 124);
    ctx.strokeRect(28, 152, 180, 90);
    ctx.strokeStyle = '#0284C7';
    ctx.beginPath();
    ctx.moveTo(28, 242);
    ctx.quadraticCurveTo(65, 162, 208, 154);
    ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.fillText('AUC = 0.89 | Recall = 84%', 228, 205);
  } else if (diagramType === 'doctor') {
    ctx.fillStyle = '#065F46';
    ctx.fillText('TRIAGE PROTOCOL: SpO2 < 90% -> IMMEDIATE', 22, 86);
    ctx.strokeStyle = '#059669';
    ctx.beginPath();
    for (let x = 24; x < 480; x += 6) {
      const y = 160 + (x % 48 === 0 ? -36 : x % 48 === 6 ? 26 : Math.sin(x * 0.2) * 4);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#1E293B';
    ctx.fillText('1. Airway / O2  2. 12-Lead ECG  3. Troponin', 24, 236);
  } else if (diagramType === 'civil') {
    ctx.fillText('BEAM LOAD: Dead + Live x 1.5 SF | M30 Concrete', 22, 86);
    ctx.strokeRect(60, 120, 380, 26);
    ctx.strokeRect(85, 146, 28, 95);
    ctx.strokeRect(390, 146, 28, 95);
    ctx.fillText('Shear Check PASS | Rebar 16mm @ 150mm c/c', 26, 262);
  } else if (diagramType === 'mechanical') {
    ctx.fillText('CNC TOLERANCE: +/-0.02mm | MAX TEMP 78C', 22, 86);
    ctx.beginPath();
    ctx.arc(135, 175, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(135, 175, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText('Torque: 42 Nm | Safety Factor: 2.4x', 220, 175);
  } else if (diagramType === 'cybersecurity') {
    ctx.fillStyle = '#BE123C';
    ctx.fillText('ALERT: Brute-force & Lateral SSH on Node-14', 22, 86);
    ctx.fillStyle = '#0F172A';
    ctx.fillText('1. Isolate Host  2. Revoke IAM Token  3. Patch CVE', 22, 136);
    ctx.fillText('Firewall Rule: DENY 185.220.x.x -> Port 22', 22, 186);
  } else if (diagramType === 'teacher') {
    ctx.fillText('TODAY: Quadratic Functions & Visual Slope Lab', 22, 88);
    ctx.beginPath();
    ctx.moveTo(40, 230);
    ctx.quadraticCurveTo(180, 100, 320, 230);
    ctx.stroke();
    ctx.fillText('Check-in: Exit Ticket + Group Pair Share', 24, 256);
  } else if (diagramType === 'architect') {
    ctx.fillText('SITE PLAN: FAR 2.4 | Solar Gain & Fire Egress', 22, 86);
    ctx.strokeRect(50, 115, 170, 120);
    ctx.strokeRect(220, 145, 120, 90);
    ctx.fillText('North Clerestory Daylight: 380 Lux Avg', 24, 260);
  } else if (diagramType === 'entrepreneur') {
    ctx.fillText('UNIT ECONOMICS: LTV/CAC > 3.0x | RUNWAY 18 MO', 22, 86);
    ctx.strokeStyle = '#D97706';
    ctx.beginPath();
    ctx.moveTo(30, 230);
    ctx.lineTo(150, 190);
    ctx.lineTo(270, 205);
    ctx.lineTo(440, 105);
    ctx.stroke();
    ctx.fillText('Gross Margin: 68% | Payback: 5.5 Months', 24, 258);
  } else if (diagramType === 'ai_engineer') {
    ctx.fillText('RAG PIPELINE: Embed -> Top-K -> Grounded Citations', 22, 86);
    ctx.strokeRect(28, 114, 120, 52);
    ctx.strokeRect(188, 114, 130, 52);
    ctx.strokeRect(356, 114, 122, 52);
    ctx.fillText('Vector Index', 38, 144);
    ctx.fillText('LLM + Guard', 198, 144);
    ctx.fillText('Eval Suite', 370, 144);
    ctx.fillText('Hallucination < 0.5% | First Token: 320ms', 24, 218);
  } else if (diagramType === 'uiux') {
    ctx.fillText('UX AUDIT: Checkout Flow & WCAG 4.5:1 Contrast', 22, 86);
    ctx.strokeRect(38, 118, 130, 96);
    ctx.strokeRect(202, 118, 130, 96);
    ctx.fillText('Guest Flow', 58, 170);
    ctx.fillText('4.8:1 CTA', 224, 170);
    ctx.fillText('Drop-off Reduced -31%', 348, 170);
  } else if (diagramType === 'finance') {
    ctx.fillText('CASHFLOW AUDIT: Profit +4.2Cr | Operating Cash -3.8Cr', 22, 86);
    ctx.fillStyle = '#B91C1C';
    ctx.fillText('ALERT: DSO jumped 30d -> 118d (Unpaid Receivables)', 22, 134);
    ctx.fillStyle = '#1E293B';
    ctx.fillText('1. Tighten Collections  2. Hedge Rate +2% Shock', 22, 190);
  } else if (diagramType === 'marketing') {
    ctx.fillText('GROWTH FUNNEL: CTR 4.1% | Landing Match | ROAS 2.8x', 22, 86);
    ctx.strokeRect(42, 116, 410, 28);
    ctx.strokeRect(92, 154, 310, 28);
    ctx.strokeRect(142, 192, 210, 28);
    ctx.fillText('Fix Ad-to-Landing Promise -> CAC -44%', 24, 250);
  } else {
    ctx.fillText('CASE BRIEF: Precedent 42 U.S.C. & Contract Sec 8.2', 22, 86);
    ctx.fillText('1. Exclude Hearsay  2. Cap Indemnity Liability', 22, 140);
    ctx.fillText('Settlement Leverage vs Trial Risk Matrix', 22, 198);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createScreenTexture(
  title: string,
  accent: string,
  mode: 'analytics' | 'code' | 'ecg' | 'market' | 'cad' | 'soc',
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 240;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070D1B';
  ctx.fillRect(0, 0, 384, 240);

  ctx.fillStyle = '#0F1A30';
  ctx.fillRect(0, 0, 384, 34);
  ctx.fillStyle = accent;
  ctx.font = 'bold 13px monospace';
  ctx.fillText(title, 14, 22);

  if (mode === 'analytics') {
    const heights = [62, 88, 120, 96, 145, 130, 165];
    heights.forEach((h, i) => {
      ctx.fillStyle = i === heights.length - 1 ? accent : '#38BDF8';
      ctx.fillRect(26 + i * 48, 210 - h * 0.85, 30, h * 0.85);
    });
    ctx.fillStyle = '#94A3B8';
    ctx.font = '11px monospace';
    ctx.fillText('CHURN RISK: -18.4%   MODEL AUC: 0.91', 16, 56);
  } else if (mode === 'code') {
    const lines = [
      'export async function deployCanary(ver: string) {',
      '  const health = await checkServiceMesh();',
      '  if (health.errorRate > 0.01) rollback();',
      '  await promoteTraffic({ weight: 100 });',
      '}',
    ];
    ctx.font = '11px monospace';
    lines.forEach((line, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#E2E8F0' : accent;
      ctx.fillText(line, 14, 68 + i * 26);
    });
  } else if (mode === 'ecg') {
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 14; x < 370; x += 5) {
      const mod = x % 55;
      const y = mod === 15 ? 78 : mod === 20 ? 150 : mod === 25 ? 105 : 122 + Math.sin(x * 0.2) * 3;
      if (x === 14) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('HR 78 BPM   SpO2 98%   BP 118/76', 18, 206);
  } else if (mode === 'market') {
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(20, 175);
    ctx.lineTo(90, 150);
    ctx.lineTo(155, 165);
    ctx.lineTo(220, 105);
    ctx.lineTo(295, 120);
    ctx.lineTo(364, 72);
    ctx.stroke();
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('RUNWAY: 21 MO   MARGIN: +64.2%', 18, 208);
  } else if (mode === 'soc') {
    ctx.fillStyle = '#F43F5E';
    ctx.font = '11px monospace';
    ctx.fillText('[WARN] SSH Brute Force 185.220.101.4', 14, 66);
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('[INFO] Firewall Drop Rule Applied', 14, 96);
    ctx.fillStyle = '#10B981';
    ctx.fillText('[OK] Zero-Trust IAM Tokens Verified', 14, 126);
    ctx.strokeStyle = '#F43F5E';
    ctx.strokeRect(20, 150, 344, 64);
    ctx.fillStyle = '#FCA5A5';
    ctx.fillText('THREAT LEVEL: ELEVATED · 0 BREACHES', 32, 186);
  } else {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 66, 240, 110);
    ctx.beginPath();
    ctx.arc(192, 121, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '12px monospace';
    ctx.fillText('3D CAD MODEL · TOLERANCE VERIFIED', 20, 212);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createDistrictSignTexture(
  title: string,
  subtitle: string,
  accent: string,
  anisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 144;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#070E1F';
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 504, 136);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 66);

  ctx.fillStyle = accent;
  ctx.font = '600 17px sans-serif';
  ctx.fillText(subtitle, 256, 106);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

export function createWoodFloorTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#9D6940';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  const tones = ['#A56F46', '#94613B', '#B0794E', '#8C5A34'];
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      ctx.fillStyle = tones[(row * 3 + col + 4) % tones.length];
      ctx.fillRect(x, y, 254, plankH - 2);

      // Subtle wood grain lines
      ctx.strokeStyle = 'rgba(58, 32, 14, 0.14)';
      ctx.lineWidth = 1.5;
      for (let g = 12; g < plankH - 6; g += 14) {
        ctx.beginPath();
        ctx.moveTo(x + 4, y + g);
        ctx.bezierCurveTo(x + 80, y + g - 2, x + 170, y + g + 2, x + 250, y + g);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#6A3F20';
    ctx.fillRect(0, y + plankH - 2, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

interface StudioBoardSpec {
  leftHeading: string;
  leftSub: string;
  cards: [
    { badge: string; title: string; line: string; color: string },
    { badge: string; title: string; line: string; color: string },
    { badge: string; title: string; line: string; color: string }
  ];
  rightHeading: string;
  rightBullets: [string, string, string];
  metrics: [string, string];
}

const STUDIO_BOARD_SPECS: Record<string, StudioBoardSpec> = {
  software: {
    leftHeading: 'Systems & Cloud Engineering',
    leftSub: 'Core Daily Engineering Pillars',
    cards: [
      { badge: 'API', title: 'Backend Code', line: 'TypeScript · Node', color: '#3B82F6' },
      { badge: 'K8S', title: 'Cloud Scale', line: 'Docker · CI/CD', color: '#06B6D4' },
      { badge: 'SRE', title: 'Observability', line: '99.95% Uptime SLA', color: '#10B981' },
    ],
    rightHeading: 'Software Career Trajectory',
    rightBullets: [
      'Code reviews & architecture specs (35%)',
      'Feature shipping & debugging (45%)',
      'On-call triage & sprint syncs (20%)',
    ],
    metrics: ['Junior -> Staff', 'Global Remote'],
  },
  datascience: {
    leftHeading: 'Applied Data & ML Studio',
    leftSub: 'Analytics & Modeling Pipeline',
    cards: [
      { badge: 'SQL', title: 'Data Cleaning', line: 'Warehouses · ETL', color: '#3B82F6' },
      { badge: 'ML', title: 'Model Training', line: 'Python · PyTorch', color: '#8B5CF6' },
      { badge: 'ROI', title: 'A/B Testing', line: 'Product Impact', color: '#10B981' },
    ],
    rightHeading: 'Data Science Reality Index',
    rightBullets: [
      '70% data cleaning, SQL & validation',
      '15% model training & leakage checks',
      '15% executive stakeholder decks',
    ],
    metrics: ['AUC 0.91 Target', 'High Demand'],
  },
  doctor: {
    leftHeading: 'Clinical Care & Diagnostics',
    leftSub: 'Hospital Wing Protocols',
    cards: [
      { badge: 'ER', title: 'Rapid Triage', line: 'SpO2 · Airway', color: '#10B981' },
      { badge: 'ECG', title: 'Diagnostics', line: 'Labs & Imaging', color: '#0EA5E9' },
      { badge: 'RX', title: 'Care Plan', line: 'Patient Counseling', color: '#F59E0B' },
    ],
    rightHeading: 'Medical Career Milestones',
    rightBullets: [
      'High-focus rounds & patient histories',
      'Zero-margin diagnostic verification',
      'Long residency -> lifelong respect',
    ],
    metrics: ['MD / MS Track', 'Critical Care'],
  },
  civil: {
    leftHeading: 'Structural & Site Engineering',
    leftSub: 'Infrastructure Execution Stack',
    cards: [
      { badge: 'CAD', title: 'Load Design', line: 'Beams & Footings', color: '#F59E0B' },
      { badge: 'QA', title: 'Concrete Lab', line: 'M30 Slump Test', color: '#3B82F6' },
      { badge: 'BIM', title: 'Site Safety', line: 'BOQ & Contractors', color: '#10B981' },
    ],
    rightHeading: 'Infrastructure Growth Path',
    rightBullets: [
      'Morning blueprint & contractor alignment',
      'Field rebar & curing strength audits',
      'Cost & timeline risk mitigation',
    ],
    metrics: ['SF 1.5x Safety', 'Field + Office'],
  },
  mechanical: {
    leftHeading: 'CAD, Robotics & Manufacturing',
    leftSub: 'Precision Hardware Cycle',
    cards: [
      { badge: '3D', title: 'CAD & FEA', line: 'SolidWorks · ANSYS', color: '#A855F7' },
      { badge: 'CNC', title: 'Fabrication', line: '+/- 0.02mm Tol', color: '#3B82F6' },
      { badge: 'LAB', title: 'Thermal Test', line: 'Vibration & Load', color: '#10B981' },
    ],
    rightHeading: 'Hardware Engineering Arc',
    rightBullets: [
      'Iterative CAD tolerance refinement',
      'Shop-floor tooling & assembly QA',
      'R&D -> EV, Aero & Robotics leads',
    ],
    metrics: ['2.4x Load SF', 'EV & Robotics'],
  },
  cybersecurity: {
    leftHeading: 'Security Operations Center',
    leftSub: 'Zero-Trust Defense Playbook',
    cards: [
      { badge: 'SOC', title: 'SIEM Triage', line: '24/7 Threat Feed', color: '#F43F5E' },
      { badge: 'IAM', title: 'Containment', line: 'Isolate & Revoke', color: '#F59E0B' },
      { badge: 'CVE', title: 'Red Team', line: 'Pen-Test & Patch', color: '#3B82F6' },
    ],
    rightHeading: 'Cyber Defense Readiness',
    rightBullets: [
      'Separate false positives from live exploits',
      'Rapid host isolation under 10 mins',
      'Continuous cloud hardening & audits',
    ],
    metrics: ['Zero Breaches', 'High Resilience'],
  },
  teacher: {
    leftHeading: 'Pedagogy & Classroom Mastery',
    leftSub: 'Student Engagement Framework',
    cards: [
      { badge: 'LAB', title: 'Visual Hooks', line: 'Concept Demos', color: '#FACC15' },
      { badge: 'Q&A', title: 'Check-Ins', line: 'Formative Pulse', color: '#38BDF8' },
      { badge: '1:1', title: 'Mentorship', line: 'Feedback Loops', color: '#10B981' },
    ],
    rightHeading: 'Educator Impact & Craft',
    rightBullets: [
      'Lesson design tailored to curiosity',
      'Live classroom pacing & empathy',
      'Prep hours balanced with deep purpose',
    ],
    metrics: ['30+ Minds/Hr', 'EdTech & School'],
  },
  architect: {
    leftHeading: 'Spatial Design & Sustainable Studio',
    leftSub: 'Concept to Construction Admin',
    cards: [
      { badge: '3D', title: 'Massing Study', line: 'Daylight & Wind', color: '#EC4899' },
      { badge: 'BIM', title: 'Revit Sheets', line: 'Egress & Codes', color: '#3B82F6' },
      { badge: 'MAT', title: 'Site Review', line: 'Facade Detailing', color: '#10B981' },
    ],
    rightHeading: 'Architecture Studio Progression',
    rightBullets: [
      'Client briefs & zoning envelope checks',
      'Studio critiques & 3D render sprints',
      'Built landmarks outlast trends',
    ],
    metrics: ['FAR 2.4 Opt', '380 Lux Goal'],
  },
  entrepreneur: {
    leftHeading: 'Venture Operations & Growth',
    leftSub: 'Product, Runway & Unit Economics',
    cards: [
      { badge: 'PMF', title: 'User Discovery', line: 'Ship & Iterate', color: '#FB923C' },
      { badge: 'CAC', title: 'Unit Margins', line: 'LTV/CAC > 3.0x', color: '#3B82F6' },
      { badge: 'RUN', title: 'Capital Plan', line: '18 Mo Runway', color: '#10B981' },
    ],
    rightHeading: 'Founder Survival Metrics',
    rightBullets: [
      'Weekly customer interviews & retention',
      'Hiring A-players before scaling spend',
      'High uncertainty -> uncapped upside',
    ],
    metrics: ['68% Margin', 'Scale Ready'],
  },
  lawyer: {
    leftHeading: 'Litigation, Counsel & Briefs',
    leftSub: 'Evidence & Contract Architecture',
    cards: [
      { badge: 'LAW', title: 'Precedent Lab', line: 'Statute Research', color: '#818CF8' },
      { badge: 'CLM', title: 'Redline Risk', line: 'Liability Caps', color: '#3B82F6' },
      { badge: 'CRT', title: 'Oral Advocacy', line: 'Cross-Exam Prep', color: '#10B981' },
    ],
    rightHeading: 'Legal Practice & Leverage',
    rightBullets: [
      'Precision reading of 80-page contracts',
      'Structured argument & rebuttal logic',
      'Corporate counsel or courtroom bar',
    ],
    metrics: ['Zero Ambiguity', 'Counsel & Bar'],
  },
  ai_engineer: {
    leftHeading: 'LLM Systems & RAG Evals',
    leftSub: 'Grounding, Speed & Guardrails',
    cards: [
      { badge: 'RAG', title: 'Vector Recall', line: 'Cited Sources', color: '#06B6D4' },
      { badge: 'EVL', title: 'Eval Harness', line: '200-Case Suite', color: '#3B82F6' },
      { badge: 'LAT', title: 'Streaming QA', line: '320ms First Tok', color: '#10B981' },
    ],
    rightHeading: 'AI Engineering Reliability',
    rightBullets: [
      'Measure hallucination rate scientifically',
      'Semantic caching & token budget control',
      'Prompt-injection defense & safe fallbacks',
    ],
    metrics: ['99.6% Grounded', 'Low Latency'],
  },
  uiux: {
    leftHeading: 'Human-Centered Product Design',
    leftSub: 'Flows, Systems & Accessibility',
    cards: [
      { badge: 'UXR', title: 'User Replays', line: 'Spot Friction', color: '#F472B6' },
      { badge: 'A11Y', title: 'WCAG 4.5:1', line: 'Inclusive UI', color: '#3B82F6' },
      { badge: 'FIG', title: 'Token System', line: 'Dev Handoff', color: '#10B981' },
    ],
    rightHeading: 'Product Design Craft',
    rightBullets: [
      'Observe real users before polishing pixels',
      'Design loading, empty & error edge states',
      'Simplicity & clarity drive conversion',
    ],
    metrics: ['+31% Flow Win', 'WCAG AA'],
  },
  finance: {
    leftHeading: 'Audit, Treasury & Capital Risk',
    leftSub: 'Liquidity & Compliance Truth',
    cards: [
      { badge: 'AUD', title: 'Ledger Audit', line: 'Verify Revenue', color: '#22C55E' },
      { badge: 'DSO', title: 'Cash Working', line: '13-Wk Buffer', color: '#3B82F6' },
      { badge: 'RSK', title: 'Rate Hedges', line: '+2% Stress Test', color: '#F59E0B' },
    ],
    rightHeading: 'Financial Stewardship',
    rightBullets: [
      'Spot working capital traps early',
      'Strict IndAS / IFRS statutory discipline',
      'Protect downside before chasing yield',
    ],
    metrics: ['3.2x Coverage', 'Zero Audit Flag'],
  },
  marketing: {
    leftHeading: 'Growth Funnels & Brand Story',
    leftSub: 'Hooks, Attribution & Retention',
    cards: [
      { badge: 'CRT', title: 'Ad Angles', line: 'Buyer Hooks', color: '#FB7185' },
      { badge: 'CRO', title: 'Message Match', line: 'Landing Trust', color: '#3B82F6' },
      { badge: 'ROI', title: 'ROAS 2.8x', line: 'Cohort LTV', color: '#10B981' },
    ],
    rightHeading: 'Scalable Growth Discipline',
    rightBullets: [
      'Align ad promises with honest landing pages',
      'Kill high-click / zero-signup spend fast',
      'Invest in high-retention buyer cohorts',
    ],
    metrics: ['CAC -44%', '2.8x ROAS'],
  },
};

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createStudioWallBoards(
  careerId: string,
  accent: string,
  companyName: string,
  anisotropy: number
): {
  leftBoardTex: THREE.CanvasTexture;
  rightBoardTex: THREE.CanvasTexture;
  posterTexA: THREE.CanvasTexture;
  posterTexB: THREE.CanvasTexture;
} {
  const spec = STUDIO_BOARD_SPECS[careerId] || STUDIO_BOARD_SPECS.software;

  // LEFT BOARD: Bright clean studio board with 3 colorful pillar tiles (matching reference image)
  const lc = document.createElement('canvas');
  lc.width = 768;
  lc.height = 440;
  const lctx = lc.getContext('2d')!;

  lctx.fillStyle = '#1E2536';
  lctx.fillRect(0, 0, 768, 440);
  lctx.fillStyle = '#F8FAFC';
  roundRectPath(lctx, 14, 14, 740, 412, 24);
  lctx.fill();

  lctx.fillStyle = '#0F172A';
  lctx.font = 'bold 30px sans-serif';
  lctx.fillText(spec.leftHeading, 42, 68);

  lctx.fillStyle = '#64748B';
  lctx.font = '600 17px sans-serif';
  lctx.fillText(`${companyName}  ·  ${spec.leftSub}`, 42, 98);

  spec.cards.forEach((card, idx) => {
    const cx = 42 + idx * 234;
    const cy = 128;
    // Soft card backing
    lctx.fillStyle = '#F1F5F9';
    roundRectPath(lctx, cx, cy, 212, 266, 20);
    lctx.fill();

    // Vibrant square tile icon
    lctx.fillStyle = card.color;
    roundRectPath(lctx, cx + 36, cy + 24, 140, 128, 26);
    lctx.fill();

    lctx.fillStyle = '#FFFFFF';
    lctx.font = 'bold 42px sans-serif';
    lctx.textAlign = 'center';
    lctx.fillText(card.badge, cx + 106, cy + 102);

    lctx.fillStyle = '#0F172A';
    lctx.font = 'bold 21px sans-serif';
    lctx.fillText(card.title, cx + 106, cy + 194);

    lctx.fillStyle = '#475569';
    lctx.font = '600 15px sans-serif';
    lctx.fillText(card.line, cx + 106, cy + 228);
    lctx.textAlign = 'left';
  });

  const leftBoardTex = new THREE.CanvasTexture(lc);
  leftBoardTex.colorSpace = THREE.SRGBColorSpace;
  leftBoardTex.anisotropy = anisotropy;

  // RIGHT BOARD: Bright studio analytics & bar chart board (matching reference image)
  const rc = document.createElement('canvas');
  rc.width = 768;
  rc.height = 440;
  const rctx = rc.getContext('2d')!;

  rctx.fillStyle = '#1E2536';
  rctx.fillRect(0, 0, 768, 440);
  rctx.fillStyle = '#F8FAFC';
  roundRectPath(rctx, 14, 14, 740, 412, 24);
  rctx.fill();

  rctx.fillStyle = '#2563EB';
  rctx.font = 'bold 30px sans-serif';
  rctx.fillText(spec.rightHeading, 42, 68);

  rctx.fillStyle = '#334155';
  rctx.font = '600 18px sans-serif';
  spec.rightBullets.forEach((b, i) => {
    rctx.fillStyle = accent;
    rctx.beginPath();
    rctx.arc(48, 122 + i * 44, 5, 0, Math.PI * 2);
    rctx.fill();
    rctx.fillStyle = '#1E293B';
    rctx.fillText(b, 64, 128 + i * 44);
  });

  // Floating metric cards
  spec.metrics.forEach((m, i) => {
    rctx.fillStyle = '#EFF6FF';
    roundRectPath(rctx, 42 + i * 176, 268, 160, 114, 16);
    rctx.fill();
    rctx.strokeStyle = '#BFDBFE';
    rctx.lineWidth = 2;
    rctx.stroke();

    rctx.fillStyle = '#1E3A8A';
    rctx.font = 'bold 17px sans-serif';
    rctx.fillText(m, 58 + i * 176, 316);
    rctx.fillStyle = '#64748B';
    rctx.font = '600 13px sans-serif';
    rctx.fillText(i === 0 ? 'BENCHMARK' : 'REALITY FIT', 58 + i * 176, 348);
  });

  // Ascending colorful 5-bar chart (matching reference image right corner)
  const barColors = ['#FACC15', '#22C55E', '#38BDF8', '#6366F1', '#2563EB'];
  const barHeights = [72, 108, 144, 184, 224];
  barHeights.forEach((bh, i) => {
    const bx = 438 + i * 54;
    const by = 382 - bh;
    rctx.fillStyle = barColors[i];
    roundRectPath(rctx, bx, by, 38, bh, 8);
    rctx.fill();
  });

  const rightBoardTex = new THREE.CanvasTexture(rc);
  rightBoardTex.colorSpace = THREE.SRGBColorSpace;
  rightBoardTex.anisotropy = anisotropy;

  // Abstract framed studio poster A (warm terracotta + ochre + charcoal)
  const pa = document.createElement('canvas');
  pa.width = 256;
  pa.height = 320;
  const pactx = pa.getContext('2d')!;
  pactx.fillStyle = '#F5EFE6';
  pactx.fillRect(0, 0, 256, 320);
  pactx.fillStyle = '#D97706';
  pactx.beginPath();
  pactx.arc(92, 118, 66, 0, Math.PI * 2);
  pactx.fill();
  pactx.fillStyle = '#B91C1C';
  pactx.beginPath();
  pactx.arc(166, 204, 72, 0, Math.PI * 2);
  pactx.fill();
  pactx.fillStyle = '#0F172A';
  pactx.fillRect(36, 170, 56, 110);
  const posterTexA = new THREE.CanvasTexture(pa);
  posterTexA.colorSpace = THREE.SRGBColorSpace;
  posterTexA.anisotropy = anisotropy;

  // Abstract framed studio poster B (warm amber + clean geometric rings)
  const pb = document.createElement('canvas');
  pb.width = 256;
  pb.height = 320;
  const pbctx = pb.getContext('2d')!;
  pbctx.fillStyle = '#FEF3C7';
  pbctx.fillRect(0, 0, 256, 320);
  pbctx.strokeStyle = '#0F172A';
  pbctx.lineWidth = 6;
  for (let r = 24; r <= 120; r += 18) {
    pbctx.beginPath();
    pbctx.arc(165, 165, r, 0, Math.PI * 2);
    pbctx.stroke();
  }
  pbctx.fillStyle = accent;
  pbctx.fillRect(28, 36, 68, 248);
  const posterTexB = new THREE.CanvasTexture(pb);
  posterTexB.colorSpace = THREE.SRGBColorSpace;
  posterTexB.anisotropy = anisotropy;

  return { leftBoardTex, rightBoardTex, posterTexA, posterTexB };
}

interface CareerDioramaWallSpec {
  pitTitle: string;
  pitCode: string;
  burnoutPct: number;
  burnoutLabel: string;
  stickyNotes: [string, string, string, string, string, string];
  growthHeading: string;
  barColors: [string, string, string, string, string];
}

const CAREER_DIORAMA_SPECS: Record<string, CareerDioramaWallSpec> = {
  software: {
    pitTitle: 'development pit',
    pitCode: '</>  TS · K8s · CI/CD',
    burnoutPct: 68,
    burnoutLabel: 'ON-CALL & BUG CRUNCH',
    stickyNotes: ['Fix P0 Auth', 'PR Review x4', 'Canary 10%', 'Merge API', 'Unit Tests', 'Tech Debt'],
    growthHeading: 'SYSTEMS IMPACT',
    barColors: ['#38BDF8', '#2DD4BF', '#FACC15', '#FB923C', '#A855F7'],
  },
  datascience: {
    pitTitle: 'analytics & sql lab',
    pitCode: 'SELECT * FROM cohorts',
    burnoutPct: 54,
    burnoutLabel: 'DIRTY DATA & RE-RUNS',
    stickyNotes: ['Clean Nulls', 'Drop Leakage', 'SQL Funnel', 'AUC 0.91', 'A/B Test', 'Exec Deck'],
    growthHeading: 'MODEL & ROI LIFT',
    barColors: ['#38BDF8', '#60A5FA', '#34D399', '#FBBF24', '#818CF8'],
  },
  doctor: {
    pitTitle: 'emergency triage bay',
    pitCode: 'ECG · SpO2 · STAT',
    burnoutPct: 86,
    burnoutLabel: '24H SHIFT & LIFE STAKES',
    stickyNotes: ['Triage Bed 2', '12-Lead ECG', 'Troponin Lab', 'O2 Protocol', 'Ward Rounds', 'Chart Signoff'],
    growthHeading: 'CLINICAL OUTCOMES',
    barColors: ['#10B981', '#34D399', '#38BDF8', '#FBBF24', '#F97316'],
  },
  civil: {
    pitTitle: 'structural site deck',
    pitCode: 'M30 · SF 1.5x · BIM',
    burnoutPct: 62,
    burnoutLabel: 'SITE HEAT & DEADLINES',
    stickyNotes: ['Slump Test', 'Rebar Audit', 'Beam Pour', 'BOQ Check', 'Safety Walk', 'Client Sign'],
    growthHeading: 'BUILD PROGRESS',
    barColors: ['#F59E0B', '#FB923C', '#38BDF8', '#10B981', '#6366F1'],
  },
  mechanical: {
    pitTitle: 'cad & robotics pit',
    pitCode: 'CNC ±0.02mm · FEA',
    burnoutPct: 58,
    burnoutLabel: 'PROTOTYPE ITERATIONS',
    stickyNotes: ['FEA Stress', 'CNC G-Code', 'Torque 42Nm', 'Thermal Run', 'BOM Cost', 'QA Bench'],
    growthHeading: 'PRODUCTION YIELD',
    barColors: ['#A855F7', '#818CF8', '#38BDF8', '#2DD4BF', '#F59E0B'],
  },
  cybersecurity: {
    pitTitle: 'soc defense pit',
    pitCode: 'SIEM · ZERO TRUST',
    burnoutPct: 79,
    burnoutLabel: 'ALERT FATIGUE & PAGER',
    stickyNotes: ['Isolate Host', 'Revoke IAM', 'Block C2 IP', 'Patch CVE', 'SOC Triage', 'Audit Log'],
    growthHeading: 'THREAT CONTAINMENT',
    barColors: ['#F43F5E', '#FB7185', '#F59E0B', '#38BDF8', '#10B981'],
  },
  teacher: {
    pitTitle: 'live classroom hub',
    pitCode: 'ENGAGE · LAB · QUIZ',
    burnoutPct: 64,
    burnoutLabel: 'GRADING & PREP HOURS',
    stickyNotes: ['Visual Hook', 'Group Lab', 'Exit Ticket', 'Parent Note', 'Grade Papers', '1:1 Help'],
    growthHeading: 'STUDENT MASTERY',
    barColors: ['#FACC15', '#4ADE80', '#38BDF8', '#A855F7', '#F97316'],
  },
  architect: {
    pitTitle: '3d design studio',
    pitCode: 'FAR 2.4 · 380 LUX',
    burnoutPct: 71,
    burnoutLabel: 'STUDIO CRITS & REDRAW',
    stickyNotes: ['Massing 3D', 'Sun Study', 'Fire Egress', 'Revit Sheet', 'Client Deck', 'Site Visit'],
    growthHeading: 'STUDIO DELIVERY',
    barColors: ['#EC4899', '#A855F7', '#38BDF8', '#2DD4BF', '#FBBF24'],
  },
  entrepreneur: {
    pitTitle: 'marketing strategy',
    pitCode: 'LTV/CAC > 3x · RUNWAY',
    burnoutPct: 84,
    burnoutLabel: 'RUNWAY & PIVOT STRESS',
    stickyNotes: ['User Calls', 'Ship v1.2', 'Ad Funnel', 'Burn Check', 'Pitch Deck', 'Close Deal'],
    growthHeading: 'REVENUE & RUNWAY',
    barColors: ['#FB923C', '#FACC15', '#34D399', '#38BDF8', '#6366F1'],
  },
  lawyer: {
    pitTitle: 'courtroom & case pit',
    pitCode: 'BRIEF · REDLINE · BAR',
    burnoutPct: 76,
    burnoutLabel: 'BILLABLE HOURS & TRIALS',
    stickyNotes: ['Case Cite', 'Exclude Hearsay', 'Cap Liability', 'Deposition', 'Oral Arg', 'Client Memo'],
    growthHeading: 'CASE WIN LEVERAGE',
    barColors: ['#818CF8', '#6366F1', '#38BDF8', '#10B981', '#F59E0B'],
  },
  ai_engineer: {
    pitTitle: 'llm & rag eval lab',
    pitCode: 'RAG · EVALS · <350ms',
    burnoutPct: 73,
    burnoutLabel: 'MODEL DRIFT & EDGE CASES',
    stickyNotes: ['RAG Citations', '200-Case Eval', 'Cut Latency', 'Token Budget', 'Prompt Guard', 'Canary 10%'],
    growthHeading: 'EVAL PASS RATE',
    barColors: ['#06B6D4', '#38BDF8', '#22D3EE', '#10B981', '#6366F1'],
  },
  uiux: {
    pitTitle: 'product & ux studio',
    pitCode: 'FIGMA · WCAG AA · FLOW',
    burnoutPct: 64,
    burnoutLabel: 'REVISIONS & SCOPE CREEP',
    stickyNotes: ['User Replay', 'WCAG 4.5:1', 'Guest Flow', 'Error State', 'Figma Tokens', 'Critique Sync'],
    growthHeading: 'USABILITY LIFT',
    barColors: ['#F472B6', '#EC4899', '#38BDF8', '#2DD4BF', '#A855F7'],
  },
  finance: {
    pitTitle: 'audit & capital desk',
    pitCode: 'DSO · 13-WK CASH · IFRS',
    burnoutPct: 78,
    burnoutLabel: 'QUARTER-END CLOSE HOURS',
    stickyNotes: ['Check DSO', 'Cash Buffer', 'Rate Hedge', 'IndAS Audit', 'DCF Model', 'CFO Memo'],
    growthHeading: 'LIQUIDITY MARGIN',
    barColors: ['#22C55E', '#10B981', '#38BDF8', '#F59E0B', '#6366F1'],
  },
  marketing: {
    pitTitle: 'growth & funnel pit',
    pitCode: 'ROAS 2.8x · CAC · A/B',
    burnoutPct: 75,
    burnoutLabel: 'TARGET QUOTA & CREATIVE',
    stickyNotes: ['Ad-Page Match', 'A/B 3 Hooks', 'Cut Dead Ad', 'Cohort LTV', 'Day-1 Email', 'ROAS Check'],
    growthHeading: 'FUNNEL CONVERSION',
    barColors: ['#FB7185', '#F43F5E', '#FB923C', '#38BDF8', '#10B981'],
  },
};

export function createDioramaWallSet(
  careerId: string,
  accent: string,
  anisotropy: number
): {
  pitSignTex: THREE.CanvasTexture;
  burnoutKanbanTex: THREE.CanvasTexture;
  growthChartTex: THREE.CanvasTexture;
} {
  const spec = CAREER_DIORAMA_SPECS[careerId] || CAREER_DIORAMA_SPECS.software;

  // 1. Left Diorama Plaque (e.g. "development pit </>" with sticky tabs like reference image)
  const pc = document.createElement('canvas');
  pc.width = 512;
  pc.height = 320;
  const pctx = pc.getContext('2d')!;
  pctx.fillStyle = '#243154';
  roundRectPath(pctx, 0, 0, 512, 320, 24);
  pctx.fill();
  pctx.strokeStyle = accent;
  pctx.lineWidth = 6;
  roundRectPath(pctx, 10, 10, 492, 300, 20);
  pctx.stroke();

  pctx.fillStyle = '#F8FAFC';
  pctx.font = 'bold 34px sans-serif';
  pctx.fillText(spec.pitTitle, 32, 64);

  // Big vibrant code/domain tile + sticky note accents
  pctx.fillStyle = '#141B33';
  roundRectPath(pctx, 32, 90, 448, 194, 18);
  pctx.fill();

  pctx.fillStyle = accent;
  pctx.font = 'bold 28px monospace';
  pctx.fillText(spec.pitCode, 54, 165);

  const tabColors = ['#FACC15', '#34D399', '#FB923C'];
  tabColors.forEach((tc, i) => {
    pctx.fillStyle = tc;
    roundRectPath(pctx, 54 + i * 136, 198, 118, 60, 10);
    pctx.fill();
    pctx.fillStyle = '#0F172A';
    pctx.font = 'bold 14px sans-serif';
    pctx.fillText(spec.stickyNotes[i], 64 + i * 136, 234);
  });

  const pitSignTex = new THREE.CanvasTexture(pc);
  pitSignTex.colorSpace = THREE.SRGBColorSpace;
  pitSignTex.anisotropy = anisotropy;

  // 2. Center-Back Burnout Meter + Kanban Sticky Note Board (exact visual soul of image_de3ec071.png)
  const bc = document.createElement('canvas');
  bc.width = 768;
  bc.height = 420;
  const bctx = bc.getContext('2d')!;
  bctx.fillStyle = '#2A438A';
  bctx.fillRect(0, 0, 768, 420);

  // Burnout Meter Dial on left side
  bctx.fillStyle = '#182754';
  roundRectPath(bctx, 20, 24, 210, 372, 22);
  bctx.fill();

  bctx.strokeStyle = '#334155';
  bctx.lineWidth = 22;
  bctx.beginPath();
  bctx.arc(125, 165, 68, Math.PI * 0.85, Math.PI * 2.15);
  bctx.stroke();

  const sweepEnd = Math.PI * 0.85 + (Math.PI * 1.3 * spec.burnoutPct) / 100;
  const grad = bctx.createLinearGradient(55, 165, 195, 165);
  grad.addColorStop(0, '#FACC15');
  grad.addColorStop(0.55, '#F97316');
  grad.addColorStop(1, '#EF4444');
  bctx.strokeStyle = grad;
  bctx.lineWidth = 22;
  bctx.beginPath();
  bctx.arc(125, 165, 68, Math.PI * 0.85, sweepEnd);
  bctx.stroke();

  bctx.fillStyle = '#F8FAFC';
  bctx.textAlign = 'center';
  bctx.font = 'bold 30px monospace';
  bctx.fillText(`${spec.burnoutPct}%`, 125, 175);
  bctx.font = 'bold 20px sans-serif';
  bctx.fillText('burnout meter', 125, 258);
  bctx.fillStyle = '#FBBF24';
  bctx.font = 'bold 12px monospace';
  bctx.fillText(spec.burnoutLabel, 125, 290);

  // Horizontal secondary burnout bar at bottom
  bctx.fillStyle = '#0F172A';
  roundRectPath(bctx, 42, 326, 166, 28, 12);
  bctx.fill();
  bctx.fillStyle = '#FB7185';
  roundRectPath(bctx, 46, 330, Math.round((158 * spec.burnoutPct) / 100), 20, 9);
  bctx.fill();

  // Kanban Sticky-Note Board on right side
  bctx.textAlign = 'left';
  bctx.fillStyle = '#F8FAFC';
  roundRectPath(bctx, 250, 24, 496, 372, 22);
  bctx.fill();

  bctx.fillStyle = '#0F172A';
  bctx.font = 'bold 24px sans-serif';
  bctx.fillText('DAILY REALITY KANBAN', 274, 62);

  const noteBg = ['#FEF08A', '#BBF7D0', '#BAE6FD', '#FED7AA', '#DDD6FE', '#FDE68A'];
  const pinColor = ['#EF4444', '#2563EB', '#10B981', '#F97316', '#8B5CF6', '#EC4899'];
  spec.stickyNotes.forEach((txt, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const nx = 274 + col * 156;
    const ny = 84 + row * 146;
    bctx.fillStyle = noteBg[idx];
    roundRectPath(bctx, nx, ny, 140, 128, 12);
    bctx.fill();
    bctx.fillStyle = pinColor[idx];
    bctx.beginPath();
    bctx.arc(nx + 70, ny + 18, 8, 0, Math.PI * 2);
    bctx.fill();

    bctx.fillStyle = '#0F172A';
    bctx.font = 'bold 16px sans-serif';
    bctx.fillText(txt, nx + 14, ny + 62);
    bctx.fillStyle = '#475569';
    bctx.fillRect(nx + 14, ny + 80, 96, 6);
    bctx.fillRect(nx + 14, ny + 96, 72, 6);
  });

  const burnoutKanbanTex = new THREE.CanvasTexture(bc);
  burnoutKanbanTex.colorSpace = THREE.SRGBColorSpace;
  burnoutKanbanTex.anisotropy = anisotropy;

  // 3. Right Growth & Trajectory Chart (rising orange line + rainbow bars like reference image)
  const gc = document.createElement('canvas');
  gc.width = 512;
  gc.height = 320;
  const gctx = gc.getContext('2d')!;
  gctx.fillStyle = '#1E293B';
  roundRectPath(gctx, 0, 0, 512, 320, 24);
  gctx.fill();
  gctx.fillStyle = '#F8FAFC';
  roundRectPath(gctx, 12, 12, 488, 296, 18);
  gctx.fill();

  gctx.fillStyle = '#0F172A';
  gctx.font = 'bold 24px sans-serif';
  gctx.fillText(spec.growthHeading, 32, 54);

  const heights = [62, 95, 130, 165, 200];
  heights.forEach((h, i) => {
    gctx.fillStyle = spec.barColors[i];
    roundRectPath(gctx, 48 + i * 86, 274 - h, 58, h, 10);
    gctx.fill();
  });

  gctx.strokeStyle = '#F97316';
  gctx.lineWidth = 8;
  gctx.lineCap = 'round';
  gctx.beginPath();
  gctx.moveTo(56, 210);
  gctx.lineTo(155, 155);
  gctx.lineTo(240, 170);
  gctx.lineTo(340, 96);
  gctx.lineTo(445, 58);
  gctx.stroke();

  const growthChartTex = new THREE.CanvasTexture(gc);
  growthChartTex.colorSpace = THREE.SRGBColorSpace;
  growthChartTex.anisotropy = anisotropy;

  return { pitSignTex, burnoutKanbanTex, growthChartTex };
}
