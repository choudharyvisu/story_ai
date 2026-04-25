import { ACTION_COSTS } from "@/lib/constants";
import { createSeedState } from "@/lib/mock-data";
import type {
  AdminListFilters,
  AdminOverview,
  CreditsSummary,
  ExportAsset,
  GenerationRequest,
  GenerationResult,
  Project,
  ProjectCreationInput,
  RenderEnqueueRequest,
  RenderStatus,
  RenderStatusResponse,
  Scene,
  SceneUpdateInput,
  ServiceMutation,
  StudioState,
  Template,
  User,
  VoiceOption,
} from "@/lib/types";
import type {
  AdminService,
  AuthService,
  CreditsService,
  GenerationService,
  ProjectService,
  RenderService,
  TemplateService,
} from "@/lib/services/interfaces";
import { slugify } from "@/lib/utils";

function sleep(ms = 450) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function uniqueId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function computeCredits(state: StudioState): CreditsSummary {
  const monthlyIncluded = 240;
  const used = state.creditLedger.reduce((sum, item) => sum + item.amount, 0);
  return { monthlyIncluded, used, remaining: Math.max(monthlyIncluded - used, 0) };
}

function withProject(state: StudioState, projectId: string, updater: (project: Project) => Project) {
  const projects = state.projects.map((project) =>
    project.id === projectId ? updater(project) : project,
  );
  return { ...state, projects };
}

function goalToCategory(goal: Project["goal"]): Template["category"] {
  const map: Record<Project["goal"], Template["category"]> = {
    story: "stories",
    short: "shorts",
    ad: "ads",
    explainer: "explainers",
    educational: "youtube",
    motivational: "motivation",
  };
  return map[goal];
}

function deriveTemplate(goal: Project["goal"], aspectRatio: Project["aspectRatio"], templates: Template[]) {
  return (
    templates.find(
      (template) => template.aspectRatio === aspectRatio && template.category === goalToCategory(goal),
    ) ??
    templates.find((template) => template.aspectRatio === aspectRatio) ??
    templates[0]
  );
}

function inferMusic(goal: Project["goal"], tone: Project["tone"]) {
  const map: Record<Project["goal"], string> = {
    story: "Warm ambient piano with soft lift",
    short: "Quick punchy rhythm with social tempo",
    ad: "Confident electronic pulse with premium hits",
    explainer: "Focused digital underscore with subtle percussion",
    educational: "Calm modern synth bed with clarity",
    motivational: "Cinematic rise with emotional percussion",
  };
  const toneMod: Record<Project["tone"], string> = {
    professional: "balanced finish",
    emotional: "string accents",
    exciting: "driving tempo",
    cinematic: "wide stereo bloom",
    casual: "light playful groove",
  };
  return `${map[goal]}, ${toneMod[tone]}`;
}

