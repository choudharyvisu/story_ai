"use client";

import { useParams } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useStudio } from "@/lib/studio-context";

export default function VoicePage() {
  const params = useParams<{ projectId: string }>();
  const { state, availableVoices, updateProject } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);

  if (!project) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Current setup</p>
        <h2 className="mt-2 text-2xl font-semibold">Narration profile</h2>
        <div className="mt-6 space-y-4 text-sm">
          <div className="rounded-3xl bg-secondary p-5">
            <p className="text-muted-foreground">Selected voice</p>
            <p className="mt-2 font-semibold">{availableVoices.find((voice) => voice.id === project.voiceId)?.name}</p>
          </div>
          <div className="rounded-3xl bg-secondary p-5">
            <p className="text-muted-foreground">Caption style</p>
            <p className="mt-2 font-semibold">{project.captionStyle}</p>
          </div>
          <label className="flex items-center gap-3 rounded-3xl bg-secondary p-5">
            <input
              type="checkbox"
              checked={project.facelessMode}
              onChange={(event) => void updateProject(project.id, { facelessMode: event.target.checked })}
            />
            Faceless video mode
          </label>
        </div>
      </Card>
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Voice library</p>
        <h2 className="mt-2 text-2xl font-semibold">Choose the narration style</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {availableVoices.map((voice) => (
            <div key={voice.id} className="rounded-[28px] border bg-card p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{voice.name}</h3>
                {voice.id === project.voiceId ? <Badge>Selected</Badge> : null}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{voice.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge>{voice.language}</Badge>
                <Badge>{voice.style}</Badge>
                <Badge>{voice.paceSample}</Badge>
              </div>
              <Button className="mt-6 w-full" variant={voice.id === project.voiceId ? "secondary" : "default"} onClick={() => void updateProject(project.id, { voiceId: voice.id })}>
                {voice.id === project.voiceId ? "Selected voice" : "Use this voice"}
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
