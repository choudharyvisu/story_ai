"use client";

import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useStudio } from "@/lib/studio-context";
import { formatRelativeMinutes } from "@/lib/utils";

export default function RenderPage() {
  const params = useParams<{ projectId: string }>();
  const { state, enqueueRender, renderResponses, busyAction } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);
  const render = renderResponses.find((item) => item.job.projectId === params.projectId);

  if (!project) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Render controls</p>
        <h2 className="mt-2 text-2xl font-semibold">Queue the final video</h2>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          HD render actions consume credits and push the project into the asynchronous queue with live progress updates.
        </p>
        <div className="mt-6 grid gap-3">
          <Button onClick={() => void enqueueRender(project.id, "HD")} disabled={busyAction === "enqueue-render"}>
            Queue HD render
          </Button>
          <Button variant="secondary" onClick={() => void enqueueRender(project.id, "Full HD")} disabled={busyAction === "enqueue-render"}>
            Queue Full HD render
          </Button>
        </div>
      </Card>
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Queue status</p>
        <h2 className="mt-2 text-2xl font-semibold">Pipeline progress</h2>
        {render ? (
          <div className="mt-6 rounded-[28px] border bg-card p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold capitalize">{render.job.status}</p>
                <p className="mt-1 text-sm text-muted-foreground">{render.job.quality} export</p>
              </div>
              <p className="text-sm text-muted-foreground">ETA {formatRelativeMinutes(render.job.etaMinutes)}</p>
            </div>
            <Progress className="mt-5" value={render.job.progress} />
            <p className="mt-3 text-sm text-muted-foreground">{render.job.progress}% complete</p>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">No render queued yet. Push one into the pipeline to see live status.</p>
        )}
      </Card>
    </div>
  );
}
