import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { X } from 'lucide-react';
import { soundEngine } from './audio/soundEngine';
import CareerSceneModal from './components/CareerSceneModal';
import CareerWebsiteModal from './components/CareerWebsiteModal';
import DialogueHUD from './components/DialogueHUD';
import LiveVoiceStudio from './components/LiveVoiceStudio';
import MagicalEntranceLoader from './components/MagicalEntranceLoader';
import OnboardingModal from './components/OnboardingModal';
import PostShiftReflectionModal from './components/PostShiftReflectionModal';
import ProCareerWebsite from './components/ProCareerWebsite';
import RealityCheckReportModal from './components/RealityCheckReportModal';
import RoomTaskModal from './components/RoomTaskModal';
import RoundtableModal from './components/RoundtableModal';
import VirtualShiftModal from './components/VirtualShiftModal';
import WorldHUD from './components/WorldHUD';
import { AVATARS, DISTRICTS } from './data/careerKnowledge';
import {
  deleteCareerNoteFromFirestore,
  observeAuth,
  saveCareerNoteToFirestore,
  saveWorkspaceToFirestore,
  signInWithGoogle,
  signOutFromGoogle,
  subscribeCareerNotes,
  subscribeWorkspace,
  type CloudCareerNote,
} from './firebase/firebaseClient';
import WorldCanvas, { type WorldControllerHandle } from './three/WorldCanvas';
import type {
  AvatarId,
  CareerId,
  FacialExpression,
  LanguageMode,
  ProximityPrompt,
  ReflectionRating,
  SavedCareerVerseState,
  ShiftResult,
  UserProfile,
} from './types/career';

const STORAGE_KEY = 'careerverse_3d_state_v2';
const LOCAL_NOTES_KEY = 'careerverse_local_notes_v1';

const DEFAULT_STATE: SavedCareerVerseState = {
  profile: {
    name: '',
    stage: 'college',
    targetCareer: 'software',
    gender: 'male',
    jacketColor: '#0F3B4C',
    visorColor: '#00F5D4',
    language: 'en',
    onboarded: false,
  },
  exploredZones: [],
  talkedAvatars: [],
  shiftResults: {},
  reflections: {},
  roomTasksDone: {},
  dsProgress: {
    cleanedNulls: false,
    cleanedOutliers: false,
    queriesRun: [],
    pinnedInsights: [],
    excludedLeakage: true,
    modelTrained: false,
    modelAccuracy: 0,
    modelRecall: 0,
    recommendationSubmitted: false,
  },
};

