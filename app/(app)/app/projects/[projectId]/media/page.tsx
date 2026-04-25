"use client";

import { useParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useStudio } from "@/lib/studio-context";

export default function MediaPage() {
  const params = useParams<{ projectId: string }>();
  const { state, recommendedTemplates } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);

  if (!project) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Media library</p>
        <h2 className="mt-2 text-2xl font-semibold">Visual direction per scene</h2>
        <div className="mt-6 grid gap-4">
          {project.scenes.map((scene) => (
            <div key={scene.id} className="grid gap-4 rounded-[28px] border bg-card p-4 md:grid-cols-[0.35fr_0.65fr]">
              <div className="rounded-[24px] bg-gradient-to-br from-orange-500/20 via-secondary to-emerald-400/20 p-4">
                <div className="h-full min-h-36 rounded-[18px] border border-dashed border-border/70 bg-background/60" />
              </div>
              <div>
                <p className="font-semibold">{scene.title}</p>
                <p className="mt-3 text-sm text-muted-foreground">{scene.visualPrompt}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge>{scene.visualType}</Badge>
                  <Badge>{scene.durationSeconds}s</Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <div className="space-y-6">
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Music</p>
          <h2 className="mt-2 text-2xl font-semibold">Suggested soundtrack</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.musicSuggestion}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Template engine</p>
          <h2 className="mt-2 text-2xl font-semibold">Related templates</h2>
          <div className="mt-5 space-y-4">
            {recommendedTemplates.map((template) => (
              <div key={template.id} className="rounded-3xl border bg-card p-4">
                <p className="font-semibold">{template.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">{template.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
