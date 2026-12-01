import { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Database,
  Globe2,
  Layers,
  Play,
  Terminal,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { CAREER_WEBSITES, DISTRICTS } from '../data/careerKnowledge';
import type { CareerId, DataScienceProgress, LanguageMode } from '../types/career';

interface CareerWebsiteModalProps {
  initialCareer: CareerId;
  language: LanguageMode;
  dsProgress: DataScienceProgress;
  onUpdateDsProgress: (next: DataScienceProgress) => void;
  onJumpToDistrict: (careerId: CareerId) => void;
  onStartShift: (careerId: CareerId) => void;
  onClose: () => void;
}

const SAMPLE_CUSTOMERS = [
  { id: 'C-104', segment: 'Enterprise', mrr: 1200, tickets: 7, churned: 1, exit_survey: 'Too slow' },
  { id: 'C-109', segment: 'Enterprise', mrr: 980, tickets: 2, churned: 0, exit_survey: 'NULL' },
  { id: 'C-112', segment: 'SMB', mrr: 190, tickets: 5, churned: 1, exit_survey: 'Pricing' },
  { id: 'C-118', segment: 'Mid-Market', mrr: 540, tickets: 1, churned: 0, exit_survey: 'NULL' },
  { id: 'C-125', segment: 'Enterprise', mrr: 99999, tickets: 0, churned: 0, exit_survey: 'NULL' },
];

export default function CareerWebsiteModal({
  initialCareer,
  language,
  dsProgress,
  onUpdateDsProgress,
  onJumpToDistrict,
  onStartShift,
  onClose,
}: CareerWebsiteModalProps) {
  const isTe = language === 'te';
  const [careerId, setCareerId] = useState<CareerId>(initialCareer);

  // Data Science 6-Step Workstation State
  const [dsTab, setDsTab] = useState<'brief' | 'data' | 'sql' | 'analysis' | 'model' | 'present'>('brief');
  const [sqlInput, setSqlInput] = useState(
    'SELECT segment, COUNT(*) AS users, AVG(mrr) AS avg_mrr FROM customers WHERE churned = 1 GROUP BY segment;'
  );
  const [sqlOutput, setSqlOutput] = useState<string[][] | null>(null);
  const [includeLeakage, setIncludeLeakage] = useState(false);

  // Software PR & Latency State
  const [swFixes, setSwFixes] = useState({ index: false, pool: false, cache: false });

  // Doctor Differential State
  const [medSymptom, setMedSymptom] = useState<'chest' | 'fever' | 'dizziness'>('chest');

  // Civil Beam & Concrete Mix State
  const [civSpan, setCivSpan] = useState(8);
  const [civGrade, setCivGrade] = useState<'M25' | 'M35' | 'M45'>('M35');

  // Mechanical Mass/Thrust State
  const [robBattery, setRobBattery] = useState<'4S' | '6S'>('6S');
  const [robFrame, setRobFrame] = useState<'carbon' | 'aluminum'>('carbon');

  // Cybersecurity SOC Forensics State
  const [socAction, setSocAction] = useState<Record<string, 'block' | 'allow' | null>>({
    e1: null,
    e2: null,
    e3: null,
  });

  // Teacher Lesson Split State
  const [teachLecturePct, setTeachLecturePct] = useState(50);

  // Architect Daylight vs Cooling State
  const [archGlazing, setArchGlazing] = useState(48);
  const [archLouvers, setArchLouvers] = useState(true);

  // Entrepreneur Unit Economics State
  const [calcArpu, setCalcArpu] = useState(120);
  const [calcCac, setCalcCac] = useState(480);
  const [calcChurn, setCalcChurn] = useState(4.5);

  // Lawyer Clause Redline State
  const [lawClause, setLawClause] = useState<'uncapped' | 'capped' | 'notice'>('uncapped');

  // AI Engineer RAG vs Hallucination State
  const [aiTopK, setAiTopK] = useState(5);
  const [aiTemp, setAiTemp] = useState(0.2);

  // UI/UX Accessibility Contrast & Flow State
  const [uxSteps, setUxSteps] = useState(3);
  const [uxContrastOk, setUxContrastOk] = useState(true);

  // Finance Audit & Liquidity State
  const [finDebtRatio, setFinDebtRatio] = useState(2.2);
  const [finReserveMo, setFinReserveMo] = useState(9);

  // Marketing ROAS Funnel State
  const [mktHookFixed, setMktHookFixed] = useState(true);
  const [mktAdBudget, setMktAdBudget] = useState(40);

  const site = CAREER_WEBSITES[careerId];
  const district = DISTRICTS[careerId];

  const runSql = () => {
    soundEngine.playClick();
    const q = sqlInput.toLowerCase();
    const nextQueries = Array.from(new Set([...dsProgress.queriesRun, sqlInput.slice(0, 48)]));
    onUpdateDsProgress({ ...dsProgress, queriesRun: nextQueries });

    if (q.includes('segment')) {
      setSqlOutput([
        ['Enterprise', '142 churned', '$1,140 avg MRR'],
        ['Mid-Market', '86 churned', '$510 avg MRR'],
        ['SMB', '219 churned', '$185 avg MRR'],
      ]);
    } else if (q.includes('ticket')) {
      setSqlOutput([
        ['tickets >= 4', '68% churn rate', 'High Risk'],
        ['tickets < 4', '14% churn rate', 'Low Risk'],
      ]);
    } else {
      setSqlOutput([
        ['Total Accounts', '2,400', 'Active + Churned'],
        ['Overall Churn', '18.6%', 'Q3 Baseline'],
      ]);
    }
  };

  const pinFinding = (finding: string) => {
    soundEngine.playClick();
    const next = Array.from(new Set([...dsProgress.pinnedInsights, finding]));
    onUpdateDsProgress({ ...dsProgress, pinnedInsights: next });
  };

  const trainChurnModel = () => {
    soundEngine.playSuccess();
    const cleanDataBonus = (dsProgress.cleanedNulls ? 0.04 : 0) + (dsProgress.cleanedOutliers ? 0.04 : 0);
    if (includeLeakage) {
      onUpdateDsProgress({
        ...dsProgress,
        excludedLeakage: false,
        modelTrained: true,
        modelAccuracy: 99,
        modelRecall: 98,
      });
    } else {
      const acc = Math.round((0.8 + cleanDataBonus) * 100);
      const rec = Math.round((0.77 + cleanDataBonus) * 100);
      onUpdateDsProgress({
        ...dsProgress,
        excludedLeakage: true,
        modelTrained: true,
        modelAccuracy: acc,
        modelRecall: rec,
      });
    }
  };

  // Derived Software Latency
  const swLatency = 540 - (swFixes.index ? 240 : 0) - (swFixes.pool ? 130 : 0) - (swFixes.cache ? 115 : 0);

  // Derived Civil Safety Factor
  const gradeStrength = civGrade === 'M45' ? 45 : civGrade === 'M35' ? 35 : 25;
  const civSafety = (gradeStrength / (civSpan * 2.1)).toFixed(2);

  // Derived Mechanical
  const totalMassG = (robFrame === 'carbon' ? 680 : 1040) + (robBattery === '6S' ? 520 : 360) + 320;
  const maxThrustG = robBattery === '6S' ? 3200 : 2100;
  const thrustRatio = (maxThrustG / totalMassG).toFixed(2);

  // Derived Teacher Retention
  const practicePct = 100 - teachLecturePct;
  const teachRetention = Math.min(92, Math.round(32 + practicePct * 0.68 - Math.max(0, teachLecturePct - 65) * 0.4));

  // Derived Architect Daylight & HVAC
  const daylightScore = Math.min(98, Math.round(25 + archGlazing * 0.9));
  const hvacLoad = Math.round(archGlazing * (archLouvers ? 0.65 : 1.25));

  // Derived Entrepreneur
  const ltv = Math.round((calcArpu * 0.75) / (calcChurn / 100));
  const ltvCac = (ltv / Math.max(1, calcCac)).toFixed(1);

  const workbenchTitles: Record<CareerId, string> = isTe
    ? {
        software: 'ఇంటరాక్టివ్ PR రివ్యూ & API లేటెన్సీ ప్రొఫైలర్',
        ai_engineer: 'ఇంటరాక్టివ్ LLM RAG ఎవాల్యుయేషన్ & గార్డ్‌రెయిల్ ల్యాబ్',
        datascience: 'ఇంటరాక్టివ్ డేటా సైన్స్ వర్క్‌స్టేషన్ (బ్రీఫ్ → క్లీన్ → SQL → ఇన్‌సైట్స్ → ట్రైన్ → ప్రజెంట్)',
        uiux: 'ఇంటరాక్టివ్ UX యూజబిలిటీ & WCAG కాంట్రాస్ట్ స్టూడియో',
        doctor: 'ఇంటరాక్టివ్ క్లినికల్ డిఫరెన్షియల్ & డయాగ్నోస్టిక్ ఎక్స్‌ప్లోరర్',
        civil: 'ఇంటరాక్టివ్ స్ట్రక్చరల్ స్పాన్ & కాంక్రీట్ సేఫ్టీ కాలిక్యులేటర్',
        mechanical: 'ఇంటరాక్టివ్ ఛాసిస్ మాస్, థ్రస్ట్ & థర్మల్ మార్జిన్ ల్యాబ్',
        cybersecurity: 'ఇంటరాక్టివ్ SIEM లాగ్ ఫోరెన్సిక్స్ & థ్రెట్ ట్రయాజ్ కన్సోల్',
        finance: 'ఇంటరాక్టివ్ ఆడిట్ లిక్విడిటీ & డెట్ కవెనంట్ టెర్మినల్',
        marketing: 'ఇంటరాక్టివ్ గ్రోత్ ఫన్నెల్, CTR & ROAS సిమ్యులేటర్',
        teacher: 'ఇంటరాక్టివ్ లెసన్ పేసింగ్ & స్టూడెంట్ మాస్టరీ సిమ్యులేటర్',
        architect: 'ఇంటరాక్టివ్ గ్లేజింగ్, సోలార్ లూవర్ & డేలైట్ కోడ్ సిమ్యులేటర్',
        entrepreneur: 'ఇంటరాక్టివ్ వెంచర్ యూనిట్ ఎకనామిక్స్ & రన్‌వే సిమ్యులేటర్',
        lawyer: 'ఇంటరాక్టివ్ ఎంటర్‌ప్రైజ్ కాంట్రాక్ట్ రెడ్‌లైన్ & రిస్క్ ఆడిటర్',
      }
    : {
        software: 'Interactive PR Review & API Latency Profiler',
        ai_engineer: 'Interactive LLM RAG Evaluation & Guardrail Lab',
        datascience: 'Interactive Data Science Company Workstation (Brief → Clean → SQL → Insights → Train → Present)',
        uiux: 'Interactive UX Checkout Flow & WCAG Contrast Studio',
        doctor: 'Interactive Clinical Differential & Diagnostic Explorer',
        civil: 'Interactive Structural Span & Concrete Grade Safety Calculator',
        mechanical: 'Interactive Chassis Mass, Actuator Thrust & Thermal Margin Lab',
        cybersecurity: 'Interactive SIEM Log Forensics & Threat Triage Console',
        finance: 'Interactive Audit Liquidity & Debt Covenant Terminal',
        marketing: 'Interactive Growth Funnel, Hook CTR & ROAS Simulator',
        teacher: 'Interactive Lesson Pacing & Active Mastery Simulator',
        architect: 'Interactive Glazing, Solar Louver & Daylight Code Simulator',
        entrepreneur: 'Interactive Venture Unit Economics & Runway Simulator',
        lawyer: 'Interactive Enterprise Contract Redline & Risk Auditor',
      };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-3 sm:p-5 overflow-hidden">
      <div className="w-full max-w-6xl h-[90vh] flex flex-col rounded-2xl border border-slate-700 bg-[#080F22] shadow-2xl overflow-hidden">
        {/* Top Browser Bar & 14-Career Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#050A16] border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto custom-scroll pb-1 max-w-full lg:max-w-[74%]">
            {(Object.keys(CAREER_WEBSITES) as CareerId[]).map((id) => {
              const s = CAREER_WEBSITES[id];
              const d = DISTRICTS[id];
              const active = id === careerId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setCareerId(id);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-slate-800 text-white border border-slate-600'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                  {s.companyName}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden xl:inline font-mono text-[11px] text-slate-500 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
              {site.domainUrl}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close career website"
              className="p-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Website Body */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5 sm:p-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: district.color }}>
                <Globe2 className="w-3.5 h-3.5" />
                {site.companyName} · {isTe ? district.nameTe : district.shortName}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 leading-tight">
                {isTe ? site.heroHeadlineTe : site.heroHeadlineEn}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isTe ? district.shiftSummaryTe : site.missionEn}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onJumpToDistrict(careerId);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-100 whitespace-nowrap cursor-pointer"
              >
                {isTe ? '3D ఆఫీస్‌కు వెళ్ళు' : 'Visit 3D Workplace'}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                  onStartShift(careerId);
                }}
                className="px-4 py-2.5 rounded-xl text-[#060B19] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                style={{ backgroundColor: district.color }}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isTe ? '60s వర్చువల్ షిఫ్ట్' : 'Start 60s Virtual Shift'}
              </button>
            </div>
          </div>

          {/* Reality Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {site.realityMetrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <span className="text-xs text-slate-400">{m.label}</span>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-50">{m.value}</p>
                <p className="mt-1 text-xs text-slate-400">{m.note}</p>
              </div>
            ))}
          </div>

          {/* INTERACTIVE DOMAIN WORKBENCH FOR ALL 10 CAREERS */}
          <div className="rounded-2xl border border-slate-700/80 bg-[#050A16] p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Terminal className="w-4 h-4" style={{ color: district.color }} />
              {workbenchTitles[careerId]}
            </h3>

            {/* 1. SOFTWARE DEVELOPER */}
            {careerId === 'software' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2.5">
                  <p className="text-slate-300">Toggle production PR optimizations to bring API p95 latency under 80ms:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'index' as const, label: 'Add Composite DB Index (-240ms)' },
                      { key: 'pool' as const, label: 'Enable PgBouncer Pool (-130ms)' },
                      { key: 'cache' as const, label: 'Cache Hot Read Key in Redis (-115ms)' },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setSwFixes((prev) => ({ ...prev, [opt.key]: !prev[opt.key] }));
                        }}
                        className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                          swFixes[opt.key]
                            ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-[#00F5D4]'
                            : 'border-slate-800 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block">Checkout Endpoint p95 Latency</span>
                    <p className={`font-mono text-2xl font-bold mt-1 ${swLatency <= 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {swLatency} ms
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-400">
                    {swLatency <= 80 ? 'SLO PASS (<80ms)' : 'SLO BREACH'}
                  </span>
                </div>
              </div>
            )}

            {/* 2. DATA SCIENCE (FULL 6-STEP WORKSTATION) */}
            {careerId === 'datascience' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 border-b border-slate-800 pb-3">
                  {(
                    [
                      ['brief', isTe ? '1. బ్రీఫ్' : '1. Brief'],
                      ['data', isTe ? '2. డేటా క్లీన్' : '2. Clean Data'],
                      ['sql', isTe ? '3. SQL కన్సోల్' : '3. SQL Console'],
                      ['analysis', isTe ? '4. ఇన్‌సైట్స్' : '4. Pinned Insights'],
                      ['model', isTe ? '5. మోడల్ ట్రైన్' : '5. Train Churn Model'],
                      ['present', isTe ? '6. ప్రజెంట్' : '6. Present'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setDsTab(id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        dsTab === id ? 'bg-[#38BDF8] text-[#060B19]' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {dsTab === 'brief' && (
                  <div className="text-sm text-slate-300 space-y-2">
                    <p className="font-semibold text-slate-100">
                      {isTe ? 'నెక్సస్‌మైండ్ VP ప్రోడక్ట్ నుండి ఎగ్జిక్యూటివ్ బ్రీఫ్:' : 'Executive Brief from NexusMind VP of Product:'}
                    </p>
                    <p>
                      {isTe
                        ? 'గత త్రైమాసికంలో ఎంటర్‌ప్రైజ్ కస్టమర్ చర్న్ 18.6% కు పెరిగింది. ముందుగా customers టేబుల్‌లోని లోపాలను సరిదిద్ది, SQL తో కారణాలను విశ్లేషించి, డేటా లీకేజ్ లేకుండా మోడల్‌ను ట్రైన్ చేసి మీ సిఫార్సును సమర్పించండి.'
                        : 'Enterprise customer churn rose to 18.6% last quarter. Clean the raw customers table, query churn cohorts with SQL, pin 2 evidence-backed insights, train a churn classifier WITHOUT data leakage, and submit your retention recommendation.'}
                    </p>
                  </div>
                )}

                {dsTab === 'data' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onUpdateDsProgress({ ...dsProgress, cleanedNulls: true });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          dsProgress.cleanedNulls
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                            : 'border-slate-700 bg-slate-900 text-slate-200'
                        }`}
                      >
                        {dsProgress.cleanedNulls ? '✓ Imputed NULL exit_survey strings' : 'Fix NULL Values'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onUpdateDsProgress({ ...dsProgress, cleanedOutliers: true });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          dsProgress.cleanedOutliers
                            ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                            : 'border-slate-700 bg-slate-900 text-slate-200'
                        }`}
                      >
                        {dsProgress.cleanedOutliers ? '✓ Filtered $99,999 MRR outlier' : 'Remove MRR Outliers'}
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400">
                            <th className="py-2 pr-3">id</th>
                            <th className="py-2 pr-3">segment</th>
                            <th className="py-2 pr-3">mrr</th>
                            <th className="py-2 pr-3">tickets</th>
                            <th className="py-2 pr-3">churned</th>
                            <th className="py-2">exit_survey (post-churn!)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SAMPLE_CUSTOMERS.map((r) => (
                            <tr key={r.id} className="border-b border-slate-800/60 text-slate-200">
                              <td className="py-1.5 pr-3">{r.id}</td>
                              <td className="py-1.5 pr-3">{r.segment}</td>
                              <td className="py-1.5 pr-3">
                                {r.mrr === 99999 && dsProgress.cleanedOutliers ? '$1,100 (capped)' : `$${r.mrr}`}
                              </td>
                              <td className="py-1.5 pr-3">{r.tickets}</td>
                              <td className="py-1.5 pr-3">{r.churned}</td>
                              <td className="py-1.5 text-amber-300">
                                {r.exit_survey === 'NULL' && dsProgress.cleanedNulls ? 'N/A (cleaned)' : r.exit_survey}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {dsTab === 'sql' && (
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={sqlInput}
                        onChange={(e) => setSqlInput(e.target.value)}
                        className="flex-1 font-mono text-xs rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-[#38BDF8]"
                      />
                      <button
                        type="button"
                        onClick={runSql}
                        className="px-4 py-2 rounded-lg bg-[#38BDF8] text-[#060B19] text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        Run SQL
                      </button>
                    </div>
                    {sqlOutput && (
                      <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 space-y-2">
                        {sqlOutput.map((row, idx) => (
                          <div key={idx} className="flex items-center justify-between font-mono text-xs text-slate-200">
                            <span>{row.join('  |  ')}</span>
                            <button
                              type="button"
                              onClick={() => pinFinding(row.join(' — '))}
                              className="text-[#00F5D4] hover:underline text-[11px] cursor-pointer"
                            >
                              + Pin Insight
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {dsTab === 'analysis' && (
                  <div className="space-y-2 text-xs">
                    <p className="text-slate-400">
                      Pinned findings from your SQL exploration ({dsProgress.pinnedInsights.length} pinned):
                    </p>
                    {dsProgress.pinnedInsights.length === 0 ? (
                      <p className="text-amber-300">Run a SQL query in Step 3 and click &ldquo;+ Pin Insight&rdquo;.</p>
                    ) : (
                      <ul className="space-y-1.5">
                        {dsProgress.pinnedInsights.map((item) => (
                          <li key={item} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-slate-100 font-mono">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {dsTab === 'model' && (
                  <div className="space-y-3 text-xs">
                    <label className="flex items-center gap-2 text-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeLeakage}
                        onChange={(e) => setIncludeLeakage(e.target.checked)}
                        className="accent-rose-500"
                      />
                      Include <code>exit_survey</code> feature column during training (Warning: check for data leakage!)
                    </label>
                    <button
                      type="button"
                      onClick={trainChurnModel}
                      className="px-4 py-2 rounded-lg bg-[#38BDF8] text-[#060B19] font-bold cursor-pointer"
                    >
                      Train Logistic Regression Churn Model
                    </button>
                    {dsProgress.modelTrained && (
                      <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-1">
                        <p className="font-mono text-slate-100">
                          Validation Accuracy: {dsProgress.modelAccuracy}% · Churn Recall: {dsProgress.modelRecall}%
                        </p>
                        {!dsProgress.excludedLeakage ? (
                          <p className="text-rose-400 font-semibold">
                            Leakage Alert! 99% accuracy happened because exit_survey is only filled AFTER a customer already churned—this fails in production! Uncheck exit_survey and retrain.
                          </p>
                        ) : (
                          <p className="text-emerald-400 font-semibold">
                            Clean Model Verified! No post-churn leakage detected—ready for executive presentation.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {dsTab === 'present' && (
                  <div className="space-y-3 text-xs">
                    <p className="text-slate-300">
                      Summary ready for NexusMind leadership: Cleaned data ({dsProgress.cleanedNulls && dsProgress.cleanedOutliers ? 'Complete' : 'Pending'}), Leakage-free model ({dsProgress.excludedLeakage && dsProgress.modelTrained ? 'Verified' : 'Needs retrain'}).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSuccess();
                        onUpdateDsProgress({ ...dsProgress, recommendationSubmitted: true });
                      }}
                      className="px-4 py-2 rounded-lg bg-[#38BDF8] text-[#060B19] font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {dsProgress.recommendationSubmitted ? 'Recommendation Submitted to VP!' : 'Submit Executive Recommendation'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 3. DOCTOR */}
            {careerId === 'doctor' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <p className="text-slate-400">Select Presenting Case to Inspect Clinical Protocol:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'chest' as const, label: 'Acute Chest Tightness' },
                      { id: 'fever' as const, label: 'High Fever + Confusion' },
                      { id: 'dizziness' as const, label: 'Orthostatic Dizziness' },
                    ].map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setMedSymptom(c.id)}
                        className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                          medSymptom === c.id ? 'border-[#10B981] bg-emerald-500/15 text-emerald-200' : 'border-slate-800 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-1">
                  <p className="font-bold text-emerald-300">
                    {medSymptom === 'chest'
                      ? 'Immediate Rule-Out: ACS / Pulmonary Embolism'
                      : medSymptom === 'fever'
                      ? 'Immediate Rule-Out: Sepsis / Meningitis'
                      : 'Immediate Rule-Out: Dehydration / Arrhythmia'}
                  </p>
                  <p className="text-slate-300">
                    {medSymptom === 'chest'
                      ? 'First 5 mins: Check SpO2, 12-lead ECG, serial Troponin, and oxygen supplementation before discharge.'
                      : medSymptom === 'fever'
                      ? 'First 15 mins: Blood cultures, lactate, IV fluids, and empiric broad-spectrum coverage.'
                      : 'Check orthostatic BP, ECG rhythm strip, hemoglobin, and electrolytes.'}
                  </p>
                </div>
              </div>
            )}

            {/* 4. CIVIL ENGINEER */}
            {careerId === 'civil' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">Bridge Beam Span: {civSpan}m</span>
                  <input type="range" min={5} max={16} value={civSpan} onChange={(e) => setCivSpan(Number(e.target.value))} className="w-full accent-[#F59E0B]" />
                </div>
                <div>
                  <span className="text-slate-400 block mb-1.5">Concrete Mix Grade</span>
                  <div className="flex gap-2">
                    {(['M25', 'M35', 'M45'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setCivGrade(g)}
                        className={`px-3 py-1.5 rounded-lg border cursor-pointer ${civGrade === g ? 'border-[#F59E0B] bg-amber-500/20 text-white' : 'border-slate-800 text-slate-400'}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Load Safety Factor</span>
                  <p className={`font-mono text-lg font-bold ${Number(civSafety) >= 1.8 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {civSafety}x {Number(civSafety) >= 1.8 ? '(Code Pass)' : '(Unsafe <1.8x)'}
                  </p>
                </div>
              </div>
            )}

            {/* 5. MECHANICAL ENGINEER */}
            {careerId === 'mechanical' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1.5">Chassis Material</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setRobFrame('carbon')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${robFrame === 'carbon' ? 'border-[#A855F7] bg-violet-500/20 text-white' : 'border-slate-800 text-slate-400'}`}>Carbon (680g)</button>
                    <button type="button" onClick={() => setRobFrame('aluminum')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${robFrame === 'aluminum' ? 'border-[#A855F7] bg-violet-500/20 text-white' : 'border-slate-800 text-slate-400'}`}>Alloy (1040g)</button>
                  </div>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1.5">Power Pack</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setRobBattery('6S')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${robBattery === '6S' ? 'border-[#A855F7] bg-violet-500/20 text-white' : 'border-slate-800 text-slate-400'}`}>6S 22.2V</button>
                    <button type="button" onClick={() => setRobBattery('4S')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${robBattery === '4S' ? 'border-[#A855F7] bg-violet-500/20 text-white' : 'border-slate-800 text-slate-400'}`}>4S 14.8V</button>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Thrust-to-Weight Ratio</span>
                  <p className={`font-mono text-lg font-bold ${Number(thrustRatio) >= 2.0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {thrustRatio}:1 ({totalMassG}g AUW)
                  </p>
                </div>
              </div>
            )}

            {/* 6. CYBERSECURITY ANALYST */}
            {careerId === 'cybersecurity' && (
              <div className="space-y-2.5 text-xs font-mono">
                {[
                  { id: 'e1', log: '02:14 UTC | IP 185.220.x.9 | POST /admin/export-keys (401 -> 200)', correct: 'block' },
                  { id: 'e2', log: '09:02 UTC | Office VPN 10.2.4.18 | GET /api/v1/health (200 OK)', correct: 'allow' },
                  { id: 'e3', log: '09:11 UTC | Unknown Host | DNS Tunnel *.c2-node.ru (480kb burst)', correct: 'block' },
                ].map((evt) => {
                  const chosen = socAction[evt.id];
                  const isCorrect = chosen === evt.correct;
                  return (
                    <div key={evt.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2">
                      <span className="text-slate-200">{evt.log}</span>
                      <div className="flex items-center gap-2">
                        {(['block', 'allow'] as const).map((act) => (
                          <button
                            key={act}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setSocAction((prev) => ({ ...prev, [evt.id]: act }));
                            }}
                            className={`px-2.5 py-1 rounded border uppercase cursor-pointer ${
                              chosen === act
                                ? isCorrect
                                  ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                                  : 'border-rose-500 bg-rose-500/20 text-rose-300'
                                : 'border-slate-700 text-slate-400'
                            }`}
                          >
                            {act}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 7. TEACHER */}
            {careerId === 'teacher' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div className="sm:col-span-2">
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Direct Lecture: {teachLecturePct}% · Interactive Guided Practice: {practicePct}%</span>
                  </div>
                  <input type="range" min={15} max={85} value={teachLecturePct} onChange={(e) => setTeachLecturePct(Number(e.target.value))} className="w-full accent-[#FBBF24]" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Projected Concept Retention</span>
                  <p className={`font-mono text-lg font-bold ${teachRetention >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {teachRetention}% Mastery
                  </p>
                </div>
              </div>
            )}

            {/* 8. ARCHITECT */}
            {careerId === 'architect' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">Facade Glazing Ratio: {archGlazing}%</span>
                  <input type="range" min={20} max={90} value={archGlazing} onChange={(e) => setArchGlazing(Number(e.target.value))} className="w-full accent-[#EC4899]" />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setArchLouvers((v) => !v)}
                    className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                      archLouvers ? 'border-[#EC4899] bg-pink-500/15 text-pink-200' : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {archLouvers ? '✓ External Solar Louvers Active' : 'Add External Solar Louvers'}
                  </button>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Daylight vs HVAC Code</span>
                  <p className={`font-mono text-sm font-bold ${hvacLoad <= 45 && daylightScore >= 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    Daylight {daylightScore}% · Cooling {hvacLoad} kW
                  </p>
                </div>
              </div>
            )}

            {/* 9. ENTREPRENEUR */}
            {careerId === 'entrepreneur' && (
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">Monthly ARPU: ${calcArpu}</span>
                  <input type="range" min={30} max={300} value={calcArpu} onChange={(e) => setCalcArpu(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Customer CAC: ${calcCac}</span>
                  <input type="range" min={100} max={1200} step={20} value={calcCac} onChange={(e) => setCalcCac(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Monthly Churn: {calcChurn}%</span>
                  <input type="range" min={1} max={12} step={0.5} value={calcChurn} onChange={(e) => setCalcChurn(Number(e.target.value))} className="w-full accent-[#FB923C]" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">LTV / CAC Health</span>
                  <p className={`font-mono text-lg font-bold ${Number(ltvCac) >= 3 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {ltvCac}x (LTV ${ltv})
                  </p>
                </div>
              </div>
            )}

            {/* 10. LAWYER */}
            {careerId === 'lawyer' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="flex flex-wrap gap-2 items-center">
                  {[
                    { id: 'uncapped' as const, label: 'Clause 8.1: Unlimited Indemnity' },
                    { id: 'capped' as const, label: 'Redline: Cap at 12-Mo Fees' },
                    { id: 'notice' as const, label: 'Add 30-Day Cure Notice' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLawClause(item.id)}
                      className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                        lawClause === item.id ? 'border-[#818CF8] bg-indigo-500/20 text-indigo-200' : 'border-slate-800 bg-slate-900 text-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3.5">
                  <p className={`font-bold ${lawClause === 'uncapped' ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {lawClause === 'uncapped'
                      ? 'High Risk Alert: Uncapped indemnity exposes client to unlimited damages!'
                      : lawClause === 'capped'
                      ? 'Balanced Redline: Caps liability to 12 months contract value while keeping deal alive.'
                      : 'Protective Cure Window: Prevents hair-trigger termination without 30 days to remediate.'}
                  </p>
                </div>
              </div>
            )}

            {/* 11. AI ENGINEER */}
            {careerId === 'ai_engineer' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">RAG Top-K Chunks: {aiTopK}</span>
                  <input type="range" min={1} max={12} value={aiTopK} onChange={(e) => setAiTopK(Number(e.target.value))} className="w-full accent-[#06B6D4]" />
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Model Temperature: {aiTemp.toFixed(1)}</span>
                  <input type="range" min={0} max={1} step={0.1} value={aiTemp} onChange={(e) => setAiTemp(Number(e.target.value))} className="w-full accent-[#06B6D4]" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Grounded Accuracy vs Latency</span>
                  <p className={`font-mono text-sm font-bold ${aiTopK >= 4 && aiTopK <= 7 && aiTemp <= 0.4 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {Math.min(97, Math.round(74 + Math.min(aiTopK, 6) * 3 - aiTemp * 18))}% Grounded · {Math.round(320 + aiTopK * 65)}ms
                  </p>
                </div>
              </div>
            )}

            {/* 12. UI/UX DESIGNER */}
            {careerId === 'uiux' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">Checkout Steps: {uxSteps}</span>
                  <input type="range" min={2} max={7} value={uxSteps} onChange={(e) => setUxSteps(Number(e.target.value))} className="w-full accent-[#F472B6]" />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setUxContrastOk((v) => !v)}
                    className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                      uxContrastOk ? 'border-[#F472B6] bg-pink-500/15 text-pink-200' : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {uxContrastOk ? '✓ WCAG 4.8:1 CTA Contrast' : 'Low 1.9:1 Contrast (Fix)'}
                  </button>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Projected Task Completion</span>
                  <p className={`font-mono text-sm font-bold ${uxSteps <= 3 && uxContrastOk ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {Math.max(41, Math.min(94, 96 - (uxSteps - 2) * 8 - (uxContrastOk ? 0 : 18)))}% Conversion
                  </p>
                </div>
              </div>
            )}

            {/* 13. FINANCE & CA */}
            {careerId === 'finance' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <span className="text-slate-400 block mb-1">Debt / EBITDA Ratio: {finDebtRatio.toFixed(1)}x</span>
                  <input type="range" min={1} max={5} step={0.2} value={finDebtRatio} onChange={(e) => setFinDebtRatio(Number(e.target.value))} className="w-full accent-[#34D399]" />
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Liquidity Buffer: {finReserveMo} mo</span>
                  <input type="range" min={2} max={18} value={finReserveMo} onChange={(e) => setFinReserveMo(Number(e.target.value))} className="w-full accent-[#34D399]" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Covenant Health</span>
                  <p className={`font-mono text-sm font-bold ${finDebtRatio <= 3.0 && finReserveMo >= 6 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {finDebtRatio <= 3.0 && finReserveMo >= 6 ? 'PASS · Clean Audit Opinion' : 'BREACH RISK · Rebalance Debt'}
                  </p>
                </div>
              </div>
            )}

            {/* 14. DIGITAL MARKETING */}
            {careerId === 'marketing' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center">
                <div>
                  <button
                    type="button"
                    onClick={() => setMktHookFixed((v) => !v)}
                    className={`px-3 py-2 rounded-lg border font-semibold cursor-pointer ${
                      mktHookFixed ? 'border-[#FB7185] bg-rose-500/15 text-rose-200' : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {mktHookFixed ? '✓ Fresh 3s Video Hook + Page Sync' : 'Stale Ad Creative (Low CTR)'}
                  </button>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Paid Retargeting Budget: ${mktAdBudget}k</span>
                  <input type="range" min={10} max={90} value={mktAdBudget} onChange={(e) => setMktAdBudget(Number(e.target.value))} className="w-full accent-[#FB7185]" />
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-400">Blended Channel ROAS</span>
                  <p className={`font-mono text-sm font-bold ${mktHookFixed && mktAdBudget <= 65 ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {(mktHookFixed ? 3.4 - Math.max(0, mktAdBudget - 55) * 0.03 : 1.1).toFixed(1)}x ROAS
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Departments + Day in the Life + Compensation */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4" style={{ color: district.color }} />
                {isTe ? 'విభాగాలు (Department Zones)' : 'Department Zones'}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {site.departments.map((dep) => (
                  <li key={dep.name}>
                    <p className="font-semibold text-slate-100">{dep.name}</p>
                    <p className="text-slate-400">{dep.focus}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Database className="w-4 h-4" style={{ color: district.color }} />
                {isTe ? 'రోజువారీ పని వేళలు (Workday Timeline)' : 'Ordinary Workday Timeline'}
              </h3>
              <ul className="space-y-2 text-xs">
                {site.dayTimeline.map((item) => (
                  <li key={item.time} className="flex gap-2.5">
                    <span className="font-mono text-slate-400 shrink-0">{item.time}</span>
                    <span className="text-slate-200">{item.task}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Briefcase className="w-4 h-4" style={{ color: district.color }} />
                {isTe ? 'టూల్స్ & కెరీర్ మెట్లు (Tools & Ladder)' : 'Tools & Career Ladder'}
              </h3>
              <p className="text-xs text-slate-400">{site.stackTools.join(' · ')}</p>
              <div className="space-y-2 pt-1">
                {site.compensationBenchmarks.map((c) => (
                  <div key={c.level} className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="font-semibold text-slate-100">{c.level}</span>
                      <span className="font-mono text-slate-300">{c.range}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">{c.focus}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
