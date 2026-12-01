import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Compass,
  Download,
  Loader2,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { DISTRICTS, stageLabel } from '../data/careerKnowledge';
import type {
  CareerId,
  SavedCareerVerseState,
  SurvivalAssessmentResult,
} from '../types/career';

interface RealityCheckReportModalProps {
  state: SavedCareerVerseState;
  activeCareerId?: CareerId;
  onStartShift: (careerId: CareerId) => void;
  onEnterRoom?: (careerId: CareerId) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const NEXT_STEPS_BY_CAREER: Record<
  CareerId,
  { school: string[]; college: string[]; switcher: string[] }
> = {
  software: {
    school: ['Build 2 small web apps in HTML/JS or Python', 'Practice debugging broken code step-by-step', 'Join a school coding or hackathon club'],
    college: ['Ship 2 full-stack apps with tests & CI/CD deploys', 'Practice reading unfamiliar codebases & API logs', 'Do peer pull-request reviews weekly'],
    switcher: ['Build 2 portfolio apps solving real workflow pains', 'Highlight domain expertise + clean TypeScript/Python skills', 'Target Associate SDE or DevOps/QA automation paths'],
  },
  ai_engineer: {
    school: ['Build a mini chatbot or study helper using structured prompts', 'Learn Python lists, dictionaries & basic API calls', 'Test when AI gives wrong answers and learn how to verify facts'],
    college: ['Build 2 RAG apps with vector search + automated eval suites', 'Measure latency, token cost, and groundedness on edge cases', 'Contribute to open-source AI agent tooling or safety guardrails'],
    switcher: ['Leverage software or product background into LLM workflow engineering', 'Ship 2 domain-specific retrieval + eval case studies', 'Target Applied AI Engineer or AI Platform Engineer roles'],
  },
  datascience: {
    school: ['Explore real public CSV datasets in Python/Sheets', 'Strengthen probability, ratios & basic statistics', 'Practice spotting misleading charts or outliers'],
    college: ['Build 2 SQL + Python projects with leakage-free validation', 'Translate model metrics into business ROI memos', 'Seek analytics or BI engineering internships'],
    switcher: ['Transition via domain-adjacent Data Analyst (SQL + BI)', 'Publish 2 churn or ops optimization case studies', 'Target hybrid Analytics Engineer roles'],
  },
  uiux: {
    school: ['Redesign 2 confusing everyday mobile screens cleanly in Figma', 'Practice sketching wireframes and testing them with classmates', 'Learn color contrast and readable typography spacing rules'],
    college: ['Build a 3-project UX portfolio showing user research → prototype → usability fixes', 'Master Figma auto-layout, tokens & WCAG accessibility checks', 'Run moderated 5-user usability tests and measure drop-off'],
    switcher: ['Translate prior customer-facing empathy into UX Research or Product Design', 'Build end-to-end redesign case studies focused on conversion & clarity', 'Target Product Designer or Design Systems roles'],
  },
  doctor: {
    school: ['Focus deeply on Biology & Organic Chemistry fundamentals', 'Volunteer in first-aid or community health camps', 'Build steady study stamina for medical entrances'],
    college: ['Prioritize clinical observation & structured triage checklists', 'Practice calm, empathetic patient communication', 'Shadow physicians across ER vs outpatient clinics'],
    switcher: ['Evaluate accredited Allied Health or Clinical Research tracks', 'Verify multi-year licensure timelines before pivoting', 'Volunteer in hospital operations environments first'],
  },
  civil: {
    school: ['Master Physics mechanics (forces, moments, materials)', 'Observe bridges & construction framing safely', 'Explore AutoCAD or Tinkercad 3D spatial drafting'],
    college: ['Learn AutoCAD + STAAD.Pro/ETABS structural checks', 'Visit active construction sites to connect drawings to rebar', 'Seek field site-engineering internships'],
    switcher: ['Pivot via Construction Project Management or BIM coordination', 'Learn site scheduling, BOQ estimation & safety audits', 'Pair prior ops experience with infrastructure certifications'],
  },
  mechanical: {
    school: ['Take apart old mechanisms & sketch gear/lever tolerances', 'Focus on Physics (thermodynamics & mechanics)', 'Build simple Arduino motor/sensor rigs'],
    college: ['Master SolidWorks/Fusion 360 + GD&T tolerances', 'Build a physical test rig measuring torque or heat', 'Target DFM & hardware testing internships'],
    switcher: ['Pivot into Manufacturing Quality, CAD Detailing, or Mechatronics Ops', 'Build verifiable physical CAD-to-prototype demos', 'Target robotics/automation field technician bridges'],
  },
  cybersecurity: {
    school: ['Learn Linux terminal basics, networking & DNS fundamentals', 'Practice ethical CTF puzzles (TryHackMe / PicoCTF)', 'Understand password hygiene & phishing mechanics'],
    college: ['Set up a home SIEM lab & analyze packet captures', 'Learn cloud IAM permissions & OWASP Top 10 fixes', 'Aim for SOC Tier-1 or Cloud Security internships'],
    switcher: ['Leverage IT, SysAdmin, or DevOps roots into SecOps', 'Earn foundational security certs + document incident playbooks', 'Target Governance/Risk/Compliance or SOC Analyst roles'],
  },
  finance: {
    school: ['Track a mock monthly budget & learn compound interest math', 'Read basic company balance sheets and cashflow headlines', 'Strengthen speed & accuracy in spreadsheets'],
    college: ['Build clean 3-statement financial models & DCF valuations in Excel', 'Practice bank/ledger reconciliation and ratio risk checks', 'Target FP&A, Corporate Treasury, or Big-4 audit internships'],
    switcher: ['Leverage analytical or ops numbers experience into FP&A / FinOps', 'Earn foundational financial modeling or compliance certifications', 'Target Financial Analyst or Revenue Operations roles'],
  },
  marketing: {
    school: ['Create short 3-second video hooks or posters for a school club event', 'Notice why certain ads make you click while others feel boring', 'Track simple views vs signups in a spreadsheet'],
    college: ['Run real micro-campaigns and measure CTR, CPA & ROAS honestly', 'Build A/B landing page tests with clear value propositions', 'Target Growth Marketing, Performance Ads, or Brand Strategy internships'],
    switcher: ['Pair writing, sales, or creative instincts with analytics attribution tools', 'Publish 2 full-funnel campaign audits with ROI breakdowns', 'Target Lifecycle Marketing or Growth Manager roles'],
  },
  teacher: {
    school: ['Tutor younger peers & simplify tough math/science concepts', 'Practice explaining one idea 3 different visual ways', 'Notice what makes a lesson memorable vs confusing'],
    college: ['Run peer study workshops & design formative mini-quizzes', 'Explore pedagogy, EdTech tools & curriculum rubrics', 'Shadow experienced classroom educators'],
    switcher: ['Test corporate L&D, bootcamp mentoring, or subject teaching', 'Check local teaching credential requirements early', 'Build a portfolio of clear visual lesson modules'],
  },
  architect: {
    school: ['Sketch local buildings focusing on light, circulation & scale', 'Study geometry, proportions & sustainable climate design', 'Experiment with Blender or SketchUp massing models'],
    college: ['Build Revit BIM & daylight/egress code fluency', 'Balance studio design critiques with structural feasibility', 'Intern at practices doing live construction administration'],
    switcher: ['Pivot into Interior Space Planning, BIM Modeling, or Urban Visualization', 'Verify B.Arch/M.Arch licensure rules if seeking stamp authority', 'Build a crisp 4-project spatial portfolio'],
  },
  entrepreneur: {
    school: ['Run a small school club budget or weekend micro-venture', 'Talk to 10 real buyers before building anything', 'Practice handling rejection & pricing trade-offs'],
    college: ['Build real unit-economics sheets (CAC, LTV, Runway)', 'Take sales or growth internships to feel customer urgency', 'Ship an MVP and get 5 paying users—not just likes'],
    switcher: ['De-risk by validating paying demand on weekends first', 'Transition via Product Management, RevOps, or Venture Ops', 'Keep 9–12 months personal cash runway before full leap'],
  },
  lawyer: {
    school: ['Practice structured debate & reading dense non-fiction fast', 'Summarize news disputes into Facts, Issue & Rule', 'Build crisp persuasive writing clarity'],
    college: ['Join moot courts, legal aid clinics & contract drafting labs', 'Master statutory citation accuracy & logical issue-spotting', 'Intern across litigation chambers vs corporate law firms'],
    switcher: ['Explore Compliance, Contract Management, or Policy Advisory', 'Check bar/LLB degree rules before committing to litigation', 'Highlight analytical writing & negotiation track record'],
  },
};

export default function RealityCheckReportModal({
  state,
  activeCareerId,
  onStartShift,
  onEnterRoom,
  onResetProgress,
  onClose,
}: RealityCheckReportModalProps) {
  const { profile, shiftResults, reflections, roomTasksDone } = state;
  const isTe = profile.language === 'te';

  const entries = (Object.keys(DISTRICTS) as CareerId[]).map((id) => {
    const shift = shiftResults[id];
    const refl = reflections[id];
    const joyScore = refl
      ? Math.round(
          ((refl.engagement + refl.naturalFlow) / 10) * 85 +
            (refl.longTermFit === 'yes' ? 15 : refl.longTermFit === 'maybe' ? 7 : 0)
        )
      : null;
    const combined = shift && joyScore !== null ? Math.round(shift.score * 0.45 + joyScore * 0.55) : null;
    return { id, district: DISTRICTS[id], shift, refl, joyScore, combined };
  });

  // Sort tested careers first for fast scannability across all 14 paths
  const sortedEntries = [...entries].sort((a, b) => {
    const aDone = a.shift ? 1 : 0;
    const bDone = b.shift ? 1 : 0;
    if (aDone !== bDone) return bDone - aDone;
    return (b.combined ?? 0) - (a.combined ?? 0);
  });

  const completed = entries.filter((e) => e.shift && e.refl);
  const mostRecentTested = [...entries]
    .filter((e) => e.shift)
    .sort((a, b) => {
      const ta = a.shift?.completedAt ?? '';
      const tb = b.shift?.completedAt ?? '';
      return tb.localeCompare(ta);
    })[0];

  const defaultFocusCareer: CareerId =
    (activeCareerId && DISTRICTS[activeCareerId] ? activeCareerId : undefined) ??
    mostRecentTested?.id ??
    (profile.targetCareer !== 'unsure' && DISTRICTS[profile.targetCareer]
      ? profile.targetCareer
      : 'software');

  const [focusCareer, setFocusCareer] = useState<CareerId>(defaultFocusCareer);
  const [aiResult, setAiResult] = useState<SurvivalAssessmentResult | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const runSurvivalEvaluation = useCallback(
    async (targetId: CareerId) => {
      setAiLoading(true);
      setAiError(null);
      const d = DISTRICTS[targetId];
      const shift = shiftResults[targetId];
      const refl = reflections[targetId];
      const doneList = roomTasksDone?.[targetId] ?? [];

      try {
        const res = await fetch('/api/survival-assessment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            careerId: targetId,
            careerName: isTe ? d.nameTe : d.nameEn,
            companyName: d.companyName,
            language: profile.language,
            playerName: profile.name || 'Explorer',
            roomTasksCompleted: doneList,
            shiftScore: shift?.score ?? null,
            shiftAccuracy: shift?.accuracy ?? null,
            shiftComposure: shift?.composure ?? null,
            shiftSummary: shift?.summary ?? '',
            engagement: refl?.engagement ?? null,
            naturalFlow: refl?.naturalFlow ?? null,
            longTermFit: refl?.longTermFit ?? null,
            coursesTestedCount: Object.keys(shiftResults).length,
          }),
        });
        const data = (await res.json()) as SurvivalAssessmentResult & { error?: string };
        if (!res.ok || data.error) {
          setAiError(
            data.error ||
              (isTe
                ? 'AI సర్వైవల్ విశ్లేషణ లోపం. దయచేసి GEMINI_API_KEY తనిఖీ చేయండి.'
                : 'Could not complete AI survival analysis. Please verify GEMINI_API_KEY in Settings > Secrets.')
          );
          setAiLoading(false);
          return;
        }
        setAiResult(data);
        setAiLoading(false);
      } catch (err) {
        setAiError(err instanceof Error ? err.message : 'Network error reaching survival evaluator.');
        setAiLoading(false);
      }
    },
    [isTe, profile.language, profile.name, reflections, roomTasksDone, shiftResults]
  );

  useEffect(() => {
    void runSurvivalEvaluation(focusCareer);
  }, [focusCareer, runSurvivalEvaluation]);

  const topMatch = [...completed].sort((a, b) => (b.combined ?? 0) - (a.combined ?? 0))[0];
  const targetEntry = profile.targetCareer !== 'unsure' ? entries.find((e) => e.id === profile.targetCareer) : null;

  let verdictTitle = isTe ? 'మరిన్ని షిఫ్టులు ట్రై చేయండి' : 'Needs More Evidence';
  let verdictBadgeColor = '#38BDF8';
  let verdictBody = isTe
    ? 'ఖచ్చితమైన రియాలిటీ-చెక్ కోసం కనీసం 1–2 కెరీర్ రూమ్‌లలో 60 సెకన్ల వర్చువల్ షిఫ్ట్ & రిఫ్లెక్షన్ పూర్తి చేయండి.'
    : 'Complete a 60-Second Virtual Shift and gut-check reflection so we can score your real capability against your daily enjoyment.';

  if (completed.length >= 1 && topMatch) {
    if (profile.targetCareer === 'unsure') {
      verdictTitle = isTe
        ? `మీ సహజ ఆసక్తి: ${topMatch.district.shortName}`
        : `Strongest Natural Fit: ${topMatch.district.shortName}`;
      verdictBadgeColor = topMatch.district.color;
      verdictBody = isTe
        ? `మీరు ఎంచుకున్న షిఫ్టులలో ${topMatch.district.shortName} లో అత్యధిక పనితీరు (${topMatch.shift?.score}/100) మరియు ఆనందం (${topMatch.joyScore}/100) చూపించారు.`
        : `Across the simulations you tried, ${topMatch.district.shortName} stood out with ${topMatch.shift?.score}/100 shift performance and ${topMatch.joyScore}/100 natural flow & joy.`;
    } else if (targetEntry?.shift && targetEntry.refl) {
      const tPerf = targetEntry.shift.score;
      const tJoy = targetEntry.joyScore ?? 0;

      if (tPerf >= 65 && tJoy >= 70) {
        verdictTitle = isTe ? 'బలమైన అనుకూలత (Strong Alignment)' : 'Strong Alignment';
        verdictBadgeColor = '#10B981';
        verdictBody = isTe
          ? `మీ కలల కెరీర్ (${targetEntry.district.shortName}) మీ బలాలకు సరిగ్గా సరిపోయింది—మీరు ఒత్తిడిలో బాగా రాణించి, ఆ పనిని నిజంగా ఆస్వాదించారు!`
          : `Your instincts match your strengths—you performed strongly in ${targetEntry.district.shortName} (${tPerf}/100) and genuinely enjoyed the pressure (${tJoy}/100 flow).`;
      } else if (topMatch.id !== profile.targetCareer && (topMatch.combined ?? 0) > (targetEntry.combined ?? 0) + 8) {
        verdictTitle = isTe ? 'దాగి ఉన్న రత్నం (Hidden Gem Discovery)' : 'Hidden Gem Discovery';
        verdictBadgeColor = '#A855F7';
        verdictBody = isTe
          ? `మీరు ${targetEntry.district.shortName} లక్ష్యంగా వచ్చారు, కానీ మీ సహజ ప్రవాహం మరియు ఉత్సాహం ${topMatch.district.shortName} లో స్పష్టంగా కనిపించాయి!`
          : `You came here aiming for ${targetEntry.district.shortName}, but your highest natural flow and excitement showed up in ${topMatch.district.shortName}!`;
      } else if (tPerf >= 65 && tJoy < 60) {
        verdictTitle = isTe ? 'రియాలిటీ చెక్ హెచ్చరిక (Reality Check Warning)' : 'Reality Check Warning';
        verdictBadgeColor = '#F59E0B';
        verdictBody = isTe
          ? `మీరు ${targetEntry.district.shortName} లో మంచి స్కోరు (${tPerf}/100) సాధించారు, కానీ ఆనందం తక్కువగా రేట్ చేశారు—కేవలం బయటి ఒత్తిడి వల్ల రోజూ అలసట కలిగించే మార్గాన్ని ఎంచుకోకండి.`
          : `You scored well in ${targetEntry.district.shortName} (${tPerf}/100), but rated daily enjoyment low (${tJoy}/100)—be careful not to pick a path just for external pressure if the daily work drains you.`;
      } else {
        verdictTitle = isTe ? 'అన్వేషణ కొనసాగించండి' : 'Keep Testing & Comparing';
        verdictBadgeColor = '#38BDF8';
        verdictBody = isTe
          ? `మీరు ${targetEntry.district.shortName} ను పరీక్షించారు. ఇతర జిల్లాల షిఫ్టులను కూడా ట్రై చేస్తే మరింత స్పష్టత వస్తుంది.`
          : `You tested ${targetEntry.district.shortName}. Try one or two contrasting courses to compare which kind of daily problem-solving energizes you most.`;
      }
    } else if (topMatch) {
      const targetName = DISTRICTS[profile.targetCareer]?.shortName ?? 'Target Career';
      verdictTitle = isTe
        ? `ఇప్పటివరకు ఉత్తమం: ${topMatch.district.shortName}`
        : `Current Leader: ${topMatch.district.shortName}`;
      verdictBadgeColor = topMatch.district.color;
      verdictBody = isTe
        ? `మీరు ఇంకా మీ లక్ష్య జిల్లా (${targetName}) షిఫ్ట్ ట్రై చేయలేదు—తప్పకుండా పరీక్షించండి!`
        : `You have not tried your target course (${targetName}) 60s shift yet—run it next for a direct comparison!`;
    }
  }

  const getTailoredNextSteps = (): string[] => {
    if (aiResult && aiResult.nextActions.length > 0) {
      return aiResult.nextActions;
    }
    const focus: CareerId = focusCareer;
    if (isTe) {
      return [
        `${DISTRICTS[focus].nameTe} గదిలో మిషన్ & 60s వర్చువల్ షిఫ్ట్ మళ్ళీ ప్రాక్టీస్ చేయండి.`,
        `ప్రతి రోజు ఒక చిన్న ప్రాక్టికల్ ప్రాజెక్ట్ పూర్తి చేస్తూ స్కిల్స్ పెంచుకోండి.`,
        `మీ నచ్చిన ఇతర కోర్సులను కూడా పరీక్షించి పోల్చి చూడండి.`,
      ];
    }
    return NEXT_STEPS_BY_CAREER[focus][profile.stage];
  };

  const handleDownloadSummary = () => {
    soundEngine.playClick();
    const targetName =
      profile.targetCareer === 'unsure'
        ? 'Exploring all 14 courses'
        : DISTRICTS[profile.targetCareer]?.nameEn ?? profile.targetCareer;
    const lines = [
      `FUTUREME — CAREER SURVIVAL & CAPABILITY REPORT`,
      `Name: ${profile.name || 'Explorer'} | Stage: ${stageLabel(profile.stage, profile.language)}`,
      `Evaluated Course: ${DISTRICTS[focusCareer].nameEn} | Target Goal: ${targetName}`,
      aiResult
        ? `AI Survival Verdict: ${aiResult.verdictTier} (${aiResult.survivalPercent}% Survival | ${aiResult.capabilityScore}% Capability | ${aiResult.stressHandlingScore}% Stress Handling)\n${aiResult.whyVerdict}`
        : `Verdict: ${verdictTitle}\n${verdictBody}`,
      ``,
      `SIMULATION SCORES (${entries.length} COURSES):`,
      ...entries.map(
        (e) =>
          `- ${e.district.shortName}: Shift ${e.shift ? `${e.shift.score}/100` : 'Not tried'} | Flow & Joy ${e.joyScore !== null ? `${e.joyScore}/100` : 'Not rated'}`
      ),
      ``,
      `TAILORED NEXT STEPS:`,
      ...getTailoredNextSteps().map((s, i) => `${i + 1}. ${s}`),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FutureMe_${(profile.name || 'Explorer').replace(/\s+/g, '_')}_SurvivalReport.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tierStyle =
    aiResult?.verdictTier === 'SURVIVE_AND_THRIVE'
      ? {
          badge: isTe ? 'అవును — ఈ కెరీర్‌లో మీరు రాణిస్తారు' : 'YES — READY TO SURVIVE & THRIVE',
          border: 'border-emerald-500/50 bg-emerald-500/10',
          text: 'text-emerald-300',
        }
      : aiResult?.verdictTier === 'HIGH_BURNOUT_RISK'
      ? {
          badge: isTe ? 'హెచ్చరిక — అధిక ఒత్తిడి & బర్నౌట్ రిస్క్' : 'HIGH BURNOUT RISK — TRAIN OR COMPARE PATHS',
          border: 'border-rose-500/50 bg-rose-500/10',
          text: 'text-rose-300',
        }
      : {
          badge: isTe ? 'శిక్షణతో రాణించగలరు (Trainable Fit)' : 'TRAINABLE FIT — CAN SURVIVE WITH FOCUS',
          border: 'border-amber-500/50 bg-amber-500/10',
          text: 'text-amber-300',
        };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80 p-3 sm:p-5 overflow-y-auto custom-scroll">
      <div
        id="printable-reality-card"
        className="w-full max-w-5xl rounded-2xl border border-slate-700 bg-[#080F22] p-5 sm:p-7 shadow-2xl space-y-5 my-auto"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <p className="text-xs font-semibold text-[#00F5D4] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {profile.name || (isTe ? 'అన్వేషకుడు' : 'Explorer')} · {stageLabel(profile.stage, profile.language)}
            </p>
            <h2 className="text-2xl font-bold text-slate-50 mt-0.5">
              {isTe ? 'AI కెరీర్ సర్వైవల్ & సామర్థ్య రిపోర్ట్' : 'AI Career Survival & Capability Check'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSummary}
              className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {isTe ? 'రిపోర్ట్ సేవ్ చేయి' : 'Save Card'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {isTe ? 'ప్రింట్' : 'Print'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report"
              className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* AI Career Survival Evaluation Card */}
        <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${aiResult ? tierStyle.border : 'border-slate-700 bg-[#050A16]'}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#00F5D4]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {DISTRICTS[focusCareer].shortName}
                </span>
                {aiResult && (
                  <span className={`px-2.5 py-0.5 rounded-md border border-current/30 text-[11px] font-bold ${tierStyle.text}`}>
                    {tierStyle.badge}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-slate-50">
                {aiLoading
                  ? isTe
                    ? 'మీ గేమ్ ప్రదర్శనను AI విశ్లేషిస్తోంది...'
                    : 'Analyzing whether you can survive & thrive in this career...'
                  : aiResult?.headline ?? verdictTitle}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={focusCareer}
                onChange={(e) => setFocusCareer(e.target.value as CareerId)}
                aria-label="Select course for AI survival check"
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-100 cursor-pointer"
              >
                {(Object.keys(DISTRICTS) as CareerId[]).map((id) => (
                  <option key={id} value={id}>
                    {isTe ? DISTRICTS[id].nameTe : DISTRICTS[id].shortName}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={aiLoading}
                onClick={() => {
                  soundEngine.playClick();
                  void runSurvivalEvaluation(focusCareer);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#00F5D4] text-[#060B19] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                {isTe ? 'AI మళ్ళీ చెక్ చేయి' : 'Re-Check with AI'}
              </button>
            </div>
          </div>

          {aiLoading ? (
            <div className="flex items-center gap-2.5 text-xs text-slate-300 py-2">
              <Loader2 className="w-4 h-4 text-[#00F5D4] animate-spin shrink-0" />
              <span>
                {isTe
                  ? 'మీ గది టాస్క్‌లు, 60 సెకన్ల షిఫ్ట్ & ఆసక్తి స్కోర్‌లను AI పరిశీలిస్తోంది...'
                  : 'Evaluating your room mission completion, 60s pressure shift score, and gut-check stamina...'}
              </span>
            </div>
          ) : aiError ? (
            <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3.5 flex items-start gap-2.5 text-xs text-rose-200">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">{aiError}</p>
                <p className="text-slate-300">{verdictBody}</p>
              </div>
            </div>
          ) : aiResult ? (
            <>
              <p className="text-sm text-slate-200 leading-relaxed">{aiResult.whyVerdict}</p>

              {/* 3 Capability & Survival Gauges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <span className="text-[11px] text-slate-400">
                    {isTe ? 'కెరీర్ సర్వైవల్ సంభావ్యత' : 'Can You Survive Probability'}
                  </span>
                  <p className={`font-mono text-2xl font-bold tabular-nums mt-0.5 ${tierStyle.text}`}>
                    {aiResult.survivalPercent}%
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <span className="text-[11px] text-slate-400">
                    {isTe ? 'రోల్ సామర్థ్యం (Capability)' : 'Role Capability Score'}
                  </span>
                  <p className="font-mono text-2xl font-bold tabular-nums text-sky-300 mt-0.5">
                    {aiResult.capabilityScore}%
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <span className="text-[11px] text-slate-400">
                    {isTe ? 'ఒత్తిడిని తట్టుకునే శక్తి' : 'Stress Handling Score'}
                  </span>
                  <p className="font-mono text-2xl font-bold tabular-nums text-teal-300 mt-0.5">
                    {aiResult.stressHandlingScore}%
                  </p>
                </div>
              </div>

              {/* Strengths & Survival Risks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-emerald-500/30 bg-slate-950/50 p-3 space-y-1.5">
                  <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isTe ? 'మీ బలాలు' : 'Strengths You Showed'}
                  </p>
                  <ul className="space-y-1 text-slate-300 list-disc pl-4">
                    {aiResult.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-500/30 bg-slate-950/50 p-3 space-y-1.5">
                  <p className="font-bold text-amber-300 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {isTe ? 'జాగ్రత్త పడాల్సిన రిస్క్‌లు' : 'Survival Risks to Watch'}
                  </p>
                  <ul className="space-y-1 text-slate-300 list-disc pl-4">
                    {aiResult.risksToWatch.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4" style={{ color: verdictBadgeColor }} />
                <span className="text-sm font-bold" style={{ color: verdictBadgeColor }}>
                  {verdictTitle}
                </span>
              </div>
              <p className="text-sm text-slate-300">{verdictBody}</p>
            </div>
          )}
        </div>

        {/* All 14 Courses Scoreboard + Direct Room Launch */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-200">
              {isTe
                ? `మొత్తం ${entries.length} కెరీర్ కోర్సులు — ప్రవేశించి పరీక్షించండి`
                : `All ${entries.length} Career Courses — Enter Any Room & Test Yourself`}
            </span>
            <span className="font-mono text-slate-400 tabular-nums">
              {Object.keys(shiftResults).length}/{entries.length} {isTe ? 'పూర్తి' : 'tested'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[30vh] overflow-y-auto custom-scroll pr-1">
            {sortedEntries.map(({ id, district, shift, refl, joyScore }) => (
              <div key={id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-100 truncate">
                      {isTe ? district.nameTe : district.shortName}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate">
                      {profile.targetCareer === id
                        ? isTe
                          ? 'మీ లక్ష్య కెరీర్'
                          : 'Selected Dream Career'
                        : district.companyName}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {onEnterRoom && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onEnterRoom(id);
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-100 flex items-center gap-1 cursor-pointer"
                      >
                        <Compass className="w-3 h-3" />
                        {isTe ? 'రూమ్' : 'Room'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onStartShift(id);
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-[#060B19] cursor-pointer"
                      style={{ backgroundColor: district.color }}
                    >
                      {shift ? (isTe ? 'మళ్ళీ ఆడు' : 'Replay 60s') : isTe ? '60s షిఫ్ట్' : 'Try 60s Shift'}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isTe ? 'పనితీరు స్కోర్ (60s షిఫ్ట్)' : 'Objective Performance (60s Shift)'}
                      </span>
                      <span className="font-mono tabular-nums text-slate-100">
                        {shift ? `${shift.score}/100` : '—'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full"
                        style={{ width: `${shift?.score ?? 0}%`, backgroundColor: district.color }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-400">
                        {isTe ? 'ఆసక్తి & సహజ ప్రవాహం' : 'Subjective Joy & Natural Flow'}
                      </span>
                      <span className="font-mono tabular-nums text-slate-100">
                        {joyScore !== null ? `${joyScore}/100` : '—'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-sky-400" style={{ width: `${joyScore ?? 0}%` }} />
                    </div>
                  </div>

                  {refl && (
                    <p className="text-[11px] text-slate-400 pt-0.5">
                      {isTe ? 'దీర్ఘకాలిక ఆసక్తి:' : 'Long-term daily stamina:'}{' '}
                      <strong className="text-slate-200 uppercase">
                        {isTe
                          ? refl.longTermFit === 'yes'
                            ? 'అవును'
                            : refl.longTermFit === 'maybe'
                            ? 'బహుశా'
                            : 'కాదు'
                          : refl.longTermFit}
                      </strong>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-100">
            {isTe
              ? `మీ తదుపరి దశలు (${stageLabel(profile.stage, 'te')})`
              : `Recommended Next Steps (${stageLabel(profile.stage, 'en')})`}
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-5">
            {getTailoredNextSteps().map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onResetProgress();
            }}
            className="text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {isTe ? 'ప్రొఫైల్ & స్కోర్లు రీసెట్ చేయి' : 'Reset Profile & Scores'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#00F5D4] text-[#060B19] text-xs font-bold cursor-pointer"
          >
            {isTe ? 'వెనుకకు వెళ్ళు' : 'Back to Room'}
          </button>
        </div>
      </div>
    </div>
  );
}
