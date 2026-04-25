"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { createInitialStudioState, createServiceContainer } from "@/lib/services/mock-services";
import type {
  AdminOverview,
  CreditsSummary,
  DashboardAnalytics,
  Project,
  ProjectCreationInput,
  RenderStatusResponse,
  SceneUpdateInput,
  StudioState,
  Template,
  VoiceOption,
} from "@/lib/types";

type AsyncState = "idle" | "working";

interface StudioContextValue {
  state: StudioState;
  credits: CreditsSummary;
  analytics: DashboardAnalytics;
  adminOverview: AdminOverview;
  recommendedTemplates: Template[];
  availableVoices: VoiceOption[];
  renderResponses: RenderStatusResponse[];
  busyAction: string | null;
  toast: string | null;
  clearToast: () => void;
  signIn: (email: string) => Promise<void>;
  createAndGenerateProject: (payload: ProjectCreationInput) => Promise<Project | null>;
  updateProject: (projectId: string, patch: Partial<Project>) => Promise<void>;
  updateScene: (projectId: string, sceneId: string, patch: SceneUpdateInput) => Promise<void>;
  duplicateProject: (projectId: string) => Promise<Project | null>;
  restoreVersion: (projectId: string, versionId: string) => Promise<void>;
  enqueueRender: (projectId: string, quality: "HD" | "Full HD") => Promise<void>;
}

const StudioContext = createContext<StudioContextValue | undefined>(undefined);
const services = createServiceContainer();

function buildAnalytics(state: StudioState): DashboardAnalytics {
  const exportsCompleted = state.exports.filter((asset) => asset.status === "ready").length;
  const videosCreated = state.projects.length;
  const totalMinutesRendered = Math.round(
    state.projects.reduce((sum, project) => sum + project.lengthSeconds, 0) / 60,
  );
  const averageCompletionRate =
    state.projects.length === 0
      ? 0
      : Math.round(
          state.projects.reduce((sum, project) => sum + (project.scenes.length > 0 ? 92 : 40), 0) /
            state.projects.length,
        );
  return { videosCreated, exportsCompleted, totalMinutesRendered, averageCompletionRate };
}

function buildAdminOverview(state: StudioState): AdminOverview {
  return {
    activeUsers: state.workspace.usedSeats,
    pendingRenders: state.renderJobs.filter((job) => job.status !== "completed").length,
    creditsConsumed: services.creditsService.getSummary(state).used,
    templateCount: state.templates.length,
  };
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StudioState>(() => createInitialStudioState());
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [asyncState, setAsyncState] = useState<AsyncState>("idle");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((current) => services.renderService.tick(current));
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const credits = useMemo(() => services.creditsService.getSummary(state), [state]);
  const analytics = useMemo(() => buildAnalytics(state), [state]);
  const adminOverview = useMemo(() => buildAdminOverview(state), [state]);
  const recommendedTemplates = useMemo(() => state.templates.slice(0, 4), [state.templates]);
  const availableVoices = useMemo(() => state.voices, [state.voices]);
  const renderResponses = useMemo(
    () =>
      state.renderJobs.map((job) => ({
        job,
        exportAsset: state.exports.find((asset) => asset.projectId === job.projectId && asset.format === "MP4"),
      })),
    [state.exports, state.renderJobs],
  );

  async function guardCredits(action: "generate-project" | "render-hd" | "voice-sync" | "export") {
    const { allowed, cost, remaining } = services.creditsService.canAfford(state, action);
    if (!allowed) {
      setToast(`Not enough credits. Need ${cost}, currently have ${remaining}.`);
      return false;
    }
    return true;
  }

  async function signIn(email: string) {
    setBusyAction("sign-in");
    setAsyncState("working");
    try {
      const result = await services.authService.signIn(state, email);
      setState(result.state);
      setToast("Signed in to your creator workspace.");
    } finally {
      setBusyAction(null);
      setAsyncState("idle");
    }
  }

  async function createAndGenerateProject(payload: ProjectCreationInput) {
    if (!(await guardCredits("generate-project"))) return null;
    setBusyAction("create-project");
    setAsyncState("working");
    try {
      const created = await services.projectService.createProject(state, payload);
      const charged = services.creditsService.charge(
        created.state,
        "generate-project",
        `Generated storyboard for ${created.data.title}`,
        created.data.id,
      );
      const generated = await services.generationService.generateStoryboard(charged.state, {
        projectId: created.data.id,
      });
      setState(generated.state);
      setToast("Storyboard generated. Your project is ready to edit.");
      return generated.data;
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not generate project.");
      return null;
    } finally {
      setBusyAction(null);
      setAsyncState("idle");
    }
  }

  async function updateProject(projectId: string, patch: Partial<Project>) {
    setBusyAction("update-project");
    try {
      const result = await services.projectService.updateProject(state, projectId, patch);
      setState(result.state);
      setToast("Project updated.");
    } finally {
      setBusyAction(null);
    }
  }

  async function updateScene(projectId: string, sceneId: string, patch: SceneUpdateInput) {
    setBusyAction("update-scene");
    try {
      const result = await services.projectService.updateScene(state, projectId, sceneId, patch);
      setState(result.state);
      setToast("Scene updated.");
    } finally {
      setBusyAction(null);
    }
  }

  async function duplicateProject(projectId: string) {
    setBusyAction("duplicate-project");
    try {
      const result = await services.projectService.duplicateProject(state, projectId);
      setState(result.state);
      setToast("Project duplicated for a new creative branch.");
      return result.data;
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Could not duplicate project.");
      return null;
    } finally {
      setBusyAction(null);
    }
  }

  async function restoreVersion(projectId: string, versionId: string) {
    setBusyAction("restore-version");
    try {
      const result = await services.projectService.restoreVersion(state, projectId, versionId);
      setState(result.state);
      setToast("Version restored.");
    } finally {
      setBusyAction(null);
    }
  }

  async function enqueueRender(projectId: string, quality: "HD" | "Full HD") {
    if (!(await guardCredits("render-hd"))) return;
    setBusyAction("enqueue-render");
    try {
      const charged = services.creditsService.charge(
        state,
        "render-hd",
        `Queued ${quality} render`,
        projectId,
      );
      const result = await services.renderService.enqueue(charged.state, {
        projectId,
        quality,
      });
      setState(result.state);
      setToast("Render queued. We started pushing frames through the pipeline.");
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Render queue unavailable.");
    } finally {
      setBusyAction(null);
    }
  }

  const value: StudioContextValue = {
    state,
    credits,
    analytics,
    adminOverview,
    recommendedTemplates,
    availableVoices,
    renderResponses,
    busyAction: asyncState === "working" ? busyAction : busyAction,
    toast,
    clearToast: () => setToast(null),
    signIn,
    createAndGenerateProject,
    updateProject,
    updateScene,
    duplicateProject,
    restoreVersion,
    enqueueRender,
  };

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const context = useContext(StudioContext);
  if (!context) {
    throw new Error("useStudio must be used inside StudioProvider");
  }
  return context;
}
