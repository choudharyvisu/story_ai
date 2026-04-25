"use client";

import { useParams } from "next/navigation";

import { AppTopbar } from "@/components/app-topbar";
import { ProjectTabs } from "@/components/project-tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useStudio } from "@/lib/studio-context";

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  const params = useParams<{ projectId: string }>();
  const { state } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);

  if (!project) {
    return (
      <>
        <AppTopbar title="Project not found" subtitle="Editor" />
        <div className="p-6">
          <Card className="p-8">
            <p className="text-lg font-semibold">This project does not exist in the current seeded workspace.</p>
            <Button className="mt-6" href="/app">
              Back to dashboard
            </Button>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <AppTopbar title={project.title} subtitle="Project workspace" />
      <div className="space-y-6 p-6">
        <Card className="p-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>{project.goal}</Badge>
                <Badge>{project.aspectRatio}</Badge>
                <Badge>{project.language}</Badge>
              </div>
              <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground">{project.description}</p>
            </div>
            <ProjectTabs projectId={project.id} />
          </div>
        </Card>
        {children}
      </div>
    </>
  );
}
