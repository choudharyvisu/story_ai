import Link from "next/link";

import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#templates">Templates</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/help">FAQ</Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" href="/login">
            Log in
          </Button>
          <Button href="/signup">Start free</Button>
        </div>
      </div>
    </header>
  );
}
