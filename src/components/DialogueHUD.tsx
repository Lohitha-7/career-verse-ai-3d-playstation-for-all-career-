import { useEffect, useRef, useState } from 'react';
import {
  CheckSquare,
  ImageIcon,
  Loader2,
  Maximize2,
  Mic,
  MicOff,
  Radio,
  Send,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import { soundEngine, startVoiceRecognition, type SpeechRecognitionHandle } from '../audio/soundEngine';
import { AVATARS, DISTRICTS, getQuickQuestions } from '../data/careerKnowledge';
import {
  buildGuideArrivalBriefing,
  getColleagueById,
  getColleaguesForCareer,
} from '../data/colleagues';
import { getDefaultCareerImage } from '../data/defaultCareerImages';
import { ROOM_HANDS_ON_CHALLENGES } from '../data/roomTasks';
import type { AvatarId, CareerId, FacialExpression, LanguageMode } from '../types/career';

interface DialogueHUDProps {
  avatarId: AvatarId | null;
  colleagueId: string | null;
  isArrivalBriefing?: boolean;
  language: LanguageMode;
  lipSyncRef: React.MutableRefObject<number>;
  expressionRef: React.MutableRefObject<FacialExpression>;
  onSwitchToMentor: (avatarId: AvatarId) => void;
  onSwitchToColleague: (colleagueId: string) => void;
  onOpenRoomTask: (careerId: CareerId) => void;
  onStartShift: (careerId: CareerId) => void;
  onOpenLiveVoice: (careerId: CareerId) => void;
  onClose: () => void;
}

interface StoryTurn {
  sender: 'user' | 'speaker';
  text: string;
}

export default function DialogueHUD({
  avatarId,
  colleagueId,
  isArrivalBriefing = false,
  language,
  lipSyncRef,
  expressionRef,
  onSwitchToMentor,
  onSwitchToColleague,
  onOpenRoomTask,
  onOpenLiveVoice,
  onClose,
}: DialogueHUDProps) {
  const isTe = language === 'te';

  const colleague = colleagueId ? getColleagueById(colleagueId) : undefined;
  const activeCareerId: CareerId = colleague
    ? colleague.careerId
    : avatarId
    ? AVATARS[avatarId].districtId
    : 'software';

  const roomMentorId =
    (Object.keys(AVATARS) as AvatarId[]).find((id) => AVATARS[id].districtId === activeCareerId) ??
    'aarav';
  const roomMentor = AVATARS[roomMentorId];
  const roomColleagues = getColleaguesForCareer(activeCareerId);
  const district = DISTRICTS[activeCareerId];
  const roomTask = ROOM_HANDS_ON_CHALLENGES[activeCareerId];

  const speakerName = colleague ? colleague.name : roomMentor.name;
  const speakerRole = colleague
    ? isTe
      ? `${colleague.roleTe} · సహోద్యోగి`
      : `${colleague.roleEn} · Colleague`
    : isTe
    ? `${roomMentor.roleTe} · మెయిన్ గైడ్`
    : `${roomMentor.roleEn} · Main Guide`;
  const speakerPitch = colleague ? colleague.voicePitch : roomMentor.voicePitch;
  const speakerRate = colleague ? colleague.voiceRate : roomMentor.voiceRate;

  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [autoListen, setAutoListen] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [fullMessage, setFullMessage] = useState('');
  const [visibleChars, setVisibleChars] = useState(0);
  const [lastQuestion, setLastQuestion] = useState<string | null>(null);
  const [history, setHistory] = useState<StoryTurn[]>([]);

  // Default career visual state (no AI-generated images)
  const defaultCareerImageUrl = getDefaultCareerImage(activeCareerId);
  const [imageExpanded, setImageExpanded] = useState(false);

  const recRef = useRef<SpeechRecognitionHandle | null>(null);
  const requestEpochRef = useRef(0);
  const autoListenRef = useRef(autoListen);
  autoListenRef.current = autoListen;

  const startListening = () => {
    setVoiceError(null);
    setListening(true);
    recRef.current = startVoiceRecognition(
      language,
      (transcript) => {
        void askQuestion(transcript);
      },
      (err) => {
        setVoiceError(err);
      },
      () => {
        setListening(false);
      }
    );
  };

  const speakAndAnimate = (text: string, expr: FacialExpression, triggerAutoMic = false) => {
    expressionRef.current = expr;
    setFullMessage(text);
    setVisibleChars(0);

    soundEngine.speakText(text, {
      language,
      careerId: activeCareerId,
      pitch: speakerPitch,
      rate: speakerRate,
      onLipSync: (amp) => {
        lipSyncRef.current = amp;
      },
      onEnd: () => {
        if (triggerAutoMic && autoListenRef.current && !recRef.current) {
          startListening();
        }
      },
    });
  };

  useEffect(() => {
    requestEpochRef.current += 1;

    setLastQuestion(null);
    setVoiceError(null);
    setChatError(null);
    setHistory([]);
    setImageExpanded(false);

    let opening = '';
    if (colleague) {
      opening = isTe ? colleague.greetingTe : colleague.greetingEn;
    } else if (isArrivalBriefing) {
      opening = buildGuideArrivalBriefing(activeCareerId, language);
    } else {
      opening = isTe ? roomMentor.greetingTe : roomMentor.greetingEn;
    }

    setHistory([{ sender: 'speaker', text: opening }]);
    speakAndAnimate(opening, 'encouraging');

    return () => {
      recRef.current?.stop();
      recRef.current = null;
      soundEngine.stopSpeech((amp) => {
        lipSyncRef.current = amp;
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [avatarId, colleagueId, isArrivalBriefing, language]);

  useEffect(() => {
    if (!fullMessage) return;
    if (visibleChars >= fullMessage.length) return;
    const t = window.setTimeout(() => {
      setVisibleChars((c) => Math.min(fullMessage.length, c + 3));
    }, 15);
    return () => window.clearTimeout(t);
  }, [fullMessage, visibleChars]);

  const askQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed || chatBusy) return;
    soundEngine.playClick();
    setLastQuestion(trimmed);
    setVoiceError(null);
    setChatError(null);
    setInput('');
    setChatBusy(true);

    requestEpochRef.current += 1;
    const epoch = requestEpochRef.current;

    const nextHistory = [...history, { sender: 'user' as const, text: trimmed }];
    setHistory(nextHistory);

    try {
      const res = await fetch('/api/dialogue-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          speakerName,
          speakerRole,
          careerId: activeCareerId,
          districtName: district.nameEn,
          isColleague: Boolean(colleague),
          language,
          taskSummary: `${roomTask.titleEn}: ${roomTask.briefEn}`,
          taskClue: colleague ? colleague.taskHintEn : roomMentor.bioEn,
          history: nextHistory,
          userMessage: trimmed,
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        expression?: FacialExpression;
        error?: string;
      };
      if (epoch !== requestEpochRef.current) return;

      if (!res.ok || !data.reply) {
        setChatError(
          data.error ||
            'Could not reach live AI story conversation. Please check GEMINI_API_KEY in Settings > Secrets.'
        );
        setChatBusy(false);
        return;
      }

      const expr = data.expression ?? 'encouraging';
      setHistory((prev) => [...prev, { sender: 'speaker', text: data.reply! }]);
      speakAndAnimate(data.reply, expr, true);
      setChatBusy(false);
    } catch (err) {
      if (epoch !== requestEpochRef.current) return;
      setChatError(err instanceof Error ? err.message : 'Network error connecting to AI conversation.');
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
    startListening();
  };

  const quickChips = colleague
    ? isTe
      ? ['ఈ టాస్క్ ఎలా పూర్తి చేయాలి?', 'ఈ రోల్‌లో రోజువారీ పని ఎలా ఉంటుంది?']
      : ['How should I solve this task?', 'Show me what daily work looks like here']
    : getQuickQuestions(language).slice(0, 2);

  return (
    <>
      <div className="fixed inset-x-0 bottom-3 z-30 flex justify-center px-3 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-4xl rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3.5 shadow-[0_20px_50px_rgba(15,23,42,0.18)] text-slate-900 space-y-2.5">
          {/* Room Team Bar: Main Guide + THIS Room's 2 Colleagues */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 mr-1 flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-[#0D9488]" />
                {isTe ? 'గది టీమ్:' : 'Room Team:'}
              </span>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onSwitchToMentor(roomMentorId);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  !colleague
                    ? 'bg-teal-50 text-teal-800 border border-teal-400'
                    : 'bg-slate-100 text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {roomMentor.name} · {isTe ? 'మెయిన్ గైడ్' : 'Main Guide'}
              </button>

              {roomColleagues.map((c) => {
                const active = colleague?.id === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onSwitchToColleague(c.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-sky-50 text-sky-800 border border-sky-400'
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setAutoListen((v) => !v)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                  autoListen
                    ? 'border-rose-400 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900'
                }`}
              >
                {autoListen
                  ? isTe
                    ? 'కంటిన్యూ వాయిస్ ON'
                    : 'Story Auto-Mic ON'
                  : isTe
                  ? 'ఆటో మైక్'
                  : 'Auto-Mic'}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  if (fullMessage) speakAndAnimate(fullMessage, expressionRef.current);
                }}
                className="px-2.5 py-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-teal-700 flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                {isTe ? 'మళ్ళీ విను' : 'Replay'}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  soundEngine.stopSpeech((amp) => {
                    lipSyncRef.current = amp;
                  });
                  onOpenLiveVoice(activeCareerId);
                }}
                className="px-2.5 py-1 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-800 flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5" />
                {isTe ? 'లైవ్ వాయిస్' : 'Live Voice'}
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.stopSpeech((amp) => {
                    lipSyncRef.current = amp;
                  });
                  onClose();
                }}
                aria-label="Close conversation"
                className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Story Dialogue + Default Related Career Scene Image Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
            {/* Related Default Career Visual */}
            <div className="md:col-span-4 flex flex-col">
              <div className="rounded-xl border border-slate-200 bg-slate-900 overflow-hidden relative flex items-center justify-center min-h-[126px] flex-1">
                <img
                  src={defaultCareerImageUrl}
                  alt={`${district.shortName} studio visual`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover max-h-[146px]"
                />
                <button
                  type="button"
                  onClick={() => setImageExpanded(true)}
                  title="Expand Visual"
                  className="absolute top-1.5 right-1.5 p-1 rounded-md bg-white/95 text-slate-800 shadow-xs hover:bg-white cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-md bg-slate-900/85 px-2 py-0.5 text-[10px] font-semibold text-white">
                  <ImageIcon className="w-2.5 h-2.5 text-[#5EEAD4]" />
                  {isTe ? district.nameTe : district.shortName}
                </span>
              </div>
            </div>

            {/* Speaker Identity + Story Dialogue Text */}
            <div className="md:col-span-8 flex flex-col justify-between gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <h2 className="text-base font-extrabold text-slate-900 whitespace-nowrap">
                    {speakerName}
                  </h2>
                  <span className="text-xs font-medium text-slate-500 truncate">
                    {speakerRole} · {district.companyName}
                  </span>
                </div>
                {chatBusy && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488]">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    {isTe ? 'ఆలోచిస్తున్నారు...' : 'Replying...'}
                  </span>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 space-y-1 min-h-[72px]">
                {lastQuestion && (
                  <p className="text-[11px] text-slate-500 italic truncate">
                    {isTe ? 'మీరు:' : 'You:'} &ldquo;{lastQuestion}&rdquo;
                  </p>
                )}
                <p className="text-sm leading-relaxed text-slate-800 font-medium">
                  {fullMessage.slice(0, visibleChars)}
                </p>
                {chatError && <p className="text-xs text-rose-600 font-medium">{chatError}</p>}
              </div>

              {voiceError && <p className="text-xs text-amber-600">{voiceError}</p>}

              <div className="flex flex-wrap gap-1.5">
                {quickChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={chatBusy}
                    onClick={() => void askQuestion(chip)}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:border-[#0D9488] text-xs font-medium text-slate-700 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Voice Mic / Chat Input + Start Assigned Task in Room */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-0.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void askQuestion(input);
              }}
              className="flex-1 flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={toggleMic}
                className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  listening
                    ? 'border-rose-500 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200'
                }`}
              >
                {listening ? (
                  <MicOff className="w-3.5 h-3.5" />
                ) : (
                  <Mic className="w-3.5 h-3.5 text-[#0D9488]" />
                )}
                {listening ? (isTe ? 'ఆపు' : 'Listening') : isTe ? 'మాట్లాడు' : 'Speak'}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isTe
                    ? `${speakerName} తో కథలాగా మాట్లాడండి లేదా ప్రశ్న అడగండి...`
                    : `Talk with ${speakerName} in real time...`
                }
                className="flex-1 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />

              <button
                type="submit"
                disabled={chatBusy}
                aria-label="Send message"
                className="p-2 rounded-xl border border-slate-200 bg-slate-900 hover:bg-slate-800 text-white cursor-pointer disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                soundEngine.stopSpeech((amp) => {
                  lipSyncRef.current = amp;
                });
                onOpenRoomTask(activeCareerId);
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0284C7] hover:opacity-95 text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shadow-sm cursor-pointer"
            >
              <CheckSquare className="w-4 h-4" />
              {isTe ? 'గదిలో టాస్క్ ప్రారంభించు' : 'Start Assigned Task in Room'}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Default Career Visual Lightbox */}
      {imageExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-6"
          onClick={() => setImageExpanded(false)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden bg-slate-950 p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setImageExpanded(false)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={defaultCareerImageUrl}
              alt={`${district.shortName} expanded visual`}
              referrerPolicy="no-referrer"
              className="w-full rounded-xl object-contain max-h-[80vh]"
            />
          </div>
        </div>
      )}
    </>
  );
}
