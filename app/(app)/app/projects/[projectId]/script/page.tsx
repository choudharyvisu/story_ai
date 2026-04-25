"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/lib/studio-context";

export default function ScriptPage() {
  const params = useParams<{ projectId: string }>();
  const { state, updateProject, duplicateProject, busyAction } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);
  const [title, setTitle] = useState(project?.title ?? "");
  const [hook, setHook] = useState(project?.hook ?? "");
  const [rewrite, setRewrite] = useState(project?.retentionRewrite ?? "");

  if (!project) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Source</p>
        <h2 className="mt-2 text-2xl font-semibold">Original input</h2>
        <Textarea className="mt-6 min-h-[320px]" value={project.sourceInput} readOnly />
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>{project.inputType}</Badge>
          <Badge>{project.lengthSeconds} sec</Badge>
          <Badge>{project.facelessMode ? "Faceless mode" : "On camera"}</Badge>
        </div>
      </Card>
      <Card className="space-y-5 p-6">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">AI outputs</p>
          <h2 className="mt-2 text-2xl font-semibold">Refine the narrative layer</h2>
        </div>
        <label className="space-y-2 text-sm font-medium">
          Video title
          <Input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Hook
          <Textarea value={hook} onChange={(event) => setHook(event.target.value)} />
        </label>
        <label className="space-y-2 text-sm font-medium">
          Retention rewrite
          <Textarea value={rewrite} onChange={(event) => setRewrite(event.target.value)} />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-secondary p-5">
            <p className="text-sm text-muted-foreground">Visual style</p>
            <p className="mt-2 font-medium">{project.visualStyle}</p>
          </div>
          <div className="rounded-3xl bg-secondary p-5">
            <p className="text-sm text-muted-foreground">Caption style</p>
            <p className="mt-2 font-medium">{project.captionStyle}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => void updateProject(project.id, { title, hook, retentionRewrite: rewrite })}
            disabled={busyAction === "update-project"}
          >
            Save script layer
          </Button>
          <Button variant="secondary" onClick={() => void duplicateProject(project.id)}>
            Duplicate project
          </Button>
        </div>
      </Card>
    </div>
  );
}
