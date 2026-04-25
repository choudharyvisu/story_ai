import type {
  ACTION_COSTS,
  ASPECT_RATIOS,
  CREDIT_ACTIONS,
  EXPORT_STATUSES,
  INPUT_TYPES,
  LANGUAGES,
  PROJECT_GOALS,
  RENDER_STATUSES,
  TEMPLATE_CATEGORIES,
  TONES,
  USER_ROLES,
  VOICE_STYLES,
} from "@/lib/constants";

export type InputType = (typeof INPUT_TYPES)[number];
export type ProjectGoal = (typeof PROJECT_GOALS)[number];
export type Tone = (typeof TONES)[number];
export type LanguageCode = (typeof LANGUAGES)[number];
export type AspectRatio = (typeof ASPECT_RATIOS)[number];
export type RenderStatus = (typeof RENDER_STATUSES)[number];
export type ExportStatus = (typeof EXPORT_STATUSES)[number];
export type TemplateCategory = (typeof TEMPLATE_CATEGORIES)[number];
export type VoiceStyle = (typeof VOICE_STYLES)[number];
export type UserRole = (typeof USER_ROLES)[number];
export type CreditAction = (typeof CREDIT_ACTIONS)[number];
export type CreditCostConfig = typeof ACTION_COSTS;

export interface User {
  id: string;
  name: string;
  email: string;
  avatarHue: string;
  role: UserRole;
  workspaceId: string;
}

export interface Workspace {
  id: string;
  name: string;
  plan: "Starter" | "Growth" | "Scale";
  seats: number;
  usedSeats: number;
}

export interface Scene {
  id: string;
  index: number;
  title: string;
  beat: string;
  caption: string;
  voiceover: string;
  visualPrompt: string;
  durationSeconds: number;
  keywords: string[];
  musicCue: string;
  visualType: "stock" | "ai-image" | "motion";
}

export interface ProjectVersion {
  id: string;
  createdAt: string;
  label: string;
  sceneCount: number;
  notes: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  inputType: InputType;
  goal: ProjectGoal;
  tone: Tone;
  language: LanguageCode;
  aspectRatio: AspectRatio;
  lengthSeconds: number;
  status: "draft" | "ready" | "rendering";
  facelessMode: boolean;
  sourceInput: string;
  hook: string;
  retentionRewrite: string;
  visualStyle: string;
  captionStyle: string;
  templateId: string;
  voiceId: string;
  musicSuggestion: string;
  thumbnailIdeas: string[];
  keywords: string[];
  createdAt: string;
  updatedAt: string;
  lastRenderedAt?: string;
  scenes: Scene[];
  versionHistory: ProjectVersion[];
}

export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  duration: string;
  aspectRatio: AspectRatio;
  accent: string;
  bestFor: string[];
  previewLabel: string;
}

export interface VoiceOption {
  id: string;
  name: string;
  language: LanguageCode;
  style: VoiceStyle;
  gender: "female" | "male" | "neutral";
  paceSample: string;
  description: string;
}

export interface RenderJob {
  id: string;
  projectId: string;
  status: RenderStatus;
  quality: "HD" | "Full HD";
  progress: number;
  etaMinutes: number;
  outputAspectRatio: AspectRatio;
  startedAt?: string;
  completedAt?: string;
  outputUrl?: string;
}

export interface ExportAsset {
  id: string;
  projectId: string;
  label: string;
  format: "MP4" | "SRT" | "Thumbnail Pack";
  resolution: "720p" | "1080p";
  status: ExportStatus;
  createdAt: string;
  downloadUrl?: string;
}

export interface CreditLedger {
  id: string;
  action: CreditAction;
  amount: number;
  createdAt: string;
  description: string;
  projectId?: string;
}

export interface CreditsSummary {
  remaining: number;
  monthlyIncluded: number;
  used: number;
}

export interface DashboardAnalytics {
  videosCreated: number;
  exportsCompleted: number;
  totalMinutesRendered: number;
  averageCompletionRate: number;
}

export interface AdminOverview {
  activeUsers: number;
  pendingRenders: number;
  creditsConsumed: number;
  templateCount: number;
}

export interface ProjectCreationInput {
  sourceInput: string;
  inputType: InputType;
  goal: ProjectGoal;
  tone: Tone;
  language: LanguageCode;
  aspectRatio: AspectRatio;
  lengthSeconds: number;
  titleHint?: string;
  facelessMode?: boolean;
}

export interface GenerationRequest {
  projectId: string;
}

export interface SceneUpdateInput {
  title?: string;
  beat?: string;
  caption?: string;
  voiceover?: string;
  visualPrompt?: string;
  durationSeconds?: number;
  musicCue?: string;
}

export interface RenderEnqueueRequest {
  projectId: string;
  quality: "HD" | "Full HD";
}

export interface RenderStatusResponse {
  job: RenderJob;
  exportAsset?: ExportAsset;
}

export interface AdminListFilters {
  query?: string;
  status?: string;
}

export interface StudioState {
  currentUser: User;
  workspace: Workspace;
  projects: Project[];
  templates: Template[];
  voices: VoiceOption[];
  renderJobs: RenderJob[];
  exports: ExportAsset[];
  creditLedger: CreditLedger[];
  generationMoments: string[];
}

export interface ServiceMutation<T> {
  state: StudioState;
  data: T;
}

export interface GenerationResult {
  title: string;
  hook: string;
  retentionRewrite: string;
  sceneCount: number;
  visualStyle: string;
  captionStyle: string;
  musicSuggestion: string;
  templateId: string;
  keywords: string[];
  thumbnailIdeas: string[];
  scenes: Scene[];
}
