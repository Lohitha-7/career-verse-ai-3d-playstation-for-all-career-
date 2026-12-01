import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Globe2, Play, RotateCcw, Sparkles, Theater, Volume2, X } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { CAREER_SCENES, type SceneChoice } from '../data/careerScenes';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import MentorFaceViewport from '../three/MentorFaceViewport';
import type { CareerId, FacialExpression, LanguageMode } from '../types/career';

interface CareerSceneModalProps {
  careerId: CareerId;
  language: LanguageMode;
  onStartShift: (careerId: CareerId) => void;
  onOpenWebsite: (careerId: CareerId) => void;
  onClose: () => void;
}

function SceneVisualIllustration({
  careerId,
  beatIndex,
  accent,
}: {
  careerId: CareerId;
  beatIndex: number;
  accent: string;
}) {
  if (careerId === 'teacher') {
    return (
      <svg viewBox="0 0 360 155" className="w-full h-36 rounded-xl border border-slate-800 bg-[#050B16]">
        {/* Classroom Chalkboard */}
        <rect x="65" y="12" width="230" height="68" rx="6" fill="#0F3A2E" stroke="#78553A" strokeWidth="4" />
        <text x="180" y="34" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold">
          {beatIndex === 0 ? 'PIZZA FRACTIONS: 1/2  >  1/3' : beatIndex === 1 ? 'ACTIVE TEAMWORK CHALLENGE' : 'EXIT TICKET: 1/4 vs 1/6'}
        </text>
        {/* Two pizza circles on board */}
        <circle cx="135" cy="57" r="14" fill="none" stroke="#FBBF24" strokeWidth="2" />
        <line x1="135" y1="43" x2="135" y2="71" stroke="#FBBF24" strokeWidth="1.5" />
        <circle cx="225" cy="57" r="14" fill="none" stroke="#38BDF8" strokeWidth="2" />
        <line x1="225" y1="57" x2="225" y2="43" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="225" y1="57" x2="213" y2="65" stroke="#38BDF8" strokeWidth="1.5" />
        <line x1="225" y1="57" x2="237" y2="65" stroke="#38BDF8" strokeWidth="1.5" />
        {/* Student desks & raised hands */}
        {[70, 145, 215, 290].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="112" r="10" fill={i === 1 ? '#D69E7A' : '#C6865E'} />
            <rect x={cx - 14} y="124" width="28" height="18" rx="4" fill="#78553A" />
            {(beatIndex === 0 && i === 1) || (beatIndex === 2 && i % 2 === 0) ? (
              <line x1={cx + 10} y1="120" x2={cx + 14} y2="95" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
            ) : null}
          </g>
        ))}
      </svg>
    );
  }

  if (careerId === 'doctor') {
    return (
      <svg viewBox="0 0 360 155" className="w-full h-36 rounded-xl border border-slate-800 bg-[#050B16]">
        {/* Surgical overhead light */}
        <path d="M135 18 Q180 4 225 18 Z" fill="#A7F3D0" opacity="0.85" />
        <polygon points="145,18 215,18 245,95 115,95" fill="#10B981" opacity="0.08" />
        {/* Operating Table & Draped Patient */}
        <rect x="85" y="102" width="190" height="20" rx="6" fill="#059669" />
        <rect x="75" y="122" width="210" height="10" rx="3" fill="#64748B" />
        <circle cx="105" cy="96" r="11" fill="#D69E7A" />
        {/* Live Vitals Monitor */}
        <rect x="262" y="22" width="84" height="52" rx="6" fill="#0B1224" stroke="#10B981" strokeWidth="1.5" />
        <polyline
          points="270,50 282,50 288,34 294,62 300,45 314,45 320,36 326,56 338,48"
          fill="none"
          stroke={beatIndex === 1 ? '#F43F5E' : '#10B981'}
          strokeWidth="2"
        />
        <text x="304" y="68" textAnchor="middle" fill={beatIndex === 1 ? '#FDA4AF' : '#6EE7B7'} fontSize="9" fontFamily="monospace">
          {beatIndex === 1 ? 'BP 82/50 ALERT' : 'BP 118/76 STABLE'}
        </text>
      </svg>
    );
  }

  if (careerId === 'lawyer') {
    return (
      <svg viewBox="0 0 360 155" className="w-full h-36 rounded-xl border border-slate-800 bg-[#050B16]">
        {/* Judge Bench */}
        <rect x="115" y="45" width="130" height="44" rx="4" fill="#4A2E1B" stroke="#818CF8" strokeWidth="1.2" />
        <circle cx="180" cy="30" r="11" fill="#C6865E" />
        <text x="180" y="72" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="bold">
          COURTROOM BENCH
        </text>
        {/* Counsel tables */}
        <rect x="42" y="108" width="110" height="24" rx="4" fill="#5C3A21" />
        <text x="97" y="124" textAnchor="middle" fill="#C7D2FE" fontSize="9">YOUR COUNSEL</text>
        <rect x="208" y="108" width="110" height="24" rx="4" fill="#5C3A21" />
        <text x="263" y="124" textAnchor="middle" fill="#FCA5A5" fontSize="9">OPPOSING</text>
      </svg>
    );
  }

  // Dynamic Scene Stage Graphic for remaining 7 careers
  return (
    <svg viewBox="0 0 360 155" className="w-full h-36 rounded-xl border border-slate-800 bg-[#050B16]">
      <rect x="20" y="16" width="320" height="122" rx="10" fill="#091124" stroke={accent} strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="180" cy="72" r="36" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="2" strokeDasharray="6 4" />
      <text x="180" y="68" textAnchor="middle" fill={accent} fontSize="12" fontWeight="bold">
        {DISTRICTS[careerId].companyName.toUpperCase()}
      </text>
      <text x="180" y="88" textAnchor="middle" fill="#CBD5E1" fontSize="10">
        LIVE SCENARIO BEAT {beatIndex + 1} / 3
      </text>
    </svg>
  );
}

