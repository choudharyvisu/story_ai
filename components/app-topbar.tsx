"use client";

import { Bell, Sparkles } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStudio } from "@/lib/studio-context";
import { initials } from "@/lib/utils";

export function AppTopbar({ title, subtitle }: { title: string; subtitle: string }) {
  const { state, credits, toast, clearToast } = useStudio();

  return (
    <header className="border-b border-border/60 bg-background/80 px-6 py-5 backdrop-blur-xl">
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">{subtitle}</p>
          <h1 className="mt-2 font-display text-3xl">{title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>{credits.remaining} credits left</Badge>
          <Button variant="secondary" href="/app/new">
            <Sparkles className="mr-2 h-4 w-4" />
            Quick create
          </Button>
          <Button variant="ghost" className="h-11 w-11 rounded-full p-0">
            <Bell className="h-5 w-5" />
          </Button>
          <ThemeToggle />
          <div className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${state.currentUser.avatarHue} text-sm font-semibold text-white`}>
            {initials(state.currentUser.name)}
          </div>
        </div>
      </div>
      {toast ? (
        <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm">
          <span>{toast}</span>
          <button className="font-semibold text-primary" onClick={clearToast}>
            Dismiss
          </button>
        </div>
      ) : null}
    </header>
  );
}
