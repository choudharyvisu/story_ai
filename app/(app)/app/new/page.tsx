"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AppTopbar } from "@/components/app-topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ASPECT_RATIOS, INPUT_TYPES, LANGUAGES, PROJECT_GOALS, TONES } from "@/lib/constants";
import { useStudio } from "@/lib/studio-context";
import type { AspectRatio, InputType, LanguageCode, ProjectGoal, Tone } from "@/lib/types";

export default function NewProjectPage() {
  const router = useRouter();
  const { createAndGenerateProject, busyAction } = useStudio();
  const [inputType, setInputType] = useState<InputType>("text");
  const [goal, setGoal] = useState<ProjectGoal>("short");
  const [tone, setTone] = useState<Tone>("exciting");
  const [language, setLanguage] = useState<LanguageCode>("en-US");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("9:16");
  const [lengthSeconds, setLengthSeconds] = useState(45);
  const [facelessMode, setFacelessMode] = useState(true);
  const [sourceInput, setSourceInput] = useState(
    "Paste a product launch script, a motivational idea, or a blog paragraph here.",
  );

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const project = await createAndGenerateProject({
      sourceInput,
      inputType,
      goal,
      tone,
      language,
      aspectRatio,
      lengthSeconds,
      facelessMode,
    });
    if (project) {
      router.push(`/app/projects/${project.id}/storyboard`);
    }
  }

  return (
    <>
      <AppTopbar title="New project" subtitle="Generation workflow" />
      <div className="p-6">
        <Card className="overflow-hidden p-0">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-border/60 bg-gradient-to-br from-orange-500/10 via-background to-emerald-400/10 p-8 lg:border-b-0 lg:border-r">
              <Badge>Fast onboarding</Badge>
              <h2 className="mt-5 font-display text-4xl">Create the first storyboard in one pass</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Choose an input, set the output intent, and let the system generate hooks, scenes, captions, voiceover,
                and render-ready structure.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                {[
                  "Text, script, article URL, or file-guided workflow",
                  "Goal, tone, language, and duration-aware generation",
                  "Faceless video mode and ratio-aware template recommendation",
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-card px-4 py-4 shadow-soft">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <form className="space-y-6 p-8" onSubmit={onSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium">
                  Input type
                  <Select value={inputType} onChange={(event) => setInputType(event.target.value as InputType)}>
                    {INPUT_TYPES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Goal
                  <Select value={goal} onChange={(event) => setGoal(event.target.value as ProjectGoal)}>
                    {PROJECT_GOALS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Tone
                  <Select value={tone} onChange={(event) => setTone(event.target.value as Tone)}>
                    {TONES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Language
                  <Select value={language} onChange={(event) => setLanguage(event.target.value as LanguageCode)}>
                    {LANGUAGES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Aspect ratio
                  <Select value={aspectRatio} onChange={(event) => setAspectRatio(event.target.value as AspectRatio)}>
                    {ASPECT_RATIOS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </Select>
                </label>
                <label className="space-y-2 text-sm font-medium">
                  Video length (sec)
                  <Input
                    type="number"
                    min={15}
                    max={600}
                    value={lengthSeconds}
                    onChange={(event) => setLengthSeconds(Number(event.target.value))}
                  />
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium">
                Source content
                {inputType === "url" ? (
                  <Input value={sourceInput} onChange={(event) => setSourceInput(event.target.value)} />
                ) : (
                  <Textarea value={sourceInput} onChange={(event) => setSourceInput(event.target.value)} />
                )}
              </label>
              <label className="flex items-center gap-3 rounded-2xl border bg-secondary px-4 py-3 text-sm">
                <input
                  type="checkbox"
                  checked={facelessMode}
                  onChange={(event) => setFacelessMode(event.target.checked)}
                />
                Enable faceless video mode
              </label>
              <Button type="submit" className="w-full" disabled={busyAction === "create-project"}>
                {busyAction === "create-project" ? "Generating storyboard..." : "Generate storyboard"}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </>
  );
}
