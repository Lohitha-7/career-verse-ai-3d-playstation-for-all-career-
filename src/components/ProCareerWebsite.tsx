import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  FileText,
  Film,
  Flame,
  Gamepad2,
  Globe2,
  GraduationCap,
  LogIn,
  LogOut,
  Play,
  Plus,
  Radio,
  Search,
  SlidersHorizontal,
  Theater,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { DISTRICTS } from '../data/careerKnowledge';
import { CAREER_MANUALS } from '../data/careerManuals';
import { CAREER_DIORAMA_META, CAREER_MANUALS_TE } from '../data/careerManualsTe';
import type { CloudCareerNote } from '../firebase/firebaseClient';
import type { CareerId, LanguageMode, SavedCareerVerseState } from '../types/career';
import LiveVoiceStudio from './LiveVoiceStudio';
import VideoVisionStudio from './VideoVisionStudio';

interface ProCareerWebsiteProps {
  state: SavedCareerVerseState;
  user: User | null;
  authBusy: boolean;
  authError: string | null;
  cloudNotes: CloudCareerNote[];
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  onSignInGoogle: () => void;
  onSignOutGoogle: () => void;
  onSaveCareerNote: (careerId: CareerId, title: string, body: string) => Promise<void>;
  onDeleteCareerNote: (noteId: string) => Promise<void>;
  onToggleLanguage: (lang: LanguageMode) => void;
  onEnter3DWorld: (careerId?: CareerId | 'plaza') => void;
  onOpenOnboarding: () => void;
  onOpenScene: (careerId: CareerId) => void;
  onOpenWebsite: (careerId: CareerId) => void;
  onStartShift: (careerId: CareerId) => void;
  onOpenRoundtable: () => void;
  onOpenReport: () => void;
}

type WebsitePage = 'explore' | 'detail' | 'studios';
type DetailSection = 'overview' | 'schedule' | 'roadmap' | 'salary' | 'notes';

