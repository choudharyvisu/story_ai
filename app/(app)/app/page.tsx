"use client";

import { BarChart3, Clock3, PlaySquare, Rocket } from "lucide-react";
import Link from "next/link";

import { AppTopbar } from "@/components/app-topbar";
import { MetricCard } from "@/components/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/empty-state";
import { Progress } from "@/components/ui/progress";
import { useStudio } from "@/lib/studio-context";
import { formatDate, formatRelativeMinutes } from "@/lib/utils";

export default function DashboardPage() {
  const { state, analytics, credits, recommendedTemplates, renderResponses } = useStudio();

  return (
    <>
      <AppTopbar title="Creator dashboard" subtitle="Workspace overview" />
      <div className="space-y-8 p-6">
        <section className="grid gap-5 xl:grid-cols-4">
          <MetricCard label="Videos created" value={String(analytics.videosCreated)} hint="Across all active projects" icon={<Rocket className="h-5 w-5" />} />
          <MetricCard label="Exports completed" value={String(analytics.exportsCompleted)} hint="Ready to download or share" icon={<PlaySquare className="h-5 w-5" />} />
          <MetricCard label="Minutes rendered" value={String(analytics.totalMinutesRendered)} hint="Total planned output length" icon={<Clock3 className="h-5 w-5" />} />
          <MetricCard label="Completion rate" value={`${analytics.averageCompletionRate}%`} hint={`${credits.remaining} credits remaining this cycle`} icon={<BarChart3 className="h-5 w-5" />} />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Recent projects</p>
                <h2 className="mt-2 text-2xl font-semibold">Keep production moving</h2>
              </div>
              <Button href="/app/new">New project</Button>
            </div>
            <div className="mt-6 space-y-4">
              {state.projects.length === 0 ? (
                <EmptyState
                  title="No projects yet"
                  description="Start with text, a script, a URL, or a document and generate a storyboard in one pass."
                  action={<Button href="/app/new">Create first project</Button>}
                />
              ) : (
                state.projects.map((project) => (
                  <Link key={project.id} href={`/app/projects/${project.id}/storyboard`} className="block">
                    <Card className="border border-transparent p-5 transition hover:border-primary/30">
                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{project.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <Badge>{project.goal}</Badge>
                            <Badge>{project.aspectRatio}</Badge>
                            <Badge>{project.language}</Badge>
                          </div>
                        </div>
                        <div className="text-right text-sm text-muted-foreground">
                          <p>{project.scenes.length} scenes</p>
                          <p className="mt-1">Updated {formatDate(project.updatedAt)}</p>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))
              )}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Render queue</p>
            <h2 className="mt-2 text-2xl font-semibold">Live pipeline</h2>
            <div className="mt-6 space-y-5">
              {renderResponses.length === 0 ? (
                <EmptyState title="Nothing rendering" description="Queue a project to see progress, ETA, and export status here." />
              ) : (
                renderResponses.map(({ job }) => (
                  <div key={job.id} className="rounded-3xl border bg-card p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold">{state.projects.find((project) => project.id === job.projectId)?.title}</p>
                        <p className="text-sm text-muted-foreground capitalize">{job.status}</p>
                      </div>
                      <Badge>{job.quality}</Badge>
                    </div>
                    <Progress className="mt-4" value={job.progress} />
                    <p className="mt-3 text-sm text-muted-foreground">{job.progress}% complete, ETA {formatRelativeMinutes(job.etaMinutes)}</p>
                  </div>
                ))
              )}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Credit overview</p>
            <h2 className="mt-2 text-2xl font-semibold">Usage this billing cycle</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-secondary p-5">
                <p className="text-sm text-muted-foreground">Remaining credits</p>
                <p className="mt-2 text-4xl font-semibold">{credits.remaining}</p>
              </div>
              {state.creditLedger.slice(0, 4).map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                  <div>
                    <p className="font-medium">{item.description}</p>
                    <p className="text-muted-foreground">{formatDate(item.createdAt)}</p>
                  </div>
                  <span className="font-semibold text-primary">-{item.amount}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Recommended templates</p>
            <h2 className="mt-2 text-2xl font-semibold">Formats with momentum</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {recommendedTemplates.map((template) => (
                <div key={template.id} className="rounded-3xl border bg-card p-5">
                  <div className={`h-24 rounded-2xl bg-gradient-to-br ${template.accent}`} />
                  <h3 className="mt-4 text-lg font-semibold">{template.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{template.previewLabel}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {template.bestFor.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </>
  );
}
