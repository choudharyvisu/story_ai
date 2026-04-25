import { Sparkles } from "lucide-react";
import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-rose-400 to-amber-300 text-white shadow-glow">
        <Sparkles className="h-5 w-5" />
      </div>
      <div>
        <p className="font-display text-lg leading-none">Text-to-Video</p>
        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Studio</p>
      </div>
    </Link>
  );
}
