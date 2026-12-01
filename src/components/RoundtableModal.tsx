import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Play, Square, Users, X } from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { AVATARS, DISTRICTS, getAvatarPairDialogue, type AvatarDialogueTurn } from '../data/careerKnowledge';
import MentorFaceViewport from '../three/MentorFaceViewport';
import type { AvatarId, FacialExpression, LanguageMode } from '../types/career';

interface RoundtableModalProps {
  initialSpeakerA?: AvatarId;
  language: LanguageMode;
  onClose: () => void;
}

const TOPICS = [
  { id: '', labelEn: 'Cross-Career Reality Debate', labelTe: 'రెండు రంగాల వాస్తవ చర్చ' },
  { id: 'math', labelEn: 'Is Strong Math Mandatory?', labelTe: 'భారీ మ్యాథ్స్ తప్పనిసరా?' },
  { id: 'stress', labelEn: 'Daily Stress & Burnout Comparison', labelTe: 'రోజువారీ ఒత్తిడి పోలిక' },
  { id: 'entry', labelEn: 'How Beginners Can Break In', labelTe: 'కొత్తవారు ఎలా ప్రారంభించాలి?' },
];

export default function RoundtableModal({
  initialSpeakerA = 'aarav',
  language,
  onClose,
}: RoundtableModalProps) {
  const isTe = language === 'te';
  const [mode, setMode] = useState<'pair' | 'roundtable'>('pair');
  const [speakerA, setSpeakerA] = useState<AvatarId>(initialSpeakerA);
  const [speakerB, setSpeakerB] = useState<AvatarId>(initialSpeakerA === 'meera' ? 'aarav' : 'meera');
  const [topic, setTopic] = useState('');
  const [turns, setTurns] = useState<AvatarDialogueTurn[]>([]);
  const [activeTurnIdx, setActiveTurnIdx] = useState<number>(-1);
  const [playing, setPlaying] = useState(false);

  const lipSyncARef = useRef(0);
  const lipSyncBRef = useRef(0);
  const exprARef = useRef<FacialExpression>('neutral');
  const exprBRef = useRef<FacialExpression>('neutral');
  const playbackCancelRef = useRef(false);

  useEffect(() => {
    if (mode === 'pair') {
      const safeB = speakerA === speakerB ? (speakerA === 'aarav' ? 'meera' : 'aarav') : speakerB;
      if (safeB !== speakerB) setSpeakerB(safeB);
      setTurns(getAvatarPairDialogue(speakerA, safeB, topic || undefined));
    } else {
      // 4-Lead Mentor Roundtable
      const leads: AvatarId[] = ['aarav', 'meera', 'vikram', 'ananya'];
      const t1 = getAvatarPairDialogue(leads[0], leads[1], topic || 'stress');
      const t2 = getAvatarPairDialogue(leads[2], leads[3], topic || 'entry');
      setTurns([...t1, ...t2]);
    }
    stopConversation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, speakerA, speakerB, topic]);

  const stopConversation = () => {
    playbackCancelRef.current = true;
    setPlaying(false);
    setActiveTurnIdx(-1);
    lipSyncARef.current = 0;
    lipSyncBRef.current = 0;
    soundEngine.stopSpeech();
  };

  useEffect(() => {
    return () => {
      playbackCancelRef.current = true;
      soundEngine.stopSpeech();
    };
  }, []);

  const playTurns = (list: AvatarDialogueTurn[], index: number) => {
    if (playbackCancelRef.current || index >= list.length) {
      setPlaying(false);
      setActiveTurnIdx(-1);
      lipSyncARef.current = 0;
      lipSyncBRef.current = 0;
      return;
    }
    const turn = list[index];
    const av = AVATARS[turn.speakerId];
    setActiveTurnIdx(index);

    const isA = turn.speakerId === speakerA || (mode === 'roundtable' && (turn.speakerId === 'aarav' || turn.speakerId === 'vikram'));
    if (isA) {
      exprARef.current = turn.expression;
    } else {
      exprBRef.current = turn.expression;
    }

    const text = isTe ? turn.textTe : turn.textEn;
    soundEngine.speakText(text, {
      language,
      careerId: av.districtId,
      pitch: av.voicePitch,
      rate: av.voiceRate,
      onLipSync: (amp) => {
        if (isA) {
          lipSyncARef.current = amp;
          lipSyncBRef.current = 0;
        } else {
          lipSyncBRef.current = amp;
          lipSyncARef.current = 0;
        }
      },
      onEnd: () => {
        if (!playbackCancelRef.current) {
          window.setTimeout(() => playTurns(list, index + 1), 300);
        }
      },
    });
  };

  const handleStart = () => {
    soundEngine.playClick();
    playbackCancelRef.current = false;
    setPlaying(true);
    playTurns(turns, 0);
  };

  const activeTurn = activeTurnIdx >= 0 ? turns[activeTurnIdx] : null;
  const leftAvatarId: AvatarId =
    mode === 'roundtable' && activeTurn && (activeTurn.speakerId === 'aarav' || activeTurn.speakerId === 'vikram')
      ? activeTurn.speakerId
      : mode === 'roundtable'
      ? 'aarav'
      : speakerA;
  const rightAvatarId: AvatarId =
    mode === 'roundtable' && activeTurn && (activeTurn.speakerId === 'meera' || activeTurn.speakerId === 'ananya')
      ? activeTurn.speakerId
      : mode === 'roundtable'
      ? 'meera'
      : speakerB;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 overflow-y-auto custom-scroll">
      <div className="w-full max-w-4xl rounded-2xl border border-slate-700 bg-[#091124] p-5 sm:p-6 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Users className="w-5 h-5 text-violet-400" />
              {isTe ? 'అవతార్-టు-అవతార్ చర్చ & మెంటర్ రౌండ్‌టేబుల్' : 'Avatar-to-Avatar Conversations & Mentor Roundtable'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isTe
                ? 'ఏ రెండు అవతార్లనైనా ఎంచుకుని, వారి మధ్య లైవ్ వాయిస్ చర్చను చూడండి.'
                : 'Pair any two avatars across departments—or run the 4-Mentor Plaza Roundtable.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex p-1 rounded-lg bg-slate-900 border border-slate-800">
              <button
                type="button"
                onClick={() => setMode('pair')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  mode === 'pair' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400'
                }`}
              >
                {isTe ? 'ఏ ఇద్దరు అవతార్లు' : 'Any Two Avatars'}
              </button>
              <button
                type="button"
                onClick={() => setMode('roundtable')}
                className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  mode === 'roundtable' ? 'bg-slate-800 text-violet-300' : 'text-slate-400'
                }`}
              >
                {isTe ? '4-మెంటర్ రౌండ్‌టేబుల్' : '4-Mentor Roundtable'}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                stopConversation();
                onClose();
              }}
              aria-label="Close"
              className="p-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {mode === 'pair' && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  {isTe ? 'మొదటి అవతార్ (Speaker A)' : 'Avatar A'}
                </label>
                <select
                  value={speakerA}
                  onChange={(e) => setSpeakerA(e.target.value as AvatarId)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100"
                >
                  {(Object.keys(AVATARS) as AvatarId[]).map((id) => (
                    <option key={id} value={id}>
                      {AVATARS[id].name} — {DISTRICTS[AVATARS[id].districtId].shortName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  {isTe ? 'రెండవ అవతార్ (Speaker B)' : 'Avatar B'}
                </label>
                <select
                  value={speakerB}
                  onChange={(e) => setSpeakerB(e.target.value as AvatarId)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100"
                >
                  {(Object.keys(AVATARS) as AvatarId[])
                    .filter((id) => id !== speakerA)
                    .map((id) => (
                      <option key={id} value={id}>
                        {AVATARS[id].name} — {DISTRICTS[AVATARS[id].districtId].shortName}
                      </option>
                    ))}
                </select>
              </div>
            </>
          )}

          <div className={mode === 'roundtable' ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              {isTe ? 'చర్చ అంశం' : 'Conversation Topic'}
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100"
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {isTe ? t.labelTe : t.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            {!playing ? (
              <button
                type="button"
                onClick={handleStart}
                className="w-full py-2 px-4 rounded-lg bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {isTe ? 'లైవ్ చర్చ ప్రారంభించు' : 'Play Live Conversation'}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopConversation}
                className="w-full py-2 px-4 rounded-lg border border-rose-500 bg-rose-500/20 text-rose-200 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                {isTe ? 'ఆపు' : 'Stop'}
              </button>
            )}
          </div>
        </div>

        {/* Dual Live 3D Face Stage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center rounded-xl border border-slate-800 bg-[#050A16] p-4">
          <div className="md:col-span-3 flex flex-col items-center text-center gap-2">
            <MentorFaceViewport
              avatarId={leftAvatarId}
              lipSyncRef={lipSyncARef}
              expressionRef={exprARef}
              size="lg"
            />
            <div>
              <p className="text-sm font-bold text-slate-100">{AVATARS[leftAvatarId].name}</p>
              <p className="text-[11px] text-slate-400">
                {isTe ? AVATARS[leftAvatarId].roleTe : AVATARS[leftAvatarId].roleEn}
              </p>
            </div>
          </div>

          <div className="md:col-span-6 space-y-2.5 max-h-60 overflow-y-auto custom-scroll px-1">
            {turns.map((turn, idx) => {
              const av = AVATARS[turn.speakerId];
              const isCurrent = idx === activeTurnIdx;
              return (
                <div
                  key={`${turn.speakerId}-${idx}`}
                  onClick={() => {
                    playbackCancelRef.current = false;
                    setPlaying(true);
                    playTurns(turns, idx);
                  }}
                  className={`rounded-xl border p-3 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#00F5D4] bg-slate-900'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold" style={{ color: av.accentColor }}>
                      {av.name}
                    </span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      {DISTRICTS[av.districtId].shortName}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200">
                    {isTe ? turn.textTe : turn.textEn}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="md:col-span-3 flex flex-col items-center text-center gap-2">
            <MentorFaceViewport
              avatarId={rightAvatarId}
              lipSyncRef={lipSyncBRef}
              expressionRef={exprBRef}
              size="lg"
            />
            <div>
              <p className="text-sm font-bold text-slate-100">{AVATARS[rightAvatarId].name}</p>
              <p className="text-[11px] text-slate-400">
                {isTe ? AVATARS[rightAvatarId].roleTe : AVATARS[rightAvatarId].roleEn}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
