"use client";

import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStudio } from "@/lib/studio-context";

export default function StoryboardPage() {
  const params = useParams<{ projectId: string }>();
  const { state, updateScene } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);

  if (!project) return null;

  return (
    <div className="space-y-5">
      {project.scenes.map((scene, index) => (
        <Card key={scene.id} className="p-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Scene {index + 1}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  Scene title
                  <Input
                    defaultValue={scene.title}
                    onBlur={(event) => void updateScene(project.id, scene.id, { title: event.target.value })}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Duration (sec)
                  <Input
                    type="number"
                    defaultValue={scene.durationSeconds}
                    onBlur={(event) =>
                      void updateScene(project.id, scene.id, { durationSeconds: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
              <div className="mt-4 grid gap-4">
                <label className="space-y-2 text-sm font-medium">
                  Beat
                  <Textarea
                    defaultValue={scene.beat}
                    onBlur={(event) => void updateScene(project.id, scene.id, { beat: event.target.value })}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Caption
                  <Textarea
                    defaultValue={scene.caption}
                    onBlur={(event) => void updateScene(project.id, scene.id, { caption: event.target.value })}
                  />
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Visual prompt
                  <Textarea
                    defaultValue={scene.visualPrompt}
                    onBlur={(event) => void updateScene(project.id, scene.id, { visualPrompt: event.target.value })}
                  />
                </label>
              </div>
            </div>
            <div className="w-full max-w-sm rounded-[28px] border bg-secondary p-5">
              <p className="text-sm text-muted-foreground">Voiceover</p>
              <p className="mt-3 text-sm leading-6">{scene.voiceover}</p>
              <p className="mt-5 text-sm text-muted-foreground">Music cue</p>
              <p className="mt-2 text-sm">{scene.musicCue}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {scene.keywords.map((keyword) => (
                  <span key={keyword} className="rounded-full bg-card px-3 py-1 text-xs font-medium">
                    {keyword}
                  </span>
                ))}
              </div>
              <Button className="mt-6 w-full" variant="secondary">
                Swap visual
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
