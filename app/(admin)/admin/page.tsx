"use client";

import { AppTopbar } from "@/components/app-topbar";
import { MetricCard } from "@/components/metric-card";
import { Card } from "@/components/ui/card";
import { useStudio } from "@/lib/studio-context";
import { formatDate } from "@/lib/utils";
import { CreditCard, LayoutTemplate, Shield, Timer } from "lucide-react";

export default function AdminPage() {
  const { state, adminOverview, renderResponses } = useStudio();

  return (
    <>
      <AppTopbar title="Admin panel" subtitle="Internal operations" />
      <div className="space-y-8 p-6">
        <section className="grid gap-5 xl:grid-cols-4">
          <MetricCard label="Active users" value={String(adminOverview.activeUsers)} hint="Workspace seats currently in use" icon={<Shield className="h-5 w-5" />} />
          <MetricCard label="Pending renders" value={String(adminOverview.pendingRenders)} hint="Jobs still moving through the queue" icon={<Timer className="h-5 w-5" />} />
          <MetricCard label="Credits consumed" value={String(adminOverview.creditsConsumed)} hint="This billing cycle" icon={<CreditCard className="h-5 w-5" />} />
          <MetricCard label="Templates" value={String(adminOverview.templateCount)} hint="Available design packs" icon={<LayoutTemplate className="h-5 w-5" />} />
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Users</p>
            <h2 className="mt-2 text-2xl font-semibold">Workspace members</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-[28px] border bg-card p-5">
                <p className="font-semibold">{state.currentUser.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{state.currentUser.email}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">{state.currentUser.role}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Renders</p>
            <h2 className="mt-2 text-2xl font-semibold">Queue visibility</h2>
            <div className="mt-6 space-y-4">
              {renderResponses.map(({ job }) => (
                <div key={job.id} className="rounded-[28px] border bg-card p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{state.projects.find((project) => project.id === job.projectId)?.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground capitalize">{job.status}</p>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      <p>{job.progress}%</p>
                      <p>{job.startedAt ? formatDate(job.startedAt) : "Queued now"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Credits ledger</p>
            <h2 className="mt-2 text-2xl font-semibold">Latest usage</h2>
            <div className="mt-6 space-y-4">
              {state.creditLedger.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-center justify-between gap-4 rounded-[28px] border bg-card p-4">
                  <div>
                    <p className="font-medium">{entry.description}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{formatDate(entry.createdAt)}</p>
                  </div>
                  <span className="font-semibold text-primary">-{entry.amount}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Templates and voices</p>
            <h2 className="mt-2 text-2xl font-semibold">Inventory overview</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {state.templates.slice(0, 4).map((template) => (
                <div key={template.id} className="rounded-[28px] border bg-card p-4">
                  <p className="font-semibold">{template.name}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{template.category}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>
    </>
  );
}
