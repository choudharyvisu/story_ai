import type {
  AdminListFilters,
  AdminOverview,
  CreditsSummary,
  GenerationRequest,
  Project,
  ProjectCreationInput,
  RenderEnqueueRequest,
  RenderStatusResponse,
  SceneUpdateInput,
  ServiceMutation,
  StudioState,
  Template,
  User,
  VoiceOption,
} from "@/lib/types";

export interface AuthService {
  getCurrentUser(state: StudioState): Promise<User>;
  signIn(state: StudioState, email: string): Promise<ServiceMutation<User>>;
}

export interface ProjectService {
  listProjects(state: StudioState): Promise<Project[]>;
  getProject(state: StudioState, projectId: string): Promise<Project | undefined>;
  createProject(
    state: StudioState,
    payload: ProjectCreationInput,
  ): Promise<ServiceMutation<Project>>;
  updateProject(
    state: StudioState,
    projectId: string,
    patch: Partial<Project>,
  ): Promise<ServiceMutation<Project>>;
  updateScene(
    state: StudioState,
    projectId: string,
    sceneId: string,
    patch: SceneUpdateInput,
  ): Promise<ServiceMutation<Project>>;
  duplicateProject(state: StudioState, projectId: string): Promise<ServiceMutation<Project>>;
  restoreVersion(
    state: StudioState,
    projectId: string,
    versionId: string,
  ): Promise<ServiceMutation<Project>>;
}

export interface CreditsService {
  getSummary(state: StudioState): CreditsSummary;
  canAfford(state: StudioState, action: keyof CreditsSummary | string): {
    allowed: boolean;
    cost: number;
    remaining: number;
  };
  charge(
    state: StudioState,
    action: string,
    description: string,
    projectId?: string,
  ): ServiceMutation<CreditsSummary>;
}

export interface GenerationService {
  generateStoryboard(
    state: StudioState,
    request: GenerationRequest,
  ): Promise<ServiceMutation<Project>>;
}

export interface RenderService {
  enqueue(
    state: StudioState,
    payload: RenderEnqueueRequest,
  ): Promise<ServiceMutation<RenderStatusResponse>>;
  tick(state: StudioState): StudioState;
}

export interface TemplateService {
  listTemplates(state: StudioState): Promise<Template[]>;
  recommend(state: StudioState, projectId?: string): Promise<Template[]>;
}

export interface AdminService {
  getOverview(state: StudioState): Promise<AdminOverview>;
  getUsers(state: StudioState, filters?: AdminListFilters): Promise<User[]>;
  getRenders(state: StudioState): Promise<RenderStatusResponse[]>;
  getVoices(state: StudioState): Promise<VoiceOption[]>;
}
