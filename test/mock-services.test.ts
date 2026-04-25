import { createInitialStudioState, createServiceContainer } from "@/lib/services/mock-services";

describe("mock service container", () => {
  it("creates and generates a project with scenes", async () => {
    const services = createServiceContainer();
    const initialState = createInitialStudioState();

    const created = await services.projectService.createProject(initialState, {
      sourceInput: "Three reasons creators should repurpose every blog post into short video content.",
      inputType: "text",
      goal: "short",
      tone: "exciting",
      language: "en-US",
      aspectRatio: "9:16",
      lengthSeconds: 45,
      facelessMode: true,
    });

    const generated = await services.generationService.generateStoryboard(created.state, {
      projectId: created.data.id,
    });

    expect(generated.data.title.length).toBeGreaterThan(0);
    expect(generated.data.scenes.length).toBeGreaterThan(0);
    expect(generated.data.status).toBe("ready");
  });

  it("ticks render jobs into completed exports", async () => {
    const services = createServiceContainer();
    const initialState = createInitialStudioState();
    const queued = await services.renderService.enqueue(initialState, {
      projectId: initialState.projects[0].id,
      quality: "HD",
    });

    let state = queued.state;
    for (let step = 0; step < 8; step += 1) {
      state = services.renderService.tick(state);
    }

    const completedJob = state.renderJobs.find((job) => job.projectId === initialState.projects[0].id);
    expect(completedJob?.status).toBe("completed");
    expect(state.exports.some((asset) => asset.projectId === initialState.projects[0].id)).toBe(true);
  });
});
