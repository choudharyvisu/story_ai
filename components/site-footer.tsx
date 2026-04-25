import Link from "next/link";

import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Build creator-grade videos from text, scripts, links, and ideas with fast storyboards, premium templates,
            faceless workflows, and export-ready renders.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
          <Link href="/pricing">Pricing</Link>
          <Link href="/help">Help</Link>
          <Link href="/login">Login</Link>
          <Link href="/signup">Create account</Link>
        </div>
      </div>
    </footer>
  );
}
