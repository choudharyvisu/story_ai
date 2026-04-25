"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const tabs = [
  { slug: "script", label: "Script" },
  { slug: "storyboard", label: "Storyboard" },
  { slug: "media", label: "Media" },
  { slug: "voice", label: "Voice" },
  { slug: "render", label: "Render" },
  { slug: "history", label: "History" },
];

export function ProjectTabs({ projectId }: { projectId: string }) {
  const pathname = usePathname();
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const href = `/app/projects/${projectId}/${tab.slug}`;
        const active = pathname === href;
        return (
          <Link
            key={tab.slug}
            href={href}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              active ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-card",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
