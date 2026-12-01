import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Gamepad2,
  MessageSquare,
  Radio,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { AVATARS, DISTRICTS } from '../data/careerKnowledge';
import { getColleaguesForCareer } from '../data/colleagues';
import { getRoomTasksForCareer } from '../data/roomTasks';
import type {
  CareerId,
  LanguageMode,
  ProximityPrompt,
  SavedCareerVerseState,
} from '../types/career';

interface WorldHUDProps {
  state: SavedCareerVerseState;
  currentZone: CareerId | 'plaza';
  telemetry: { x: number; z: number; yaw: number; seated: boolean; seatedDistrict: CareerId | null };
  proximity: ProximityPrompt | null;
  muted: boolean;
  onToggleMute: () => void;
  onToggleLanguage: (lang: LanguageMode) => void;
  onInteract: () => void;
  onSitToggle: () => void;
  onSitAtRoomDesk: (careerId: CareerId) => void;
  onOpenRoomTask: (careerId: CareerId) => void;
  onStartShift: (careerId: CareerId) => void;
  onTalkDistrictMentor: (careerId: CareerId) => void;
  onTalkColleague: (colleagueId: string) => void;
  onOpenLiveVoice: (careerId: CareerId) => void;
  onOpenSurvivalReport: () => void;
  onChangeDreamCareer: () => void;
  onMobileMove: (x: number, y: number) => void;
  onMobileSprint: (s: boolean) => void;
  onMobileJump: () => void;
}

