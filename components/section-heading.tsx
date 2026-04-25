import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Badge>{eyebrow}</Badge>
        <h2 className="mt-4 font-display text-3xl md:text-4xl">{title}</h2>
        <p className="mt-3 text-base text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