function buildGeneratedResult(project: Project, templates: Template[]): GenerationResult {
  const cleanSource = project.sourceInput
    .replace(/^https?:\/\//, "")
    .replace(/\s+/g, " ")
    .trim();
  const phrases =
    cleanSource
      .split(/[.!?\n]/)
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(0, 6) || [];
  const sourceSeed = phrases.length > 0 ? phrases : [cleanSource.slice(0, 100) || "Your next video idea"];
  const template = deriveTemplate(project.goal, project.aspectRatio, templates);
  const hookLead: Record<Project["tone"], string> = {
    professional: "The fastest way to lose your audience is to sound polished but forgettable.",
    emotional: "The moment your audience feels seen, they stay.",
    exciting: "This is the point where a plain script becomes a watchable video.",
    cinematic: "Every strong video starts by making the first line impossible to ignore.",
    casual: "If the opening line feels flat, the whole video pays for it.",
  };
  const titleLead: Record<Project["goal"], string> = {
    story: "The Story Behind",
    short: "Fast Breakdown:",
    ad: "Why This Offer Wins:",
    explainer: "Explained Simply:",
    educational: "Learn Faster:",
    motivational: "Watch This Before You Quit:",
  };
  const keywords = Array.from(
    new Set(
      sourceSeed
        .flatMap((line) => line.split(" "))
        .map((word) => word.toLowerCase().replace(/[^a-z]/g, ""))
        .filter((word) => word.length > 4),
    ),
  ).slice(0, 8);
  const scenes: Scene[] = sourceSeed.map((line, index) => ({
    id: uniqueId("scene"),
    index,
    title: index === 0 ? "Open Strong" : `Scene ${index + 1}`,
    beat: line.slice(0, 80),
    caption: line.length > 90 ? `${line.slice(0, 87)}...` : line,
    voiceover:
      index === 0
        ? `${hookLead[project.tone]} ${line}.`
        : `${line}. Keep the phrasing concise so each beat can land cleanly on screen.`,
    visualPrompt: `Create a ${project.aspectRatio} ${project.goal} video frame for "${line}" using ${project.visualStyle || "premium creator visuals"}, cinematic movement, and a polished SaaS editing aesthetic.`,
    durationSeconds: Math.max(5, Math.round(project.lengthSeconds / Math.max(sourceSeed.length, 4))),
    keywords: keywords.slice(index, index + 3),
    musicCue: index === 0 ? "Introduce a noticeable beat lift" : "Maintain consistent energy",
    visualType: index % 2 === 0 ? "stock" : "ai-image",
  }));

  const titleTopic = sourceSeed[0]
    .replace(/https?:\/\//g, "")
    .split(" ")
    .slice(0, 6)
    .join(" ");

  return {
    title: `${titleLead[project.goal]} ${titleTopic}`.trim(),
    hook: hookLead[project.tone],
    retentionRewrite:
      "Start with tension, switch visuals every 4-6 seconds, and end with one memorable payoff the viewer can reuse immediately.",
    sceneCount: scenes.length,
    visualStyle:
      project.goal === "motivational"
        ? "Bold kinetic typography, faceless B-roll, and warm cinematic contrast"
        : "Clean editorial visuals with layered motion graphics and high legibility",
    captionStyle:
      project.aspectRatio === "9:16"
        ? "Large punchy captions with active word highlights"
        : "Lower-third editorial captions with restrained emphasis",
    musicSuggestion: inferMusic(project.goal, project.tone),
    templateId: template.id,
    keywords,
    thumbnailIdeas: [
      `Face-free thumbnail with bold line: ${titleTopic.slice(0, 32)}`,
      `Split concept thumbnail focused on ${keywords[0] ?? "retention"} vs outcome`,
    ],
    scenes,
  };
}

class MockAuthService implements AuthService {
  async getCurrentUser(state: StudioState) {
    await sleep(120);
    return state.currentUser;
  }

  async signIn(state: StudioState, email: string): Promise<ServiceMutation<User>> {
    await sleep();
    return {
      state: {
        ...state,
        currentUser: { ...state.currentUser, email },
      },
      data: { ...state.currentUser, email },
    };
  }
}

class MockProjectService implements ProjectService {
  async listProjects(state: StudioState) {
    await sleep(150);
    return state.projects;
  }

  async getProject(state: StudioState, projectId: string) {
    await sleep(100);
    return state.projects.find((project) => project.id === projectId);
  }

  async createProject(
    state: StudioState,
    payload: ProjectCreationInput,
  ): Promise<ServiceMutation<Project>> {
    await sleep(400);
    const createdAt = new Date().toISOString();
    const templateId = deriveTemplate(payload.goal, payload.aspectRatio, state.templates).id;
    const voice = state.voices.find((option) => option.language === payload.language) ?? state.voices[0];
    const titleHint = payload.titleHint?.trim() || slugify(payload.sourceInput).replace(/-/g, " ").slice(0, 36);
    const project: Project = {
      id: uniqueId("project"),
      title: titleHint ? titleHint.replace(/\b\w/g, (value) => value.toUpperCase()) : "Untitled Project",
      description: "Fresh draft waiting for AI structure.",
      inputType: payload.inputType,
      goal: payload.goal,
      tone: payload.tone,
      language: payload.language,
      aspectRatio: payload.aspectRatio,
      lengthSeconds: payload.lengthSeconds,
      status: "draft",
      facelessMode: payload.facelessMode ?? true,
      sourceInput: payload.sourceInput,
      hook: "",
      retentionRewrite: "",
      visualStyle: "",
      captionStyle: "",
      templateId,
      voiceId: voice.id,
      musicSuggestion: "",
      thumbnailIdeas: [],
      keywords: [],
      createdAt,
      updatedAt: createdAt,
      scenes: [],
      versionHistory: [],
    };

    return {
      state: { ...state, projects: [project, ...state.projects] },
      data: project,
    };
  }

  async updateProject(
    state: StudioState,
    projectId: string,
    patch: Partial<Project>,
  ): Promise<ServiceMutation<Project>> {
    await sleep(220);
    let updatedProject!: Project;
    const nextState = withProject(state, projectId, (project) => {
      updatedProject = {
        ...project,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      return updatedProject;
    });
    return { state: nextState, data: updatedProject };
  }

  async updateScene(
    state: StudioState,
    projectId: string,
    sceneId: string,
    patch: SceneUpdateInput,
  ): Promise<ServiceMutation<Project>> {
    await sleep(180);
    let updatedProject!: Project;
    const nextState = withProject(state, projectId, (project) => {
      updatedProject = {
        ...project,
        updatedAt: new Date().toISOString(),
        scenes: project.scenes.map((scene) =>
          scene.id === sceneId ? { ...scene, ...patch } : scene,
        ),
      };
      return updatedProject;
    });
    return { state: nextState, data: updatedProject };
  }

  async duplicateProject(state: StudioState, projectId: string): Promise<ServiceMutation<Project>> {
    await sleep(250);
    const original = state.projects.find((project) => project.id === projectId);
    if (!original) throw new Error("Project not found");
    const duplicate: Project = {
      ...original,
      id: uniqueId("project"),
      title: `${original.title} Copy`,
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      versionHistory: [
        ...original.versionHistory,
        {
          id: uniqueId("version"),
          createdAt: new Date().toISOString(),
          label: "Duplicated from existing project",
          sceneCount: original.scenes.length,
          notes: "Copied for a new creative branch",
        },
      ],
    };
    return {
      state: { ...state, projects: [duplicate, ...state.projects] },
      data: duplicate,
    };
  }

  async restoreVersion(
    state: StudioState,
    projectId: string,
    versionId: string,
  ): Promise<ServiceMutation<Project>> {
    await sleep(220);
    let updatedProject!: Project;
    const nextState = withProject(state, projectId, (project) => {
      const version = project.versionHistory.find((entry) => entry.id === versionId);
      updatedProject = {
        ...project,
        updatedAt: new Date().toISOString(),
        hook: version ? `${project.hook || "Restored hook"} (restored)` : project.hook,
      };
      return updatedProject;
    });
    return { state: nextState, data: updatedProject };
  }
}

class MockCreditsService implements CreditsService {
  getSummary(state: StudioState) {
    return computeCredits(state);
  }

  canAfford(state: StudioState, action: string) {
    const summary = computeCredits(state);
    const cost = ACTION_COSTS[action as keyof typeof ACTION_COSTS] ?? 0;
    return {
      allowed: summary.remaining >= cost,
      cost,
      remaining: summary.remaining,
    };
  }

  charge(
    state: StudioState,
    action: string,
    description: string,
    projectId?: string,
  ): ServiceMutation<CreditsSummary> {
    const amount = ACTION_COSTS[action as keyof typeof ACTION_COSTS];
    if (!amount) {
      return { state, data: computeCredits(state) };
    }
    const nextState = {
      ...state,
      creditLedger: [
        {
          id: uniqueId("ledger"),
          action: action as keyof typeof ACTION_COSTS,
          amount,
          createdAt: new Date().toISOString(),
          description,
          projectId,
        },
        ...state.creditLedger,
      ],
    };
    return { state: nextState, data: computeCredits(nextState) };
  }
}

class MockGenerationService implements GenerationService {
  async generateStoryboard(
    state: StudioState,
    request: GenerationRequest,
  ): Promise<ServiceMutation<Project>> {
    await sleep(900);
    const project = state.projects.find((entry) => entry.id === request.projectId);
    if (!project) throw new Error("Project not found");
    const generated = buildGeneratedResult(project, state.templates);
    const versionId = uniqueId("version");
    const nextState = withProject(state, request.projectId, (current) => ({
      ...current,
      title: generated.title,
      description: `${current.goal} video crafted for ${current.aspectRatio} storytelling and ${current.language} voice delivery.`,
      hook: generated.hook,
      retentionRewrite: generated.retentionRewrite,
      scenes: generated.scenes,
      visualStyle: generated.visualStyle,
      captionStyle: generated.captionStyle,
      musicSuggestion: generated.musicSuggestion,
      templateId: generated.templateId,
      thumbnailIdeas: generated.thumbnailIdeas,
      keywords: generated.keywords,
      status: "ready",
      updatedAt: new Date().toISOString(),
      versionHistory: [
        {
          id: versionId,
          createdAt: new Date().toISOString(),
          label: current.versionHistory.length ? "Regenerated storyboard" : "Initial generation",
          sceneCount: generated.sceneCount,
          notes: "AI analysis created title, hook, scenes, and visual prompts.",
        },
        ...current.versionHistory,
      ],
    }));
    const updatedProject = nextState.projects.find((entry) => entry.id === request.projectId)!;
    return { state: nextState, data: updatedProject };
  }
}

class MockRenderService implements RenderService {
  async enqueue(
    state: StudioState,
    payload: RenderEnqueueRequest,
  ): Promise<ServiceMutation<RenderStatusResponse>> {
    await sleep(350);
    const project = state.projects.find((entry) => entry.id === payload.projectId);
    if (!project) throw new Error("Project not found");

    const job = {
      id: uniqueId("render"),
      projectId: payload.projectId,
      status: "queued" as const,
      quality: payload.quality,
      progress: 9,
      etaMinutes: payload.quality === "Full HD" ? 11 : 7,
      outputAspectRatio: project.aspectRatio,
      startedAt: new Date().toISOString(),
    };

    const nextState = {
      ...withProject(state, payload.projectId, (current) => ({
        ...current,
        status: "rendering",
        lastRenderedAt: new Date().toISOString(),
      })),
      renderJobs: [job, ...state.renderJobs.filter((item) => item.projectId !== payload.projectId)],
    };

    return {
      state: nextState,
      data: {
        job,
      },
    };
  }

  tick(state: StudioState) {
    const updatedJobs = state.renderJobs.map((job) => {
      if (job.status === "completed" || job.status === "failed") return job;
      const nextProgress = Math.min(job.progress + (job.status === "queued" ? 18 : 12), 100);
      const status: RenderStatus =
        nextProgress >= 100 ? "completed" : job.status === "queued" ? "rendering" : "rendering";
      return {
        ...job,
        status,
        progress: nextProgress,
        etaMinutes: Math.max(job.etaMinutes - 1, 0),
        completedAt: nextProgress >= 100 ? new Date().toISOString() : job.completedAt,
        outputUrl:
          nextProgress >= 100 ? `/downloads/${job.projectId}-${job.quality.toLowerCase()}.mp4` : job.outputUrl,
      };
    });

    const newExports: ExportAsset[] = updatedJobs
      .filter((job) => job.status === "completed")
      .filter((job) => !state.exports.some((asset) => asset.projectId === job.projectId && asset.format === "MP4"))
      .map((job) => ({
        id: uniqueId("export"),
        projectId: job.projectId,
        label: `${job.quality} master`,
        format: "MP4" as const,
        resolution: job.quality === "Full HD" ? "1080p" : "720p",
        status: "ready" as const,
        createdAt: new Date().toISOString(),
        downloadUrl: job.outputUrl,
      }));

    const nextProjects = state.projects.map((project) => {
      const job = updatedJobs.find((item) => item.projectId === project.id);
      if (!job) return project;
      return {
        ...project,
        status: (job.status === "completed" ? "ready" : "rendering") as Project["status"],
        lastRenderedAt: job.completedAt ?? project.lastRenderedAt,
      };
    });

    return {
      ...state,
      projects: nextProjects,
      renderJobs: updatedJobs,
      exports: [...newExports, ...state.exports],
    };
  }
}

class MockTemplateService implements TemplateService {
  async listTemplates(state: StudioState) {
    await sleep(150);
    return state.templates;
  }

  async recommend(state: StudioState, projectId?: string) {
    await sleep(160);
    if (!projectId) return state.templates.slice(0, 3);
    const project = state.projects.find((entry) => entry.id === projectId);
    if (!project) return state.templates.slice(0, 3);
    const best = state.templates.filter(
      (template) =>
        template.aspectRatio === project.aspectRatio ||
        template.category === goalToCategory(project.goal) ||
        template.bestFor.some((item) =>
          `${project.goal} ${project.description}`.toLowerCase().includes(item.toLowerCase()),
        ),
    );
    return best.slice(0, 3);
  }
}

class MockAdminService implements AdminService {
  async getOverview(state: StudioState): Promise<AdminOverview> {
    await sleep(200);
    return {
      activeUsers: state.workspace.usedSeats,
      pendingRenders: state.renderJobs.filter((job) => job.status !== "completed").length,
      creditsConsumed: computeCredits(state).used,
      templateCount: state.templates.length,
    };
  }

  async getUsers(state: StudioState, filters?: AdminListFilters): Promise<User[]> {
    await sleep(180);
    const user = state.currentUser;
    if (!filters?.query) return [user];
    return [user].filter((entry) =>
      `${entry.name} ${entry.email}`.toLowerCase().includes(filters.query!.toLowerCase()),
    );
  }

  async getRenders(state: StudioState): Promise<RenderStatusResponse[]> {
    await sleep(180);
    return state.renderJobs.map((job) => ({
      job,
      exportAsset: state.exports.find((asset) => asset.projectId === job.projectId && asset.format === "MP4"),
    }));
  }

  async getVoices(state: StudioState): Promise<VoiceOption[]> {
    await sleep(140);
    return state.voices;
  }
}

export function createServiceContainer() {
  return {
    authService: new MockAuthService(),
    projectService: new MockProjectService(),
    creditsService: new MockCreditsService(),
    generationService: new MockGenerationService(),
    renderService: new MockRenderService(),
    templateService: new MockTemplateService(),
    adminService: new MockAdminService(),
  };
}

export function createInitialStudioState() {
  return createSeedState();
}
