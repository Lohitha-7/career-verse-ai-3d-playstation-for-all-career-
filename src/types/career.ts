export type CareerId =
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
  | 'lawyer';

export type LanguageMode = 'en' | 'te';

export type UserStage = 'school' | 'college' | 'switcher';

export type AvatarGender = 'male' | 'female';

export type AvatarId =
  | 'aarav'
  | 'kavya'
  | 'riya'
  | 'zoya'
  | 'meera'
  | 'arjun'
  | 'ananya'
  | 'kabir'
  | 'siddharth'
  | 'tara'
  | 'priya'
  | 'neha'
  | 'vikram'
  | 'dev';

export type FacialExpression = 'neutral' | 'encouraging' | 'thoughtful' | 'serious';

export interface UserProfile {
  name: string;
  stage: UserStage;
  targetCareer: CareerId | 'unsure';
  gender: AvatarGender;
  jacketColor: string;
  visorColor: string;
  language: LanguageMode;
  onboarded: boolean;
}

export interface AvatarProfile {
  id: AvatarId;
  name: string;
  roleEn: string;
  roleTe: string;
  districtId: CareerId;
  gender: AvatarGender;
  outfitColor: string;
  accentColor: string;
  skinTone: string;
  hairColor: string;
  hairStyle: 'short' | 'bun' | 'parted' | 'bob';
  hasGlasses?: boolean;
  voicePitch: number;
  voiceRate: number;
  position: [number, number, number];
  rotationY: number;
  greetingEn: string;
  greetingTe: string;
  bioEn: string;
  bioTe: string;
}

export interface DistrictConfig {
  id: CareerId;
  index: number;
  angleRad: number;
  nameEn: string;
  nameTe: string;
  shortName: string;
  companyName: string;
  taglineEn: string;
  taglineTe: string;
  color: string;
  accentHex: number;
  center: [number, number, number];
  spawnPoint: [number, number, number];
  shiftTitleEn: string;
  shiftTitleTe: string;
  shiftSummaryEn: string;
  shiftSummaryTe: string;
}

export interface ShiftResult {
  careerId: CareerId;
  score: number;
  accuracy: number;
  composure: number;
  completedAt: string;
  summary: string;
}

export interface ReflectionRating {
  careerId: CareerId;
  engagement: number;
  naturalFlow: number;
  longTermFit: 'yes' | 'maybe' | 'no';
  updatedAt: string;
}

export interface DataScienceProgress {
  cleanedNulls: boolean;
  cleanedOutliers: boolean;
  queriesRun: string[];
  pinnedInsights: string[];
  excludedLeakage: boolean;
  modelTrained: boolean;
  modelAccuracy: number;
  modelRecall: number;
  recommendationSubmitted: boolean;
}

export interface InteractiveChair {
  id: string;
  label: string;
  districtId: CareerId;
  position: [number, number, number];
  rotationY: number;
  hasMonitor: boolean;
}

export interface AABBCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  label?: string;
}

export interface SavedCareerVerseState {
  profile: UserProfile;
  exploredZones: CareerId[];
  talkedAvatars: AvatarId[];
  shiftResults: Partial<Record<CareerId, ShiftResult>>;
  reflections: Partial<Record<CareerId, ReflectionRating>>;
  roomTasksDone?: Partial<Record<CareerId, string[]>>;
  dsProgress: DataScienceProgress;
}

export interface ProximityPrompt {
  type: 'avatar' | 'chair' | 'portal';
  id: string;
  label: string;
  sublabel?: string;
  districtId?: CareerId;
}

export type SurvivalVerdictTier = 'SURVIVE_AND_THRIVE' | 'TRAINABLE_FIT' | 'HIGH_BURNOUT_RISK';

export interface SurvivalAssessmentResult {
  careerId: CareerId;
  canSurvive: boolean;
  verdictTier: SurvivalVerdictTier;
  survivalPercent: number;
  capabilityScore: number;
  stressHandlingScore: number;
  headline: string;
  whyVerdict: string;
  strengths: string[];
  risksToWatch: string[];
  nextActions: string[];
}
