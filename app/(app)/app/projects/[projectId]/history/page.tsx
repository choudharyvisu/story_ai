"use client";

import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useStudio } from "@/lib/studio-context";
import { formatDate } from "@/lib/utils";

export default function HistoryPage() {
  const params = useParams<{ projectId: string }>();
  const { state, restoreVersion, duplicateProject } = useStudio();
  const project = state.projects.find((entry) => entry.id === params.projectId);
  const exports = state.exports.filter((asset) => asset.projectId === params.projectId);

  if (!project) return null;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Exports</p>
            <h2 className="mt-2 text-2xl font-semibold">Download and share</h2>
          </div>
          <Button variant="secondary" onClick={() => void duplicateProject(project.id)}>
            Duplicate project
          </Button>
        </div>
        <div className="mt-6 space-y-4">
          {exports.map((asset) => (
            <div key={asset.id} className="rounded-[28px] border bg-card p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{asset.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{asset.format} • {asset.resolution}</p>
                </div>
                <a className="font-semibold text-primary" href={asset.downloadUrl ?? "#"}>
                  Download
                </a>
              </div>
            </div>
          ))}
          {exports.length === 0 ? <p className="text-sm text-muted-foreground">No exports yet. Render the video first.</p> : null}
        </div>
      </Card>
      <Card className="p-6">
        <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Version history</p>
        <h2 className="mt-2 text-2xl font-semibold">Return to earlier drafts</h2>
        <div className="mt-6 space-y-4">
          {project.versionHistory.map((version) => (
            <div key={version.id} className="rounded-[28px] border bg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold">{version.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{formatDate(version.createdAt)}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{version.notes}</p>
                </div>
                <Button variant="secondary" onClick={() => void restoreVersion(project.id, version.id)}>
                  Restore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