export default function CareerSceneModal({
  careerId,
  language,
  onStartShift,
  onOpenWebsite,
  onClose,
}: CareerSceneModalProps) {
  const isTe = language === 'te';
  const scene = CAREER_SCENES[careerId];
  const district = DISTRICTS[careerId];
  const mentor = AVATARS[scene.mentorId];

  const [beatIndex, setBeatIndex] = useState(0);
  const [score, setScore] = useState(40);
  const [chosen, setChosen] = useState<SceneChoice | null>(null);
  const [completed, setCompleted] = useState(false);

  const lipSyncRef = useRef(0);
  const exprRef = useRef<FacialExpression>('encouraging');

  const currentBeat = scene.beats[beatIndex];

  const speakLine = (text: string, expr: FacialExpression = 'encouraging') => {
    exprRef.current = expr;
    soundEngine.speakText(text, {
      language,
      careerId,
      pitch: mentor.voicePitch,
      rate: mentor.voiceRate,
      onLipSync: (amp) => {
        lipSyncRef.current = amp;
      },
    });
  };

  useEffect(() => {
    setBeatIndex(0);
    setScore(40);
    setChosen(null);
    setCompleted(false);
  }, [careerId]);

  useEffect(() => {
    if (completed) return;
    const line = isTe
      ? `${currentBeat.narrationTe} ${currentBeat.dialogueLineTe}`
      : `${currentBeat.narrationEn} ${currentBeat.dialogueLineEn}`;
    speakLine(line, beatIndex === 1 ? 'serious' : 'encouraging');
    return () => {
      soundEngine.stopSpeech((amp) => {
        lipSyncRef.current = amp;
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beatIndex, careerId, language, completed]);

  const handleChoose = (choice: SceneChoice) => {
    if (chosen) return;
    setChosen(choice);
    if (choice.isOptimal) soundEngine.playSuccess();
    else soundEngine.playAlert();
    setScore((prev) => Math.max(10, Math.min(100, prev + choice.delta)));
    speakLine(isTe ? choice.outcomeTe : choice.outcomeEn, choice.isOptimal ? 'encouraging' : 'serious');
  };

  const handleNextBeat = () => {
    soundEngine.playClick();
    if (beatIndex < scene.beats.length - 1) {
      setChosen(null);
      setBeatIndex((i) => i + 1);
    } else {
      setCompleted(true);
      const wrap = isTe
        ? `${scene.titleTe} సీన్ పూర్తయింది! మీ స్కోర్ ${score}%. ఇప్పుడు 60 సెకన్ల షిఫ్ట్ కూడా ట్రై చేయండి.`
        : `Scene complete! Your ${district.shortName} scene score is ${score}%. Try the 60-second Virtual Shift next to test under time pressure.`;
      speakLine(wrap, 'encouraging');
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/82 p-3 sm:p-5 overflow-y-auto custom-scroll">
      <div className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-[#080F22] p-5 sm:p-6 shadow-2xl space-y-5 my-auto">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
          <div>
            <p className="text-xs font-semibold flex items-center gap-1.5" style={{ color: district.color }}>
              <Theater className="w-3.5 h-3.5" />
              FutureMe {isTe ? 'లైవ్ రోల్‌ప్లే సీన్' : 'Interactive Workday Scene'} · {district.shortName}
            </p>
            <h2 className="text-xl font-bold text-slate-50 mt-0.5">
              {isTe ? scene.titleTe : scene.titleEn}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTe ? scene.settingTe : scene.settingEn}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-right">
              <span className="block text-[10px] text-slate-400">
                {isTe ? scene.metricLabelTe : scene.metricLabelEn}
              </span>
              <span className="font-mono text-lg font-bold" style={{ color: district.color }}>
                {score}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.stopSpeech();
                onClose();
              }}
              aria-label="Close scene"
              className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!completed ? (
          <div className="space-y-4">
            {/* Visual Stage + Mentor Face */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-8">
                <SceneVisualIllustration careerId={careerId} beatIndex={beatIndex} accent={district.color} />
              </div>

              <div className="md:col-span-4 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#050A16] p-3">
                <MentorFaceViewport avatarId={scene.mentorId} lipSyncRef={lipSyncRef} expressionRef={exprRef} size="sm" />
                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-bold" style={{ color: mentor.accentColor }}>
                    {isTe ? currentBeat.dialogueSpeakerTe : currentBeat.dialogueSpeakerEn}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {isTe ? currentBeat.stageTagTe : currentBeat.stageTagEn}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      speakLine(
                        isTe
                          ? `${currentBeat.narrationTe} ${currentBeat.dialogueLineTe}`
                          : `${currentBeat.narrationEn} ${currentBeat.dialogueLineEn}`
                      )
                    }
                    className="text-[11px] font-semibold text-[#00F5D4] flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3 h-3" />
                    {isTe ? 'మళ్ళీ విను' : 'Replay Voice'}
                  </button>
                </div>
              </div>
            </div>

            {/* Scene Narration & Dialogue Box */}
            <div className="rounded-xl border border-slate-800 bg-[#050A16] p-4 space-y-2">
              <p className="text-xs text-slate-400">
                {isTe ? currentBeat.narrationTe : currentBeat.narrationEn}
              </p>
              <p className="text-sm sm:text-base font-medium text-slate-100 leading-relaxed">
                &ldquo;{isTe ? currentBeat.dialogueLineTe : currentBeat.dialogueLineEn}&rdquo;
              </p>
            </div>

            {/* Action Choices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentBeat.choices.map((choice) => {
                const isSelected = chosen?.id === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={Boolean(chosen)}
                    onClick={() => handleChoose(choice)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? choice.isOptimal
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-100'
                          : 'border-rose-500 bg-rose-500/15 text-rose-100'
                        : chosen
                        ? 'border-slate-800 bg-slate-900/40 text-slate-500'
                        : 'border-slate-700 bg-slate-900/80 text-slate-100 hover:border-[#00F5D4]'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-semibold leading-snug">
                      {isTe ? choice.labelTe : choice.labelEn}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Immediate Consequence & Next Button */}
            {chosen && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-slate-700 bg-slate-900/90 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 ${chosen.isOptimal ? 'text-emerald-400' : 'text-amber-400'}`}
                  />
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {isTe ? chosen.outcomeTe : chosen.outcomeEn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNextBeat}
                  className="px-4 py-2.5 rounded-xl text-[#060B19] text-xs font-bold whitespace-nowrap cursor-pointer shrink-0"
                  style={{ backgroundColor: district.color }}
                >
                  {beatIndex < scene.beats.length - 1
                    ? isTe
                      ? 'తదుపరి సీన్ →'
                      : 'Next Scene Beat →'
                    : isTe
                    ? 'సీన్ ఫలితం చూడు'
                    : 'Finish Scene'}
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Scene Finale Summary */
          <div className="rounded-2xl border border-slate-700 bg-[#050A16] p-6 space-y-5 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-xl mx-auto">
              <h3 className="text-xl font-bold text-slate-50">
                {isTe ? 'సీన్ అనుభవం పూర్తయింది!' : `${district.shortName} Scene Complete`} · {score}%
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isTe
                  ? 'ఈ వాస్తవ సన్నివేశాన్ని ఆడినప్పుడు మీకు ఆసక్తి మరియు ఉత్సాహం కలిగిందా? ఇప్పుడు 60 సెకన్ల టైమర్ షిఫ్ట్ కూడా పరీక్షించి FutureMe రియాలిటీ రిపోర్ట్ పొందండి.'
                  : 'Ask yourself honestly: did stepping through this exact workday scenario energize you? Next, test your instincts under pressure in the 60-Second Virtual Shift.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setBeatIndex(0);
                  setScore(40);
                  setChosen(null);
                  setCompleted(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isTe ? 'సీన్ మళ్ళీ ఆడు' : 'Replay Scene'}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                  onOpenWebsite(careerId);
                }}
                className="px-4 py-2.5 rounded-xl border border-sky-500/40 bg-sky-500/15 text-sky-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Globe2 className="w-3.5 h-3.5" />
                {isTe ? 'వర్క్‌బెంచ్ ఓపెన్ చెయ్యి' : 'Open Workbench'}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                  onStartShift(careerId);
                }}
                className="px-5 py-2.5 rounded-xl text-[#060B19] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: district.color }}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isTe ? '60s వర్చువల్ షిఫ్ట్ ప్రారంభించు' : 'Start 60s Virtual Shift'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
