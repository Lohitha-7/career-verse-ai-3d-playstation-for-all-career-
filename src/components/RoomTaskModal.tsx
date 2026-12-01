import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  ImageIcon,
  Loader2,
  MessageCircle,
  Mic,
  MicOff,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { soundEngine, startVoiceRecognition, type SpeechRecognitionHandle } from '../audio/soundEngine';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import { getColleaguesForCareer } from '../data/colleagues';
import { getDefaultCareerImage } from '../data/defaultCareerImages';
import { ROOM_HANDS_ON_CHALLENGES } from '../data/roomTasks';
import type { AvatarId, CareerId, FacialExpression, LanguageMode } from '../types/career';

interface RoomTaskModalProps {
  careerId: CareerId;
  language: LanguageMode;
  alreadyDone: boolean;
  lipSyncRef?: React.MutableRefObject<number>;
  expressionRef?: React.MutableRefObject<FacialExpression>;
  onFocusSpeaker?: (
    speaker: { type: 'mentor'; avatarId: AvatarId } | { type: 'colleague'; colleagueId: string } | null
  ) => void;
  onComplete: (careerId: CareerId) => void;
  onStartShift: (careerId: CareerId) => void;
  onOpenSurvivalReport?: () => void;
  onClose: () => void;
}

export default function RoomTaskModal({
  careerId,
  language,
  alreadyDone,
  lipSyncRef,
  expressionRef,
  onFocusSpeaker,
  onComplete,
  onStartShift,
  onOpenSurvivalReport,
  onClose,
}: RoomTaskModalProps) {
  const isTe = language === 'te';
  const district = DISTRICTS[careerId];
  const task = ROOM_HANDS_ON_CHALLENGES[careerId];
  const mainGuide =
    Object.values(AVATARS).find((a) => a.districtId === careerId) ?? AVATARS.aarav;
  const colleagues = getColleaguesForCareer(careerId);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [solved, setSolved] = useState(alreadyDone);

  // Live Team Helper state: speak/ask Main Guide OR either Colleague while doing the task inside the room
  const [activeHelperKey, setActiveHelperKey] = useState<'guide' | string>('guide');
  const [helperReply, setHelperReply] = useState<string>('');
  const [helperAskInput, setHelperAskInput] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const defaultStationImage = getDefaultCareerImage(careerId);

  const recRef = useRef<SpeechRecognitionHandle | null>(null);
  const reqEpochRef = useRef(0);

  useEffect(() => {
    onFocusSpeaker?.({ type: 'mentor', avatarId: mainGuide.id });
    return () => {
      onFocusSpeaker?.(null);
      soundEngine.stopSpeech((amp) => {
        if (lipSyncRef) lipSyncRef.current = amp;
      });
      recRef.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [careerId]);

  const selectedOption = task.options.find((o) => o.id === selectedId) ?? null;

  const activeColleague =
    activeHelperKey === 'guide' ? null : colleagues.find((c) => c.id === activeHelperKey) ?? null;

  const speakHelperReply = (text: string, pitch: number, rate: number, expr: FacialExpression = 'encouraging') => {
    setHelperReply(text);
    if (expressionRef) expressionRef.current = expr;
    soundEngine.speakText(text, {
      language,
      careerId,
      pitch,
      rate,
      onLipSync: (amp) => {
        if (lipSyncRef) lipSyncRef.current = amp;
      },
    });
  };

  const handleRequestHint = (targetKey: 'guide' | string) => {
    soundEngine.playClick();
    setActiveHelperKey(targetKey);
    setChatError(null);
    reqEpochRef.current += 1;

    if (targetKey === 'guide') {
      onFocusSpeaker?.({ type: 'mentor', avatarId: mainGuide.id });
      const hint = isTe
        ? `${mainGuide.name} (మెయిన్ గైడ్): ఈ గది టాస్క్‌లో వివరాలను గమనించి అసలు కారణాన్ని పరిష్కరించే ఆప్షన్ ఎంచుకోండి. సహోద్యోగులు ${colleagues.map((c) => c.name).join(', ')} వద్ద క్లూస్ ఉన్నాయి!`
        : `${mainGuide.name} (Main Guide): Check the live station clue carefully and pick the fix that solves the root cause. Ask ${colleagues.map((c) => c.name).join(' or ')} anytime!`;
      speakHelperReply(hint, mainGuide.voicePitch, mainGuide.voiceRate, 'encouraging');
    } else {
      const col = colleagues.find((c) => c.id === targetKey);
      if (col) {
        onFocusSpeaker?.({ type: 'colleague', colleagueId: col.id });
        const hint = isTe ? `${col.name}: ${col.taskHintTe}` : `${col.name}: ${col.taskHintEn}`;
        speakHelperReply(hint, col.voicePitch, col.voiceRate, 'encouraging');
      }
    }
  };

  const askHelperQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed || chatBusy) return;
    soundEngine.playClick();
    setVoiceError(null);
    setChatError(null);
    setHelperAskInput('');
    setChatBusy(true);

    reqEpochRef.current += 1;
    const epoch = reqEpochRef.current;

    const speakerName = activeColleague ? activeColleague.name : mainGuide.name;
    const speakerRole = activeColleague ? activeColleague.roleEn : mainGuide.roleEn;
    const pitch = activeColleague ? activeColleague.voicePitch : mainGuide.voicePitch;
    const rate = activeColleague ? activeColleague.voiceRate : mainGuide.voiceRate;

    if (activeColleague) {
      onFocusSpeaker?.({ type: 'colleague', colleagueId: activeColleague.id });
    } else {
      onFocusSpeaker?.({ type: 'mentor', avatarId: mainGuide.id });
    }

    try {
      const res = await fetch('/api/dialogue-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          speakerName,
          speakerRole,
          careerId,
          districtName: district.nameEn,
          isColleague: Boolean(activeColleague),
          language,
          taskSummary: `${task.titleEn}: ${task.briefEn} Evidence: ${task.artifactLines.join(' | ')}`,
          taskClue: activeColleague
            ? activeColleague.taskHintEn
            : `${mainGuide.bioEn}. Helpful colleagues: ${colleagues.map((c) => `${c.name}: ${c.taskHintEn}`).join(' / ')}`,
          history: helperReply ? [{ sender: 'speaker', text: helperReply }] : [],
          userMessage: trimmed,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        expression?: FacialExpression;
        error?: string;
      };
      if (epoch !== reqEpochRef.current) return;

      if (!res.ok || !data.reply) {
        setChatError(
          data.error ||
            'Could not reach AI teammate help. Please verify GEMINI_API_KEY in Settings > Secrets.'
        );
        setChatBusy(false);
        return;
      }

      speakHelperReply(`${speakerName}: ${data.reply}`, pitch, rate, data.expression ?? 'encouraging');
      setChatBusy(false);
    } catch (err) {
      if (epoch !== reqEpochRef.current) return;
      setChatError(err instanceof Error ? err.message : 'Network error.');
      setChatBusy(false);
    }
  };

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      recRef.current = null;
      setListening(false);
      return;
    }
    setVoiceError(null);
    setListening(true);
    recRef.current = startVoiceRecognition(
      language,
      (transcript) => void askHelperQuestion(transcript),
      (err) => setVoiceError(err),
      () => setListening(false)
    );
  };

  const handleSelectOption = (optionId: string) => {
    soundEngine.playClick();
    setSelectedId(optionId);
    const opt = task.options.find((o) => o.id === optionId);
    if (opt?.correct) {
      setSolved(true);
      soundEngine.playSuccess();
      onComplete(careerId);
    } else {
      soundEngine.playTimerTick(true);
    }
  };

  return (
    <div className="fixed inset-y-3 right-3 z-30 w-[calc(100%-24px)] md:w-[465px] pointer-events-none flex flex-col">
      <div className="pointer-events-auto flex flex-col max-h-full rounded-3xl border border-slate-200 bg-white p-4 sm:p-5 shadow-[0_24px_60px_rgba(15,23,42,0.2)] text-slate-900 overflow-y-auto custom-scroll space-y-4">
        {/* Compact Header showing room + live status */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D9488]">
              <Cpu className="w-3.5 h-3.5" />
              <span>{district.companyName}</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600">
                {isTe ? task.stationNameTe : task.stationNameEn}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {isTe ? task.titleTe : task.titleEn}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.stopSpeech((amp) => {
                if (lipSyncRef) lipSyncRef.current = amp;
              });
              onClose();
            }}
            aria-label="Close room task"
            className="p-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Team Collaboration & Face-to-Face Voice Box inside the Room */}
        <div className="rounded-2xl border border-teal-100 bg-teal-50/50 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#0D9488]" />
              {isTe ? 'గదిలోని గైడ్ & సహోద్యోగుల సహాయం:' : 'Ask Guide & Colleagues in Room:'}
            </p>
            <span className="text-[10px] font-semibold text-teal-700">
              {isTe ? 'ఎడమవైపు చూడండి' : 'Live 3D Focus'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleRequestHint('guide')}
              className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                activeHelperKey === 'guide'
                  ? 'border-[#0D9488] bg-white text-teal-900 shadow-xs'
                  : 'border-slate-200 bg-white/80 text-slate-700 hover:border-teal-300'
              }`}
            >
              <MessageCircle className="w-3 h-3 text-[#0D9488]" />
              {mainGuide.name} ({isTe ? 'గైడ్' : 'Guide'})
            </button>

            {colleagues.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => handleRequestHint(c.id)}
                className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                  activeHelperKey === c.id
                    ? 'border-sky-500 bg-white text-sky-900 shadow-xs'
                    : 'border-slate-200 bg-white/80 text-slate-700 hover:border-sky-300'
                }`}
              >
                <Volume2 className="w-3 h-3 text-sky-600" />
                {c.name}
              </button>
            ))}
          </div>

          {/* Default Career Station Reference Visual */}
          <div className="rounded-xl border border-slate-200 bg-slate-900 overflow-hidden relative flex items-center justify-center">
            <img
              src={defaultStationImage}
              alt={`${district.shortName} station visual`}
              referrerPolicy="no-referrer"
              className="w-full h-32 object-cover"
            />
            <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-2 py-0.5 text-[10px] font-semibold text-white">
              <ImageIcon className="w-2.5 h-2.5 text-[#5EEAD4]" />
              {isTe ? task.stationNameTe : task.stationNameEn}
            </span>
          </div>

          {helperReply && (
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800 leading-relaxed font-medium">
              {helperReply}
            </div>
          )}

          {chatError && <p className="text-[11px] text-rose-600 font-medium">{chatError}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void askHelperQuestion(helperAskInput);
            }}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={toggleMic}
              className={`px-2.5 py-2 rounded-xl border text-[11px] font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                listening
                  ? 'border-rose-500 bg-rose-50 text-rose-700'
                  : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-[#0D9488]" />}
              {listening ? (isTe ? 'ఆపు' : 'Stop') : isTe ? 'మాట్లాడు' : 'Speak'}
            </button>

            <input
              type="text"
              value={helperAskInput}
              onChange={(e) => setHelperAskInput(e.target.value)}
              placeholder={
                isTe
                  ? `${activeColleague ? activeColleague.name : mainGuide.name} తో మాట్లాడండి...`
                  : `Ask ${activeColleague ? activeColleague.name : mainGuide.name} for help...`
              }
              className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0D9488] focus:outline-none"
            />

            <button
              type="submit"
              disabled={chatBusy}
              aria-label="Ask teammate"
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white cursor-pointer disabled:opacity-50"
            >
              {chatBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            </button>
          </form>

          {voiceError && <p className="text-[11px] text-amber-600">{voiceError}</p>}
        </div>

        {/* Assigned Room Task Station & Decision */}
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            {isTe ? task.briefTe : task.briefEn}
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] space-y-1 text-emerald-300">
            {task.artifactLines.map((line, i) => (
              <div key={i} className="leading-relaxed">
                {line}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold text-slate-700">
              {isTe ? 'సరైన పరిష్కారం ఎంచుకోండి:' : 'Select Your Action Inside This Room:'}
            </span>
            {task.options.map((opt) => {
              const chosen = selectedId === opt.id;
              const isCorrect = chosen && opt.correct;
              const isWrong = chosen && !opt.correct;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left rounded-xl border px-3 py-2.5 text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                      : isWrong
                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-[#0D9488] hover:bg-white'
                  }`}
                >
                  <span
                    className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                      isCorrect
                        ? 'bg-emerald-600 text-white'
                        : isWrong
                        ? 'bg-rose-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt.id.toUpperCase()}
                  </span>
                  <span className="leading-snug">{isTe ? opt.labelTe : opt.labelEn}</span>
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                selectedOption.correct
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-rose-300 bg-rose-50 text-rose-900'
              }`}
            >
              <div className="flex items-start gap-2">
                {selectedOption.correct ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <RotateCcw className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <span>{isTe ? selectedOption.feedbackTe : selectedOption.feedbackEn}</span>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200">
            <span className="text-xs font-bold text-slate-700">
              {solved
                ? isTe
                  ? 'ఈ గది టాస్క్ పూర్తయింది!'
                  : 'Room Task Completed!'
                : isTe
                ? 'టాస్క్ పూర్తి చేయండి'
                : 'Complete task to unlock badge'}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.stopSpeech((amp) => {
                    if (lipSyncRef) lipSyncRef.current = amp;
                  });
                  onClose();
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                {isTe ? 'గదిలోకి వెళ్ళు' : 'Back to Room'}
              </button>

              {solved && onOpenSurvivalReport && (
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    soundEngine.stopSpeech((amp) => {
                      if (lipSyncRef) lipSyncRef.current = amp;
                    });
                    onClose();
                    onOpenSurvivalReport();
                  }}
                  className="px-3 py-2 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
                  {isTe ? 'సర్వైవల్ చెక్' : 'Check Survival'}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  soundEngine.stopSpeech((amp) => {
                    if (lipSyncRef) lipSyncRef.current = amp;
                  });
                  onClose();
                  onStartShift(careerId);
                }}
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0284C7] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isTe ? '60s షిఫ్ట్' : '60s Shift'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