function loadInitialState(): SavedCareerVerseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SavedCareerVerseState>;
    const mergedProfile = { ...DEFAULT_STATE.profile, ...(parsed.profile ?? {}) };
    if (mergedProfile.targetCareer === 'unsure' || !DISTRICTS[mergedProfile.targetCareer]) {
      mergedProfile.targetCareer = 'software';
    }
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: mergedProfile,
      roomTasksDone: parsed.roomTasksDone ?? {},
      dsProgress: { ...DEFAULT_STATE.dsProgress, ...(parsed.dsProgress ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function loadLocalNotes(): CloudCareerNote[] {
  try {
    const raw = localStorage.getItem(LOCAL_NOTES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [state, setState] = useState<SavedCareerVerseState>(loadInitialState);
  const [appView, setAppView] = useState<'website' | 'world'>('world');
  const [currentZone, setCurrentZone] = useState<CareerId | 'plaza'>(() =>
    state.profile.targetCareer !== 'unsure' ? state.profile.targetCareer : 'software'
  );
  const [proximity, setProximity] = useState<ProximityPrompt | null>(null);
  const [telemetry, setTelemetry] = useState<{
    x: number;
    z: number;
    yaw: number;
    seated: boolean;
    seatedDistrict: CareerId | null;
  }>({ x: 0, z: 5.5, yaw: Math.PI, seated: false, seatedDistrict: null });
  const [muted, setMuted] = useState(false);

  // Firebase Auth & Firestore Cloud State
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [cloudNotes, setCloudNotes] = useState<CloudCareerNote[]>(loadLocalNotes);
  const skipNextCloudWriteRef = useRef(false);

  // Active modals / overlays
  const [entranceDone, setEntranceDone] = useState(false);
  const [roomTransition, setRoomTransition] = useState<{
    careerId: CareerId | 'plaza';
    label: string;
  } | null>(null);
  const [editOnboardingOpen, setEditOnboardingOpen] = useState(false);
  const [activeDialogueAvatar, setActiveDialogueAvatar] = useState<AvatarId | null>(null);
  const [activeDialogueColleagueId, setActiveDialogueColleagueId] = useState<string | null>(null);
  const [isArrivalBriefing, setIsArrivalBriefing] = useState(false);
  const [activeRoomTaskCareer, setActiveRoomTaskCareer] = useState<CareerId | null>(null);
  const [taskFocusSpeaker, setTaskFocusSpeaker] = useState<
    { type: 'mentor'; avatarId: AvatarId } | { type: 'colleague'; colleagueId: string } | null
  >(null);
  const [activeSceneCareer, setActiveSceneCareer] = useState<CareerId | null>(null);
  const [activeShiftCareer, setActiveShiftCareer] = useState<CareerId | null>(null);
  const [pendingReflection, setPendingReflection] = useState<ShiftResult | null>(null);
  const [websiteCareer, setWebsiteCareer] = useState<CareerId | null>(null);
  const [liveVoiceModalCareer, setLiveVoiceModalCareer] = useState<CareerId | null>(null);
  const [roundtableOpen, setRoundtableOpen] = useState(false);
  const [roundtableInitialSpeaker, setRoundtableInitialSpeaker] = useState<AvatarId>('aarav');
  const [reportOpen, setReportOpen] = useState(false);

  const worldControllerRef = useRef<WorldControllerHandle | null>(null);
  const dialogueLipSyncRef = useRef(0);
  const dialogueExpressionRef = useRef<FacialExpression>('neutral');

  // Sync <html lang="..."> with active language
  useEffect(() => {
    document.documentElement.lang = state.profile.language === 'te' ? 'te' : 'en';
  }, [state.profile.language]);

  // Persist locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  // Persist local notes when signed out
  useEffect(() => {
    if (!user) {
      try {
        localStorage.setItem(LOCAL_NOTES_KEY, JSON.stringify(cloudNotes));
      } catch {
        // ignore quota errors
      }
    }
  }, [cloudNotes, user]);

  // Observe Firebase Authentication & subscribe to user workspace + career notes
  useEffect(() => {
    let unsubWorkspace: (() => void) | null = null;
    let unsubNotes: (() => void) | null = null;

    const unsubAuth = observeAuth((nextUser) => {
      setUser(nextUser);
      setAuthError(null);

      if (unsubWorkspace) {
        unsubWorkspace();
        unsubWorkspace = null;
      }
      if (unsubNotes) {
        unsubNotes();
        unsubNotes = null;
      }

      if (!nextUser) {
        setSyncStatus('local');
        setCloudNotes(loadLocalNotes());
        return;
      }

      setSyncStatus('syncing');
      unsubWorkspace = subscribeWorkspace(
        nextUser.uid,
        (remote) => {
          if (remote) {
            skipNextCloudWriteRef.current = true;
            setState((prev) => ({
              ...prev,
              ...remote,
              profile: { ...prev.profile, ...(remote.profile ?? {}) },
              roomTasksDone: { ...(prev.roomTasksDone ?? {}), ...(remote.roomTasksDone ?? {}) },
              dsProgress: { ...prev.dsProgress, ...(remote.dsProgress ?? {}) },
            }));
            setSyncStatus('synced');
          } else {
            // Seed initial cloud profile from current state
            void saveWorkspaceToFirestore(nextUser.uid, nextUser.email, state)
              .then(() => setSyncStatus('synced'))
              .catch(() => setSyncStatus('error'));
          }
        },
        (err) => {
          setSyncStatus('error');
          setAuthError(err.message);
        }
      );

      unsubNotes = subscribeCareerNotes(
        nextUser.uid,
        (notes) => {
          setCloudNotes(notes);
        },
        (err) => {
          setAuthError(err.message);
        }
      );
    });

    return () => {
      unsubAuth();
      if (unsubWorkspace) unsubWorkspace();
      if (unsubNotes) unsubNotes();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced cloud sync whenever state changes while signed in
  useEffect(() => {
    if (!user || !state.profile.onboarded) return;
    if (skipNextCloudWriteRef.current) {
      skipNextCloudWriteRef.current = false;
      return;
    }
    setSyncStatus('syncing');
    const timer = window.setTimeout(() => {
      void saveWorkspaceToFirestore(user.uid, user.email, state)
        .then(() => setSyncStatus('synced'))
        .catch((err) => {
          setSyncStatus('error');
          setAuthError(err instanceof Error ? err.message : 'Cloud sync error');
        });
    }, 900);
    return () => window.clearTimeout(timer);
  }, [state, user]);

  const handleSignInGoogle = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOutGoogle = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOutFromGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-out failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveCareerNote = async (careerId: CareerId, title: string, body: string) => {
    if (user) {
      await saveCareerNoteToFirestore(user.uid, careerId, title, body);
    } else {
      const localNote: CloudCareerNote = {
        id: `local_${careerId}_${Date.now()}`,
        ownerUid: 'local',
        careerId,
        title: title.trim(),
        body: body.trim(),
        updatedAt: new Date().toISOString(),
      };
      setCloudNotes((prev) => [localNote, ...prev]);
    }
  };

  const handleDeleteCareerNote = async (noteId: string) => {
    if (user) {
      await deleteCareerNoteFromFirestore(user.uid, noteId);
    } else {
      setCloudNotes((prev) => prev.filter((n) => n.id !== noteId));
    }
  };

  const triggerArrivalBriefing = useCallback((careerId: CareerId) => {
    const mentorId = (Object.keys(AVATARS) as AvatarId[]).find(
      (id) => AVATARS[id].districtId === careerId
    );
    if (!mentorId) return;
    setActiveDialogueColleagueId(null);
    setIsArrivalBriefing(true);
    setActiveDialogueAvatar(mentorId);
    setState((prev) => ({
      ...prev,
      talkedAvatars: prev.talkedAvatars.includes(mentorId)
        ? prev.talkedAvatars
        : [...prev.talkedAvatars, mentorId],
      exploredZones: prev.exploredZones.includes(careerId)
        ? prev.exploredZones
        : [...prev.exploredZones, careerId],
    }));
  }, []);

  const handleCompleteOnboarding = (profile: UserProfile) => {
    const initialZone: CareerId | 'plaza' =
      profile.targetCareer !== 'unsure' ? profile.targetCareer : 'plaza';
    const roomLabel =
      initialZone === 'plaza'
        ? profile.language === 'te'
          ? 'సెంట్రల్ ప్లాజా'
          : 'Central Plaza'
        : profile.language === 'te'
        ? DISTRICTS[initialZone].nameTe
        : DISTRICTS[initialZone].shortName;

    setCurrentZone(initialZone);
    setAppView('world');
    setEditOnboardingOpen(false);
    setRoomTransition({ careerId: initialZone, label: roomLabel });
    setState((prev) => ({
      ...prev,
      profile,
      exploredZones:
        initialZone !== 'plaza' && !prev.exploredZones.includes(initialZone)
          ? [...prev.exploredZones, initialZone]
          : prev.exploredZones,
    }));
  };

  const handleZoneChange = useCallback((zone: CareerId | 'plaza') => {
    setCurrentZone(zone);
    if (zone !== 'plaza') {
      setState((prev) =>
        prev.exploredZones.includes(zone)
          ? prev
          : { ...prev, exploredZones: [...prev.exploredZones, zone] }
      );
    }
  }, []);

  const handleInteractAvatar = useCallback((avatarId: AvatarId) => {
    setActiveDialogueColleagueId(null);
    setIsArrivalBriefing(false);
    setActiveDialogueAvatar(avatarId);
    setState((prev) => ({
      ...prev,
      talkedAvatars: prev.talkedAvatars.includes(avatarId)
        ? prev.talkedAvatars
        : [...prev.talkedAvatars, avatarId],
    }));
  }, []);

  const handleInteractColleague = useCallback((colleagueId: string) => {
    setActiveDialogueAvatar(null);
    setIsArrivalBriefing(false);
    setActiveDialogueColleagueId(colleagueId);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
  };

  const handleToggleLanguage = (lang: LanguageMode) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, language: lang } }));
  };

  const handleShiftComplete = (result: ShiftResult) => {
    setActiveShiftCareer(null);
    setState((prev) => ({
      ...prev,
      shiftResults: { ...prev.shiftResults, [result.careerId]: result },
      exploredZones: prev.exploredZones.includes(result.careerId)
        ? prev.exploredZones
        : [...prev.exploredZones, result.careerId],
    }));
    setPendingReflection(result);
  };

  const handleSaveReflection = (rating: ReflectionRating) => {
    setState((prev) => ({
      ...prev,
      reflections: { ...prev.reflections, [rating.careerId]: rating },
    }));
    setPendingReflection(null);
    setReportOpen(true);
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setReportOpen(false);
    setActiveDialogueAvatar(null);
    setActiveDialogueColleagueId(null);
    setIsArrivalBriefing(false);
    setActiveRoomTaskCareer(null);
    setActiveSceneCareer(null);
    setActiveShiftCareer(null);
    setWebsiteCareer(null);
    setLiveVoiceModalCareer(null);
    setRoundtableOpen(false);
    setAppView('world');
    setState(DEFAULT_STATE);
  };

  const handleEnter3DWorld = (target?: CareerId | 'plaza') => {
    const dest: CareerId | 'plaza' =
      target ?? (state.profile.targetCareer === 'unsure' ? 'plaza' : state.profile.targetCareer);
    setAppView('world');
    setCurrentZone(dest);
    window.setTimeout(() => {
      worldControllerRef.current?.teleportToDistrict(dest);
    }, 80);
    if (dest !== 'plaza') {
      const mentorId = (Object.keys(AVATARS) as AvatarId[]).find(
        (id) => AVATARS[id].districtId === dest
      );
      if (mentorId && !state.talkedAvatars.includes(mentorId)) {
        window.setTimeout(() => {
          triggerArrivalBriefing(dest);
        }, 450);
      }
    }
  };

  const markRoomTaskDone = useCallback((careerId: CareerId, taskId: string) => {
    setState((prev) => {
      const existing = prev.roomTasksDone?.[careerId] ?? [];
      if (existing.includes(taskId)) return prev;
      return {
        ...prev,
        roomTasksDone: {
          ...(prev.roomTasksDone ?? {}),
          [careerId]: [...existing, taskId],
        },
      };
    });
  }, []);

  // Automatically record sit_desk room task when user sits at a workstation inside that room
  useEffect(() => {
    if (telemetry.seated && telemetry.seatedDistrict) {
      markRoomTaskDone(telemetry.seatedDistrict, 'sit_desk');
    }
  }, [telemetry.seated, telemetry.seatedDistrict, markRoomTaskDone]);

  const anyOverlayOpen = Boolean(
    !entranceDone ||
      roomTransition ||
      !state.profile.onboarded ||
      editOnboardingOpen ||
      activeDialogueAvatar ||
      activeDialogueColleagueId ||
      activeRoomTaskCareer ||
      activeSceneCareer ||
      activeShiftCareer ||
      pendingReflection ||
      websiteCareer ||
      liveVoiceModalCareer ||
      roundtableOpen ||
      reportOpen
  );

  if (!entranceDone) {
    return (
      <MagicalEntranceLoader
        language={state.profile.language}
        onLanguageChange={handleToggleLanguage}
        onFinish={() => setEntranceDone(true)}
      />
    );
  }

  if (!state.profile.onboarded) {
    return (
      <OnboardingModal
        initialProfile={state.profile}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  if (roomTransition) {
    return (
      <MagicalEntranceLoader
        language={state.profile.language}
        targetRoomLabel={roomTransition.label}
        durationMs={1800}
        onFinish={() => {
          const dest = roomTransition.careerId;
          setRoomTransition(null);
          window.setTimeout(() => {
            worldControllerRef.current?.teleportToDistrict(dest);
          }, 80);
          if (dest !== 'plaza') {
            window.setTimeout(() => {
              triggerArrivalBriefing(dest);
            }, 420);
          }
        }}
      />
    );
  }

  const effectiveDialogueAvatar =
    activeRoomTaskCareer && taskFocusSpeaker?.type === 'mentor'
      ? taskFocusSpeaker.avatarId
      : activeDialogueAvatar;
  const effectiveDialogueColleague =
    activeRoomTaskCareer && taskFocusSpeaker?.type === 'colleague'
      ? taskFocusSpeaker.colleagueId
      : activeDialogueColleagueId;

  return (
    <div
      className={
        appView === 'world'
          ? 'relative w-screen h-screen overflow-hidden bg-[#E6EEF8]'
          : 'min-h-screen w-full bg-[#060B19]'
      }
    >
      {appView === 'website' ? (
        <ProCareerWebsite
          state={state}
          user={user}
          authBusy={authBusy}
          authError={authError}
          cloudNotes={cloudNotes}
          syncStatus={syncStatus}
          onSignInGoogle={() => void handleSignInGoogle()}
          onSignOutGoogle={() => void handleSignOutGoogle()}
          onSaveCareerNote={handleSaveCareerNote}
          onDeleteCareerNote={handleDeleteCareerNote}
          onToggleLanguage={handleToggleLanguage}
          onEnter3DWorld={handleEnter3DWorld}
          onOpenOnboarding={() => setEditOnboardingOpen(true)}
          onOpenScene={(careerId) => setActiveSceneCareer(careerId)}
          onOpenWebsite={(careerId) => setWebsiteCareer(careerId)}
          onStartShift={(careerId) => setActiveShiftCareer(careerId)}
          onOpenRoundtable={() => {
            setRoundtableInitialSpeaker('aarav');
            setRoundtableOpen(true);
          }}
          onOpenReport={() => setReportOpen(true)}
        />
      ) : (
        <>
          <WorldCanvas
            profile={state.profile}
            onlyCareer={state.profile.targetCareer !== 'unsure' ? state.profile.targetCareer : 'software'}
            activeDialogueAvatar={effectiveDialogueAvatar}
            activeDialogueColleagueId={effectiveDialogueColleague}
            taskPanelOpen={Boolean(activeRoomTaskCareer)}
            dialogueLipSyncRef={dialogueLipSyncRef}
            dialogueExpressionRef={dialogueExpressionRef}
            activeShiftCareer={activeShiftCareer}
            paused={anyOverlayOpen}
            onProximityChange={setProximity}
            onZoneChange={handleZoneChange}
            onTelemetryUpdate={setTelemetry}
            onInteractAvatar={handleInteractAvatar}
            onInteractColleague={handleInteractColleague}
            onOpenDeskTask={(careerId) => setActiveRoomTaskCareer(careerId)}
            onOpenPortal={(id) => setWebsiteCareer(id)}
            controllerRef={worldControllerRef}
          />

          {!activeDialogueAvatar &&
            !activeDialogueColleagueId &&
            !activeRoomTaskCareer &&
            !activeShiftCareer &&
            !activeSceneCareer && (
              <WorldHUD
                state={state}
                currentZone={currentZone}
                telemetry={telemetry}
                proximity={proximity}
                muted={muted}
                onToggleMute={handleToggleMute}
                onToggleLanguage={handleToggleLanguage}
                onInteract={() => {
                  if (proximity?.type === 'avatar') {
                    if (proximity.id.startsWith('col:')) {
                      handleInteractColleague(proximity.id.slice(4));
                    } else {
                      handleInteractAvatar(proximity.id as AvatarId);
                    }
                  } else {
                    worldControllerRef.current?.triggerInteract();
                  }
                }}
                onSitToggle={() => worldControllerRef.current?.toggleSitNearby()}
                onSitAtRoomDesk={(careerId) => worldControllerRef.current?.sitAtDistrictChair(careerId)}
                onOpenRoomTask={(careerId) => setActiveRoomTaskCareer(careerId)}
                onStartShift={(careerId) => setActiveShiftCareer(careerId)}
                onTalkDistrictMentor={(careerId) => {
                  const mentorId = (Object.keys(AVATARS) as AvatarId[]).find(
                    (id) => AVATARS[id].districtId === careerId
                  );
                  if (mentorId) handleInteractAvatar(mentorId);
                }}
                onTalkColleague={handleInteractColleague}
                onOpenLiveVoice={(careerId) => setLiveVoiceModalCareer(careerId)}
                onOpenSurvivalReport={() => setReportOpen(true)}
                onChangeDreamCareer={() => {
                  soundEngine.stopSpeech();
                  setActiveDialogueAvatar(null);
                  setActiveDialogueColleagueId(null);
                  setActiveRoomTaskCareer(null);
                  setEditOnboardingOpen(true);
                }}
                onMobileMove={(x, y) => worldControllerRef.current?.setMobileJoystick(x, y)}
                onMobileSprint={(s) => worldControllerRef.current?.setMobileSprint(s)}
                onMobileJump={() => worldControllerRef.current?.triggerJump()}
              />
            )}

          {(activeDialogueAvatar || activeDialogueColleagueId) && (
            <DialogueHUD
              avatarId={activeDialogueAvatar}
              colleagueId={activeDialogueColleagueId}
              isArrivalBriefing={isArrivalBriefing}
              language={state.profile.language}
              lipSyncRef={dialogueLipSyncRef}
              expressionRef={dialogueExpressionRef}
              onSwitchToMentor={(mentorId) => handleInteractAvatar(mentorId)}
              onSwitchToColleague={(colId) => handleInteractColleague(colId)}
              onOpenRoomTask={(careerId) => {
                setActiveDialogueAvatar(null);
                setActiveDialogueColleagueId(null);
                setIsArrivalBriefing(false);
                setActiveRoomTaskCareer(careerId);
              }}
              onStartShift={(careerId) => {
                setActiveDialogueAvatar(null);
                setActiveDialogueColleagueId(null);
                setIsArrivalBriefing(false);
                setActiveShiftCareer(careerId);
              }}
              onOpenLiveVoice={(careerId) => {
                setActiveDialogueAvatar(null);
                setActiveDialogueColleagueId(null);
                setIsArrivalBriefing(false);
                setLiveVoiceModalCareer(careerId);
              }}
              onClose={() => {
                setActiveDialogueAvatar(null);
                setActiveDialogueColleagueId(null);
                setIsArrivalBriefing(false);
              }}
            />
          )}
        </>
      )}

      {editOnboardingOpen && (
        <OnboardingModal
          initialProfile={state.profile}
          onComplete={handleCompleteOnboarding}
        />
      )}

      {activeRoomTaskCareer && (
        <RoomTaskModal
          careerId={activeRoomTaskCareer}
          language={state.profile.language}
          alreadyDone={(state.roomTasksDone?.[activeRoomTaskCareer] ?? []).includes('hands_on')}
          lipSyncRef={dialogueLipSyncRef}
          expressionRef={dialogueExpressionRef}
          onFocusSpeaker={setTaskFocusSpeaker}
          onComplete={(careerId) => markRoomTaskDone(careerId, 'hands_on')}
          onStartShift={(careerId) => setActiveShiftCareer(careerId)}
          onOpenSurvivalReport={() => setReportOpen(true)}
          onClose={() => {
            setTaskFocusSpeaker(null);
            setActiveRoomTaskCareer(null);
          }}
        />
      )}

      {activeSceneCareer && (
        <CareerSceneModal
          careerId={activeSceneCareer}
          language={state.profile.language}
          onStartShift={(careerId) => setActiveShiftCareer(careerId)}
          onOpenWebsite={(careerId) => setWebsiteCareer(careerId)}
          onClose={() => setActiveSceneCareer(null)}
        />
      )}

      {activeShiftCareer && (
        <VirtualShiftModal
          careerId={activeShiftCareer}
          language={state.profile.language}
          onComplete={handleShiftComplete}
          onAbort={() => setActiveShiftCareer(null)}
        />
      )}

      {pendingReflection && (
        <PostShiftReflectionModal
          shiftResult={pendingReflection}
          language={state.profile.language}
          onSave={handleSaveReflection}
        />
      )}

      {websiteCareer && (
        <CareerWebsiteModal
          initialCareer={websiteCareer}
          language={state.profile.language}
          dsProgress={state.dsProgress}
          onUpdateDsProgress={(next) => setState((prev) => ({ ...prev, dsProgress: next }))}
          onJumpToDistrict={(id) => {
            setWebsiteCareer(null);
            handleEnter3DWorld(id);
          }}
          onStartShift={(id) => setActiveShiftCareer(id)}
          onClose={() => setWebsiteCareer(null)}
        />
      )}

      {liveVoiceModalCareer && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#060B19]/90 p-3 sm:p-6 overflow-y-auto">
          <div className="w-full max-w-4xl relative">
            <button
              type="button"
              onClick={() => setLiveVoiceModalCareer(null)}
              aria-label="Close Live Voice Studio"
              className="absolute right-4 top-4 z-10 p-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <LiveVoiceStudio
              initialCareer={liveVoiceModalCareer}
              language={state.profile.language}
              onLanguageChange={handleToggleLanguage}
            />
          </div>
        </div>
      )}

      {roundtableOpen && (
        <RoundtableModal
          initialSpeakerA={roundtableInitialSpeaker}
          language={state.profile.language}
          onClose={() => setRoundtableOpen(false)}
        />
      )}

      {reportOpen && (
        <RealityCheckReportModal
          state={state}
          activeCareerId={currentZone !== 'plaza' ? currentZone : undefined}
          onStartShift={(id) => setActiveShiftCareer(id)}
          onEnterRoom={(careerId) => {
            setReportOpen(false);
            setAppView('world');
            setCurrentZone(careerId);
            setState((prev) => ({
              ...prev,
              profile: { ...prev.profile, targetCareer: careerId },
              exploredZones: prev.exploredZones.includes(careerId)
                ? prev.exploredZones
                : [...prev.exploredZones, careerId],
            }));
            setRoomTransition({
              careerId,
              label:
                state.profile.language === 'te'
                  ? DISTRICTS[careerId].nameTe
                  : DISTRICTS[careerId].shortName,
            });
          }}
          onResetProgress={handleResetProgress}
          onClose={() => setReportOpen(false)}
        />
      )}
    </div>
  );
}