export default function ProCareerWebsite({
  state,
  user,
  authBusy,
  authError,
  cloudNotes,
  syncStatus,
  onSignInGoogle,
  onSignOutGoogle,
  onSaveCareerNote,
  onDeleteCareerNote,
  onToggleLanguage,
  onEnter3DWorld,
  onOpenOnboarding,
  onOpenScene,
  onOpenWebsite,
  onStartShift,
  onOpenRoundtable,
  onOpenReport,
}: ProCareerWebsiteProps) {
  const isTe = state.profile.language === 'te';
  const defaultCareer: CareerId =
    state.profile.targetCareer !== 'unsure' ? state.profile.targetCareer : 'software';

  const [activePage, setActivePage] = useState<WebsitePage>('explore');
  const [selectedCareer, setSelectedCareer] = useState<CareerId>(defaultCareer);
  const [detailTab, setDetailTab] = useState<DetailSection>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStudioTab, setActiveStudioTab] = useState<'voice' | 'video'>('voice');
  const [roadmapStage, setRoadmapStage] = useState<'school' | 'college' | 'switcher'>(
    state.profile.stage
  );
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedCareer]);

  const manual = CAREER_MANUALS[selectedCareer];
  const manualTe = CAREER_MANUALS_TE[selectedCareer];
  const diorama = CAREER_DIORAMA_META[selectedCareer];
  const district = DISTRICTS[selectedCareer];
  const shiftResult = state.shiftResults[selectedCareer];
  const reflection = state.reflections[selectedCareer];

  const careerList = (Object.keys(DISTRICTS) as CareerId[]).filter((id) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    const d = DISTRICTS[id];
    const m = CAREER_MANUALS[id];
    const dm = CAREER_DIORAMA_META[id];
    return (
      d.shortName.toLowerCase().includes(q) ||
      d.nameEn.toLowerCase().includes(q) ||
      d.nameTe.toLowerCase().includes(q) ||
      d.companyName.toLowerCase().includes(q) ||
      dm.pitEn.toLowerCase().includes(q) ||
      m.coreTools.some((t) => t.toLowerCase().includes(q))
    );
  });

  const filteredNotes = cloudNotes.filter((n) => n.careerId === selectedCareer);

  const openCareerDetail = (id: CareerId, initialTab: DetailSection = 'overview') => {
    soundEngine.playClick();
    setSelectedCareer(id);
    setDetailTab(initialTab);
    setActivePage('detail');
  };

  const handleNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteBody.trim()) return;
    setSavingNote(true);
    setNoteError(null);
    try {
      await onSaveCareerNote(selectedCareer, noteTitle, noteBody);
      setNoteTitle('');
      setNoteBody('');
    } catch (err) {
      setNoteError(err instanceof Error ? err.message : 'Failed to save note.');
    } finally {
      setSavingNote(false);
    }
  };

  const activeTools = isTe ? manualTe.coreToolsTe : manual.coreTools;
  const activeSchedule = isTe ? manualTe.dayScheduleTe : manual.daySchedule;
  const activeRoadmap = isTe ? manualTe.roadmapsTe[roadmapStage] : manual.roadmaps[roadmapStage];
  const activeThrives = isTe ? manualTe.thrivesIfTe : manual.thrivesIf;
  const activeBurnout = isTe ? manualTe.burnoutRisksTe : manual.burnoutRisks;
  const activeProgression = isTe ? manualTe.progressionTe : manual.progression;
  const activeQuestions = isTe ? manualTe.realityQuestionsTe : manual.realityQuestions;

  return (
    <div className="min-h-screen w-full bg-[#060B19] text-slate-100">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060B19]/95">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setActivePage('explore');
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            FutureMe
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActivePage('explore');
              }}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'explore' ? 'text-[#00F5D4] font-semibold' : 'hover:text-white'
              }`}
            >
              {isTe ? 'అన్ని 10 కెరీర్లు' : 'All 10 Careers'}
            </button>

            <button
              type="button"
              onClick={() => openCareerDetail(selectedCareer)}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'detail' ? 'text-[#00F5D4] font-semibold' : 'hover:text-white'
              }`}
            >
              {isTe ? 'కెరీర్ పూర్తి వివరాలు' : 'Career Details'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setActivePage('studios');
              }}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'studios' ? 'text-[#00F5D4] font-semibold' : 'hover:text-white'
              }`}
            >
              {isTe ? 'వాయిస్ & వీడియో' : 'Voice & Video'}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenReport();
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isTe ? 'రియాలిటీ రిపోర్ట్' : 'Reality Report'}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              soundEngine.playSuccess();
              soundEngine.startAmbient();
              onEnter3DWorld(activePage === 'detail' ? selectedCareer : state.profile.targetCareer === 'unsure' ? 'plaza' : state.profile.targetCareer);
            }}
            className="px-4 py-2 rounded-lg bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            {isTe ? '3D ప్రపంచంలోకి వెళ్ళు' : 'Play 3D World'}
          </button>
        </div>
      </header>

      {authError && (
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-4">
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
            {authError}
          </div>
        </div>
      )}

      <main className="max-w-[1240px] mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-10">
        {/* Quiet Workspace Bar (Breadcrumb + Language + Profile + Cloud Sync) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-400">
            <span className="font-semibold text-slate-200">
              {activePage === 'explore'
                ? isTe
                  ? 'FutureMe · 10 కెరీర్ల డైరెక్టరీ'
                  : 'FutureMe · Career Directory'
                : activePage === 'detail'
                ? isTe
                  ? `కెరీర్ వివరాలు · ${district.nameTe}`
                  : `Career Guide · ${district.shortName}`
                : isTe
                ? 'లైవ్ వాయిస్ & వీడియో స్టూడియో'
                : 'Live Voice & Video Studio'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {user
                ? syncStatus === 'syncing'
                  ? isTe
                    ? 'క్లౌడ్ సేవ్ అవుతోంది...'
                    : 'Saving to Cloud...'
                  : isTe
                  ? 'క్లౌడ్ సేవ్ సిద్ధం'
                  : 'Cloud Sync On'
                : isTe
                ? 'లోకల్ సేవ్ మోడ్'
                : 'Saved Locally'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mobile quick page switcher */}
            <div className="flex md:hidden items-center gap-1 p-0.5 rounded-lg border border-slate-800 bg-slate-900">
              <button
                type="button"
                onClick={() => setActivePage('explore')}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  activePage === 'explore' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400'
                }`}
              >
                {isTe ? '10 కెరీర్లు' : 'Careers'}
              </button>
              <button
                type="button"
                onClick={() => setActivePage('detail')}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  activePage === 'detail' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400'
                }`}
              >
                {isTe ? 'వివరాలు' : 'Details'}
              </button>
              <button
                type="button"
                onClick={() => setActivePage('studios')}
                className={`px-2 py-1 rounded text-[11px] font-semibold ${
                  activePage === 'studios' ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400'
                }`}
              >
                {isTe ? 'స్టూడియో' : 'Studio'}
              </button>
            </div>

            <div className="flex items-center p-0.5 rounded-lg border border-slate-800 bg-slate-900">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onToggleLanguage('en');
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  !isTe ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onToggleLanguage('te');
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                  isTe ? 'bg-slate-800 text-[#00F5D4]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                తెలుగు
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenOnboarding();
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-400" />
              {isTe ? 'అవతార్ & లక్ష్యం' : 'Avatar & Goal'}
            </button>

            {user ? (
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignOutGoogle}
                className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5 text-[#00F5D4]" />
                <span className="max-w-[110px] truncate">{user.displayName || user.email || 'Account'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignInGoogle}
                className="px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-100 flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5 text-[#00F5D4]" />
                {isTe ? 'Google సైన్ ఇన్' : 'Sign In'}
              </button>
            )}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* PAGE 1: CLEAN OVERVIEW & SEPARATE 10-CAREER DIRECTORY                 */}
        {/* ===================================================================== */}
        {activePage === 'explore' && (
          <div className="space-y-14">
            {/* Hero Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-1">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#00F5D4]">
                    {isTe
                      ? 'FutureMe · స్పష్టమైన కెరీర్ గైడ్ & 3D డయోరామా'
                      : 'FutureMe · Clear Career Reality Guides & 3D Dioramas'}
                  </p>

                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-50 leading-[1.12] [text-wrap:balance]">
                    {isTe
                      ? 'ప్రతి కెరీర్‌ను వేర్వేరుగా, పూర్తి వివరాలతో స్పష్టంగా తెలుసుకోండి.'
                      : 'Explore Each Career Separately, Clearly, and in 3D.'}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    {isTe
                      ? 'గందరగోళం లేకుండా కింద ఉన్న ఏదైనా ఒక కెరీర్‌ను ఎంచుకుని దాని పూర్తి షెడ్యూల్, జీతం, బర్న్‌అవుట్, టూల్స్ & 3D గదిని విడివిడిగా చూడండి.'
                      : 'Pick any career below to open its dedicated detail page—hour-by-hour routine, tools, roadmap, salary ladder, burnout triggers, and 3D workplace room.'}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openCareerDetail(selectedCareer)}
                      className="px-5 py-3 rounded-xl bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-sm font-bold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      {isTe
                        ? `${district.nameTe} పూర్తి వివరాలు చూడండి`
                        : `Read ${district.shortName} Full Details`}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSuccess();
                        onEnter3DWorld(selectedCareer);
                      }}
                      className="px-5 py-3 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-100 text-sm font-semibold flex items-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Gamepad2 className="w-4 h-4 text-[#00F5D4]" />
                      {isTe ? '3D గదిలోకి వెళ్ళు' : 'Enter 3D Diorama'}
                    </button>
                  </div>
                </div>

                {/* Clean 4-Metric Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-800/80">
                  <div>
                    <span className="block text-xs text-slate-400">{isTe ? 'చూసిన గదులు' : 'Rooms Visited'}</span>
                    <span className="font-mono text-xl font-bold text-slate-50">
                      {state.exploredZones.length}/10
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">{isTe ? 'పూర్తయిన షిఫ్టులు' : 'Shifts Tested'}</span>
                    <span className="font-mono text-xl font-bold text-[#00F5D4]">
                      {Object.keys(state.shiftResults).length}/10
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">{isTe ? 'లైవ్ సీన్లు' : 'Live Scenes'}</span>
                    <span className="font-mono text-xl font-bold text-amber-300">
                      {isTe ? '10 రంగాలు' : '10 Worlds'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">{isTe ? 'సేవ్ చేసిన నోట్స్' : 'Saved Notes'}</span>
                    <span className="font-mono text-xl font-bold text-sky-300">{cloudNotes.length}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative rounded-2xl border border-slate-800 bg-[#0A1123] overflow-hidden min-h-[340px]">
                <img
                  src="/assets/aistudio/image_de3ec071.png"
                  alt="FutureMe isometric 3D career diorama workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover min-h-[340px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060B19] via-[#060B19]/35 to-transparent flex flex-col justify-end p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#00F5D4]">
                        {isTe ? 'ప్రస్తుత లక్ష్యం' : 'Focused Career'}
                      </p>
                      <p className="text-sm font-bold text-slate-50">
                        {isTe ? district.nameTe : district.shortName} · {isTe ? diorama.pitTe : diorama.pitEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openCareerDetail(selectedCareer)}
                      className="px-4 py-2 rounded-lg bg-slate-950/90 border border-[#00F5D4]/60 hover:bg-[#00F5D4] hover:text-[#060B19] text-[#00F5D4] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isTe ? 'వివరాలు తెరువు →' : 'Open Guide →'}
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Clean Separate 10 Career Cards */}
            <section className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
                    {isTe ? '10 కెరీర్ మార్గాలు — వేర్వేరుగా పూర్తి వివరాలు' : 'All 10 Career Paths'}
                  </h2>
                  <p className="text-sm text-slate-400">
                    {isTe
                      ? 'ఏదైనా ఒక కార్డుపై "పూర్తి వివరాలు" క్లిక్ చేసి ఆ కెరీర్‌ను మాత్రమే స్పష్టంగా చదవండి.'
                      : 'Select any card to open a clean, dedicated page for that career without distractions.'}
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={isTe ? 'కెరీర్ లేదా టూల్ వెతకండి...' : 'Search career or tool...'}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900 pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {careerList.map((id, idx) => {
                  const d = DISTRICTS[id];
                  const m = CAREER_MANUALS[id];
                  const dm = CAREER_DIORAMA_META[id];
                  const shiftDone = state.shiftResults[id];

                  return (
                    <article
                      key={id}
                      className="rounded-2xl border border-slate-800 bg-[#0A1123] hover:border-slate-700 p-6 flex flex-col justify-between gap-5 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                          <span className="font-mono">
                            {String(idx + 1).padStart(2, '0')} · {d.companyName}
                          </span>
                          <span className="font-mono font-semibold" style={{ color: d.color }}>
                            {shiftDone ? `${shiftDone.score}/100` : isTe ? 'సిద్ధం' : 'Ready'}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-slate-50 leading-snug">
                            {isTe ? d.nameTe : d.shortName}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1">
                            {isTe ? dm.pitTe : dm.pitEn}
                          </p>
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                          {isTe ? m.overviewTe : m.overviewEn}
                        </p>

                        {/* Clean Burnout Indicator */}
                        <div className="pt-1 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-400">
                              {isTe ? 'రోజువారీ ఒత్తిడి / బర్న్‌అవుట్' : 'Daily Burnout Risk'}
                            </span>
                            <span className="font-mono font-semibold text-amber-300">
                              {dm.burnoutPct}%
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full"
                              style={{
                                width: `${dm.burnoutPct}%`,
                                backgroundColor: dm.burnoutPct >= 80 ? '#F43F5E' : '#F59E0B',
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 pt-3 border-t border-slate-800/80">
                        <button
                          type="button"
                          onClick={() => openCareerDetail(id)}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-100 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                        >
                          {isTe ? 'పూర్తి వివరాలు' : 'Full Details'}
                          <ArrowRight className="w-3.5 h-3.5 text-[#00F5D4]" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playSuccess();
                            onEnter3DWorld(id);
                          }}
                          className="py-2.5 px-3.5 rounded-xl text-[#060B19] text-xs font-bold cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: dm.deckColor }}
                        >
                          {isTe ? '3D గది' : '3D Room'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Concise 3-Step How It Works Strip */}
            <section className="border-t border-slate-800/80 pt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <Compass className="w-5 h-5 text-[#00F5D4]" />
                <h3 className="text-base font-bold text-slate-100">
                  {isTe ? '1. కెరీర్ వివరాలు విడిగా చదవండి' : '1. Read Dedicated Career Guides'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isTe
                    ? 'ప్రతి కెరీర్‌కు ప్రత్యేక పేజీ ఉంటుంది: గంటవారీ షెడ్యూల్, టూల్స్, రోడ్‌మ్యాప్ మరియు జీతం స్థాయిలు.'
                    : 'Every career opens in its own clean guide with clean tabs for daily schedule, tools, roadmap, and pay.'}
                </p>
              </div>
              <div className="space-y-2">
                <Theater className="w-5 h-5 text-amber-300" />
                <h3 className="text-base font-bold text-slate-100">
                  {isTe ? '2. 3D గది & లైవ్ సీన్లు ఆడండి' : '2. Play 3D Rooms & Live Scenes'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isTe
                    ? '3D డయోరామాలోకి వెళ్ళి WASD తో నడవండి, మెంటర్లతో మాట్లాడండి మరియు 60 సెకన్ల షిఫ్టులు చేయండి.'
                    : 'Walk inside 3D rooms, speak with mentors in Telugu or English, and test 60-second pressure shifts.'}
                </p>
              </div>
              <div className="space-y-2">
                <TrendingUp className="w-5 h-5 text-sky-400" />
                <h3 className="text-base font-bold text-slate-100">
                  {isTe ? '3. మీ రియాలిటీ రిపోర్ట్ పొందండి' : '3. Get Your Reality-Check Verdict'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {isTe
                    ? 'షిఫ్ట్ పనితీరు మరియు మీ ఆసక్తి ఆధారంగా ఏ కెరీర్ మీకు నిజంగా సరిపోతుందో తెలుసుకోండి.'
                    : 'Compare objective performance with your natural enjoyment to see which career truly fits you.'}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================== */}
        {/* PAGE 2: DEDICATED SINGLE-CAREER SEPARATE DETAILING VIEW               */}
        {/* ===================================================================== */}
        {activePage === 'detail' && (
          <div className="space-y-8">
            {/* Top Navigation & Instant Career Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActivePage('explore');
                }}
                className="text-xs font-semibold text-slate-300 hover:text-[#00F5D4] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {isTe ? 'అన్ని 10 కెరీర్లకు తిరిగి వెళ్ళు' : 'Back to All 10 Careers'}
              </button>

              <div className="flex items-center gap-2">
                <label htmlFor="career-detail-select" className="text-xs text-slate-400">
                  {isTe ? 'కెరీర్ మార్చండి:' : 'Switch Career:'}
                </label>
                <select
                  id="career-detail-select"
                  value={selectedCareer}
                  onChange={(e) => {
                    soundEngine.playClick();
                    setSelectedCareer(e.target.value as CareerId);
                  }}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-100 focus:border-[#00F5D4] focus:outline-none"
                >
                  {(Object.keys(DISTRICTS) as CareerId[]).map((id) => (
                    <option key={id} value={id}>
                      {isTe ? DISTRICTS[id].nameTe : DISTRICTS[id].shortName} — {DISTRICTS[id].companyName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clean Career Hero Summary Card (No nested boxes inside!) */}
            <section className="rounded-2xl border border-slate-800 bg-[#0A1123] p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-bold" style={{ color: district.color }}>
                      {district.companyName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{isTe ? diorama.pitTe : diorama.pitEn}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isTe ? manualTe.workEnvironmentTe : manual.workEnvironment}</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-50 leading-tight">
                    {isTe ? manual.headlineTe : manual.headlineEn}
                  </h1>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {isTe ? manual.overviewTe : manual.overviewEn}
                  </p>
                </div>

                {/* Key Numbers */}
                <div className="flex lg:flex-col gap-6 lg:gap-4 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-800 pt-4 lg:pt-0 lg:pl-6">
                  <div>
                    <span className="block text-xs text-slate-400">
                      {isTe ? 'బర్న్‌అవుట్ స్థాయి' : 'Burnout Level'}
                    </span>
                    <span className="font-mono text-2xl font-bold text-amber-300">
                      {diorama.burnoutPct}%
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">
                      {isTe ? 'మీ షిఫ్ట్ స్కోర్' : 'Your Shift Score'}
                    </span>
                    <span className="font-mono text-2xl font-bold" style={{ color: district.color }}>
                      {shiftResult ? `${shiftResult.score}/100` : reflection ? (isTe ? 'రేట్ అయింది' : 'Rated') : '—'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Single Action Bar */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSuccess();
                    onEnter3DWorld(selectedCareer);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00F5D4] hover:bg-[#14FFDF] text-[#060B19] text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  {isTe ? '3D గదిలోకి వెళ్ళు' : 'Enter 3D Room'}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenScene(selectedCareer)}
                  className="px-4 py-2.5 rounded-xl border border-amber-400/40 bg-amber-400/10 hover:bg-amber-400/20 text-amber-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Theater className="w-3.5 h-3.5" />
                  {isTe ? 'లైవ్ సీన్ ఆడు' : 'Play 3-Beat Scene'}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenWebsite(selectedCareer)}
                  className="px-4 py-2.5 rounded-xl border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Globe2 className="w-3.5 h-3.5" />
                  {isTe ? 'ఇంటరాక్టివ్ వర్క్‌బెంచ్' : 'Interactive Workbench'}
                </button>

                <button
                  type="button"
                  onClick={() => onStartShift(selectedCareer)}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 text-[#00F5D4]" />
                  {isTe ? '60s ప్రెజర్ షిఫ్ట్' : '60s Pressure Shift'}
                </button>
              </div>
            </section>

            {/* 5 Separate Detail Tabs — One Focused Topic at a Time */}
            <div className="flex items-center gap-1.5 overflow-x-auto custom-scroll pb-1 border-b border-slate-800">
              {(
                [
                  { id: 'overview', icon: BookOpen, en: '1. Reality & Fit', te: '1. వాస్తవం & సరిపోతుందా' },
                  { id: 'schedule', icon: CalendarClock, en: '2. Daily Schedule', te: '2. రోజువారీ షెడ్యూల్' },
                  { id: 'roadmap', icon: GraduationCap, en: '3. Tools & Roadmap', te: '3. టూల్స్ & రోడ్‌మ్యాప్' },
                  { id: 'salary', icon: TrendingUp, en: '4. Salary & Ladder', te: '4. జీతాలు & ఎదుగుదల' },
                  { id: 'notes', icon: FileText, en: '5. My Notes', te: '5. నా నోట్స్' },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = detailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setDetailTab(tab.id);
                    }}
                    className={`px-4 py-2.5 rounded-t-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                      active
                        ? 'border-[#00F5D4] bg-[#0A1123] text-[#00F5D4]'
                        : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {isTe ? tab.te : tab.en}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Overview, Pros vs Burnout, Self-Test Questions */}
            {detailTab === 'overview' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-emerald-500/25 bg-[#0A1123] p-6 space-y-4">
                    <h2 className="text-base font-bold text-emerald-300 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      {isTe ? 'మీరు ఎప్పుడు ఇక్కడ రాణిస్తారు?' : 'You Will Thrive Here If'}
                    </h2>
                    <ul className="space-y-3 text-sm text-slate-200 list-disc pl-5 leading-relaxed">
                      {activeThrives.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-amber-500/25 bg-[#0A1123] p-6 space-y-4">
                    <h2 className="text-base font-bold text-amber-300 flex items-center gap-2">
                      <Flame className="w-4 h-4" />
                      {isTe
                        ? `దాగి ఉన్న ఒత్తిడి & బర్న్‌అవుట్ కారణాలు (${diorama.burnoutPct}%)`
                        : `Hidden Realities & Burnout Triggers (${diorama.burnoutPct}%)`}
                    </h2>
                    <ul className="space-y-3 text-sm text-slate-200 list-disc pl-5 leading-relaxed">
                      {activeBurnout.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#0A1123] p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-100">
                    {isTe ? 'మిమ్మల్ని మీరు అడుక్కోవాల్సిన ముఖ్య ప్రశ్నలు' : 'Honest Self-Test Questions Before Choosing This Path'}
                  </h2>
                  <ul className="space-y-3 text-sm text-slate-300 list-decimal pl-5 leading-relaxed">
                    {activeQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Dedicated Hour-by-Hour Schedule */}
            {detailTab === 'schedule' && (
              <div className="rounded-2xl border border-slate-800 bg-[#0A1123] overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-800">
                  <h2 className="text-base font-bold text-slate-100">
                    {isTe
                      ? `${district.nameTe} — ఒక సాధారణ రోజు గంటవారీ పని విధానం`
                      : `${district.shortName} — Hour-by-Hour Workday Reality`}
                  </h2>
                </div>
                <div className="divide-y divide-slate-800">
                  {activeSchedule.map((slot) => (
                    <div
                      key={slot.time}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                    >
                      <span className="font-mono text-sm font-bold text-[#00F5D4] w-28 shrink-0">
                        {slot.time}
                      </span>
                      <div className="space-y-1">
                        <p className="text-sm sm:text-base font-semibold text-slate-50">{slot.activity}</p>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{slot.realityNote}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Core Tools & Stage-by-Stage Roadmap */}
            {detailTab === 'roadmap' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0A1123] p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-100">
                    {isTe ? 'ప్రతిరోజూ వాడే ప్రధాన టూల్స్ & ప్రమాణాలు' : 'Core Daily Tools & Standards'}
                  </h2>
                  <ul className="space-y-3">
                    {activeTools.map((tool) => (
                      <li key={tool} className="text-sm text-slate-200 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#00F5D4] shrink-0 mt-0.5" />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0A1123] p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-base font-bold text-slate-100">
                      {isTe ? 'దశలవారీ ప్రవేశ రోడ్‌మ్యాప్' : 'Step-by-Step Entry Roadmap'}
                    </h2>

                    <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
                      {(['school', 'college', 'switcher'] as const).map((stg) => (
                        <button
                          key={stg}
                          type="button"
                          onClick={() => setRoadmapStage(stg)}
                          className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap ${
                            roadmapStage === stg
                              ? 'bg-slate-800 text-[#00F5D4]'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {stg === 'school'
                            ? isTe
                              ? 'స్కూల్'
                              : 'School'
                            : stg === 'college'
                            ? isTe
                              ? 'కాలేజీ'
                              : 'College'
                            : isTe
                            ? 'కెరీర్ మార్పు'
                            : 'Switcher'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <ol className="space-y-3.5 list-decimal pl-5 text-sm text-slate-200 leading-relaxed">
                    {activeRoadmap.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {/* Tab 4: Clean Tabular Compensation & Growth Table */}
            {detailTab === 'salary' && (
              <div className="rounded-2xl border border-slate-800 bg-[#0A1123] overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-800">
                  <h2 className="text-base font-bold text-slate-100">
                    {isTe
                      ? `${district.nameTe} — కెరీర్ ఎదుగుదల & జీతభత్యాలు`
                      : `${district.shortName} — Progression Ladder & Compensation`}
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-800 text-xs text-slate-400">
                      <tr>
                        <th className="py-3.5 px-6 font-semibold">{isTe ? 'స్థాయి' : 'Level'}</th>
                        <th className="py-3.5 px-6 font-semibold">{isTe ? 'అనుభవం' : 'Experience'}</th>
                        <th className="py-3.5 px-6 font-semibold">
                          {isTe ? 'జీతం శ్రేణి (IN · US)' : 'Typical Pay Band (IN · US)'}
                        </th>
                        <th className="py-3.5 px-6 font-semibold">{isTe ? 'ప్రధాన బాధ్యత' : 'Core Responsibility'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 text-slate-200">
                      {activeProgression.map((row) => (
                        <tr key={row.level}>
                          <td className="py-4 px-6 font-bold text-slate-50">{row.level}</td>
                          <td className="py-4 px-6 font-mono text-xs text-slate-300">{row.years}</td>
                          <td className="py-4 px-6 font-mono text-xs font-bold text-[#00F5D4]">{row.band}</td>
                          <td className="py-4 px-6 text-xs sm:text-sm text-slate-300">{row.focus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Tab 5: Personal Notes for This Career */}
            {detailTab === 'notes' && (
              <div className="rounded-2xl border border-slate-800 bg-[#0A1123] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-100">
                    {isTe ? `${district.nameTe} పై మీ వ్యక్తిగత నోట్స్` : `Your Personal Notes for ${district.shortName}`}
                  </h2>
                  <span className="text-xs text-slate-400">
                    {user
                      ? isTe
                        ? 'Google ఖాతాలో సురక్షితంగా సేవ్ అవుతాయి'
                        : 'Synced to your Google account'
                      : isTe
                      ? 'అన్ని డివైజ్‌లలో సేవ్ కోసం Google సైన్ ఇన్ చేయండి'
                      : 'Sign in with Google to sync across devices'}
                  </span>
                </div>

                {!user && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
                    <p className="text-xs sm:text-sm text-slate-300">
                      {isTe
                        ? 'ఈ కెరీర్ గురించి మీ అభిప్రాయాలు, లాభనష్టాలు మరియు ప్రశ్నలను క్లౌడ్‌లో సేవ్ చేసుకోండి.'
                        : 'Sign in with Google to sync your career notes across all your devices.'}
                    </p>
                    <button
                      type="button"
                      onClick={onSignInGoogle}
                      className="px-4 py-2 rounded-lg bg-[#00F5D4] text-[#060B19] text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      {isTe ? 'Google తో సైన్ ఇన్' : 'Sign In with Google'}
                    </button>
                  </div>
                )}

                <form onSubmit={handleNoteSubmit} className="space-y-3">
                  <input
                    type="text"
                    value={noteTitle}
                    maxLength={120}
                    onChange={(e) => setNoteTitle(e.target.value)}
                    placeholder={isTe ? `${district.nameTe} నోట్ శీర్షిక...` : `Note title for ${district.shortName}...`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={noteBody}
                    maxLength={2000}
                    onChange={(e) => setNoteBody(e.target.value)}
                    placeholder={
                      isTe
                        ? 'ఈ కెరీర్ గురించి మీకు ఏమి నచ్చింది లేదా కష్టంగా అనిపించింది?'
                        : 'What excited or worried you after exploring this role?'
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:border-[#00F5D4] focus:outline-none"
                  />
                  {noteError && <p className="text-xs text-rose-300">{noteError}</p>}
                  <button
                    type="submit"
                    disabled={savingNote || !noteTitle.trim() || !noteBody.trim()}
                    className="px-4 py-2 rounded-lg bg-[#00F5D4] disabled:opacity-50 text-[#060B19] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {savingNote
                      ? isTe
                        ? 'సేవ్ అవుతోంది...'
                        : 'Saving...'
                      : isTe
                      ? 'నోట్ సేవ్ చేయి'
                      : 'Save Note'}
                  </button>
                </form>

                {filteredNotes.length > 0 && (
                  <div className="divide-y divide-slate-800 border-t border-slate-800 pt-2">
                    {filteredNotes.map((n) => (
                      <div key={n.id} className="py-4 flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-slate-100">{n.title}</p>
                          <p className="text-xs sm:text-sm text-slate-300 whitespace-pre-wrap">{n.body}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onDeleteCareerNote(n.id)}
                          aria-label="Delete note"
                          className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-rose-400 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ===================================================================== */}
        {/* PAGE 3: DEDICATED VOICE & VIDEO STUDIO                                */}
        {/* ===================================================================== */}
        {activePage === 'studios' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
                  {isTe ? 'లైవ్ వాయిస్ మెంటర్ & ఫోటో-టు-వీడియో స్టూడియో' : 'Live Voice Mentor & Career Video Studio'}
                </h1>
                <p className="text-sm text-slate-400">
                  {isTe
                    ? 'తెలుగు లేదా ఇంగ్లీష్‌లో మెంటర్‌తో నేరుగా మాట్లాడండి లేదా మీ ఫోటోను వీడియోగా మార్చండి.'
                    : 'Speak live in Telugu or English with a mentor, or animate a career portrait into video.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setActiveStudioTab('voice')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      activeStudioTab === 'voice'
                        ? 'bg-slate-800 text-[#00F5D4]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Radio className="w-3.5 h-3.5" />
                    {isTe ? 'లైవ్ వాయిస్ చర్చ' : 'Live Voice'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStudioTab('video')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      activeStudioTab === 'video'
                        ? 'bg-slate-800 text-[#F59E0B]'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5" />
                    {isTe ? 'ఫోటో నుండి వీడియో' : 'Photo to Video'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onOpenRoundtable}
                  className="px-3.5 py-2 rounded-xl border border-violet-500/40 bg-violet-500/10 hover:bg-violet-500/20 text-violet-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Users className="w-3.5 h-3.5" />
                  {isTe ? '2-అవతార్ల చర్చ' : '2-Mentor Roundtable'}
                </button>
              </div>
            </div>

            {activeStudioTab === 'voice' ? (
              <LiveVoiceStudio
                initialCareer={selectedCareer}
                language={state.profile.language}
                onLanguageChange={onToggleLanguage}
              />
            ) : (
              <VideoVisionStudio
                initialCareer={selectedCareer}
                language={state.profile.language}
              />
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 mt-12">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            FutureMe · {isTe ? '10 కెరీర్లు · పూర్తి వివరాలు · 3D డయోరామా' : '10 Careers · Separate Guides · 3D Diorama'}
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActivePage('explore')}
              className="hover:text-slate-200 cursor-pointer"
            >
              {isTe ? 'అన్ని కెరీర్లు' : 'All Careers'}
            </button>
            <button
              type="button"
              onClick={() => onEnter3DWorld(selectedCareer)}
              className="hover:text-slate-200 cursor-pointer"
            >
              {isTe ? '3D ప్రపంచం' : '3D World'}
            </button>
            <button type="button" onClick={onOpenReport} className="hover:text-slate-200 cursor-pointer">
              {isTe ? 'రియాలిటీ రిపోర్ట్' : 'Reality Report'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