export default function WorldHUD({
  state,
  currentZone,
  telemetry,
  proximity,
  muted,
  onToggleMute,
  onToggleLanguage,
  onInteract,
  onSitToggle,
  onSitAtRoomDesk,
  onOpenRoomTask,
  onStartShift,
  onTalkDistrictMentor,
  onTalkColleague,
  onOpenLiveVoice,
  onOpenSurvivalReport,
  onChangeDreamCareer,
  onMobileMove,
  onMobileSprint,
  onMobileJump,
}: WorldHUDProps) {
  const { profile } = state;
  const [tasksExpanded, setTasksExpanded] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [touchMode] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  );
  const joyRef = useRef<HTMLDivElement | null>(null);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        document.activeElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (e.code === 'KeyH') {
        setDockCollapsed((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isTe = profile.language === 'te';
  const activeDistrict: CareerId =
    currentZone === 'plaza'
      ? profile.targetCareer === 'unsure'
        ? 'software'
        : profile.targetCareer
      : currentZone;

  const roomTasks = getRoomTasksForCareer(activeDistrict, state);
  const roomTasksDoneCount = roomTasks.filter((t) => t.done).length;
  const roomColleagues = getColleaguesForCareer(activeDistrict);
  const roomGuide = Object.values(AVATARS).find((a) => a.districtId === activeDistrict) ?? null;

  const handleJoyPointer = (e: React.PointerEvent) => {
    const el = joyRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * clamped;
    const ky = Math.sin(angle) * clamped;
    setJoyKnob({ x: kx, y: ky });
    onMobileMove(kx / maxR, ky / maxR);
  };

  const resetJoy = () => {
    setJoyKnob({ x: 0, y: 0 });
    onMobileMove(0, 0);
  };

  const handleRoomTaskClick = (taskId: string) => {
    soundEngine.playClick();
    if (taskId === 'talk_mentor') onTalkDistrictMentor(activeDistrict);
    else if (taskId === 'sit_desk') onSitAtRoomDesk(activeDistrict);
    else if (taskId === 'hands_on') onOpenRoomTask(activeDistrict);
    else if (taskId === 'shift') onStartShift(activeDistrict);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-4">
      {/* Top Row: Minimal Title Badge + Collapsible Room Story Missions Chip */}
      <div className="flex items-start justify-between gap-3">
        <header className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-4 rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-2 shadow-lg">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              {isTe ? DISTRICTS[activeDistrict].nameTe : DISTRICTS[activeDistrict].shortName}
            </span>
            <span className="hidden md:inline text-xs font-semibold text-slate-500 whitespace-nowrap truncate">
              · {DISTRICTS[activeDistrict].companyName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onToggleLanguage(profile.language === 'en' ? 'te' : 'en');
              }}
              className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
            >
              {profile.language === 'en' ? 'EN / తెలుగు' : 'తెలుగు / EN'}
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-[#0D9488]" />}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onChangeDreamCareer();
              }}
              className="px-2.5 py-1.5 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-xs font-bold text-[#0D9488] flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{isTe ? 'కెరీర్ మార్చు' : 'Change Career'}</span>
            </button>
          </div>
        </header>

        {/* Right Side: Compact Collapsible Room Story Missions */}
        <div className="pointer-events-auto flex flex-col items-end gap-2 shrink-0">
          <div className="rounded-2xl border border-slate-200/90 bg-white/95 shadow-lg overflow-hidden max-w-xs">
            <button
              type="button"
              onClick={() => setTasksExpanded((v) => !v)}
              className="px-3.5 py-2 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#0D9488]">
                  {isTe ? 'రూమ్ మిషన్లు' : 'Room Missions'}
                </span>
                <span className="text-xs font-bold text-slate-800 tabular-nums">
                  {roomTasksDoneCount}/4
                </span>
              </div>
              {tasksExpanded ? (
                <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </button>

            {tasksExpanded && (
              <div className="w-64 sm:w-72 p-2 space-y-1.5 border-t border-slate-200">
                {roomTasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => handleRoomTaskClick(task.id)}
                    className={`w-full rounded-xl border px-2.5 py-2 text-left flex items-start gap-2 transition-colors cursor-pointer ${
                      task.done
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-slate-50/80 hover:border-[#0D9488] hover:bg-white text-slate-800'
                    }`}
                  >
                    {task.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div className={`text-xs font-bold leading-snug ${task.done ? 'line-through opacity-75' : ''}`}>
                        {isTe ? task.titleTe : task.titleEn}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {isTe ? task.hintTe : task.hintEn}
                      </div>
                    </div>
                  </button>
                ))}

                {/* Quick-Speak with Guide & Room Colleagues */}
                <div className="pt-1.5 mt-1 border-t border-slate-200">
                  <div className="text-[10px] font-bold text-slate-500 px-1 mb-1">
                    {isTe ? 'గదిలోని వారితో నేరుగా మాట్లాడండి' : 'Talk Directly With'}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {roomGuide && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onTalkDistrictMentor(activeDistrict);
                        }}
                        className="px-2 py-1 rounded-lg border border-teal-300 bg-teal-50 hover:bg-teal-100 text-[11px] font-bold text-teal-800 cursor-pointer"
                      >
                        {roomGuide.name} ({isTe ? 'గైడ్' : 'Guide'})
                      </button>
                    )}
                    {roomColleagues.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onTalkColleague(col.id);
                        }}
                        className="px-2 py-1 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 text-[11px] font-bold text-sky-800 cursor-pointer"
                      >
                        {col.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom: Proximity Prompt + Collapsible Single-Room Game Control Dock */}
      <div className="flex flex-col items-center gap-2">
        {proximity && (
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-teal-300 bg-white/95 px-4 py-2 shadow-xl">
            <div className="text-left">
              <p className="text-xs font-bold text-slate-900">
                {proximity.type === 'avatar'
                  ? `[E] ${isTe ? 'ముఖాముఖి మాట్లాడండి:' : 'Talk Face-to-Face:'} ${proximity.label}`
                  : `[F] ${isTe ? (telemetry.seated ? 'లేచి నిలబడండి' : 'డెస్క్ దగ్గర కూర్చోండి') : proximity.label}`}
              </p>
              {proximity.sublabel && <p className="text-[11px] text-slate-500">{proximity.sublabel}</p>}
            </div>

            <button
              type="button"
              onClick={() => {
                if (proximity.type === 'avatar') onInteract();
                else onSitToggle();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#0D9488] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            >
              {proximity.type === 'avatar'
                ? isTe
                  ? 'మాట్లాడు'
                  : 'Talk'
                : telemetry.seated
                ? isTe
                  ? 'నిలబడు'
                  : 'Stand'
                : isTe
                ? 'కూర్చో'
                : 'Sit'}
            </button>

            {telemetry.seated && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onOpenRoomTask(activeDistrict);
                }}
                className="px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold whitespace-nowrap cursor-pointer"
              >
                {isTe ? 'డెస్క్ టాస్క్ చేయి' : 'Play Desk Task'}
              </button>
            )}
          </div>
        )}

        {touchMode && !dockCollapsed && (
          <div className="w-full flex items-end justify-between px-2 pb-1">
            <div
              ref={joyRef}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                handleJoyPointer(e);
              }}
              onPointerMove={(e) => {
                if (e.buttons > 0) handleJoyPointer(e);
              }}
              onPointerUp={resetJoy}
              onPointerCancel={resetJoy}
              className="pointer-events-auto relative w-24 h-24 rounded-full border border-slate-300 bg-white/90 touch-none shadow-md"
            >
              <div
                className="absolute left-1/2 top-1/2 w-9 h-9 -ml-4.5 -mt-4.5 rounded-full bg-[#0D9488] border-2 border-white shadow-sm"
                style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }}
              />
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onPointerDown={() => onMobileSprint(true)}
                onPointerUp={() => onMobileSprint(false)}
                onPointerLeave={() => onMobileSprint(false)}
                className="h-11 px-3 rounded-xl border border-slate-200 bg-white/95 text-xs font-bold text-slate-800 shadow-sm"
              >
                {isTe ? 'పరుగు' : 'Sprint'}
              </button>
              <button
                type="button"
                onClick={onMobileJump}
                className="h-11 px-3 rounded-xl border border-slate-200 bg-white/95 text-xs font-bold text-slate-800 shadow-sm"
              >
                {isTe ? 'దూకు' : 'Jump'}
              </button>
              <button
                type="button"
                onClick={onInteract}
                className="h-11 px-4 rounded-xl bg-[#0D9488] text-white text-xs font-bold shadow-sm"
              >
                {isTe ? 'మాట్లాడు' : 'Talk'}
              </button>
            </div>
          </div>
        )}

        {/* Collapsible Zen / Controls Toggle */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setDockCollapsed((v) => !v);
          }}
          className="pointer-events-auto px-3 py-1 rounded-lg border border-slate-200 bg-white/95 hover:bg-white text-[11px] font-semibold text-slate-600 shadow-sm flex items-center gap-1 cursor-pointer whitespace-nowrap"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              {isTe ? 'కంట్రోల్స్ చూపు (H)' : 'Show Controls (H)'}
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              {isTe ? 'దాచు (H)' : 'Hide Controls (H)'}
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-xl max-w-[96vw]">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onTalkDistrictMentor(activeDistrict);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-teal-50 border border-teal-300 hover:bg-teal-100 text-xs font-bold text-teal-900 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0D9488]" />
              {isTe ? 'గైడ్‌తో మాట్లాడు' : 'Talk with Guide'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenRoomTask(activeDistrict);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#0284C7] hover:opacity-95 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shadow-xs cursor-pointer"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              {isTe ? 'రూమ్ మిషన్ ఆడు' : 'Play Room Mission'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onStartShift(activeDistrict);
              }}
              className="px-3.5 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-amber-600" />
              {isTe ? '60s గేమ్ ఆడు' : 'Play 60s Game'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenLiveVoice(activeDistrict);
              }}
              className="px-3 py-1.5 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5" />
              {isTe ? 'లైవ్ వాయిస్' : 'Live Voice'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenSurvivalReport();
              }}
              className="px-3 py-1.5 rounded-xl border border-violet-300 bg-violet-50 hover:bg-violet-100 text-violet-900 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
              {isTe ? 'సర్వైవల్ చెక్' : 'Survival Check'}
            </button>

            <span className="hidden xl:inline text-[11px] font-medium text-slate-500 pl-1 whitespace-nowrap">
              {isTe ? 'గదిలోని వారిపై క్లిక్ చేయండి · WASD నడువు' : 'Click any character or desk · WASD Move'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
