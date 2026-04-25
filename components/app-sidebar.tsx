"use client";

import { Film, FolderKanban, HelpCircle, LayoutDashboard, Settings2, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/new", label: "New Project", icon: Sparkles },
  { href: "/app/projects/project-marketing/script", label: "Editor", icon: Film },
  { href: "/app/projects/project-marketing/history", label: "History", icon: FolderKanban },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/help", label: "Help", icon: HelpCircle },
];

export function AppSidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-72 border-r border-border/60 bg-background/70 px-5 py-6 lg:block">
      <Logo href="/app" />
      <nav className="mt-10 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground transition",
                active ? "bg-card text-foreground shadow-soft" : "hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-10 rounded-[28px] border bg-gradient-to-br from-orange-500/15 via-background to-emerald-500/10 p-5">
        <p className="text-sm font-semibold">Growth workspace</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Team-ready architecture, AI-ready service boundaries, and creator-first flows are already in the build.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <Settings2 className="h-3.5 w-3.5" />
          Future Supabase swap-in ready
        </div>
      </div>
    </aside>
  );
}
