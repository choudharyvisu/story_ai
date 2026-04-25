import { Check, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Starter",
    price: "$24/mo",
    credits: "120 credits",
    items: ["Text, script, URL, file inputs", "HD exports", "Short-form templates", "Single workspace"],
  },
  {
    name: "Growth",
    price: "$79/mo",
    credits: "420 credits",
    items: ["Priority render queue", "Hindi + English premium voices", "Version history", "Admin-ready workspace"],
  },
  {
    name: "Scale",
    price: "$199/mo",
    credits: "1200 credits",
    items: ["Custom template libraries", "Dedicated queue lane", "Advanced analytics", "Future team collaboration"],
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <SectionHeading
        eyebrow="Pricing"
        title="Use credits where value is created"
        description="Generation, renders, and premium export actions pull from the same clear credit system so costs stay predictable."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <Card key={plan.name} className={`p-6 ${index === 1 ? "border-primary/40 shadow-glow" : ""}`}>
            {index === 1 ? <Badge>Most popular</Badge> : null}
            <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted-foreground">{plan.name}</p>
            <h2 className="mt-3 font-display text-5xl">{plan.price}</h2>
            <p className="mt-3 text-base text-muted-foreground">{plan.credits}</p>
            <div className="mt-6 space-y-3 text-sm">
              {plan.items.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <Check className="h-4 w-4 text-primary" />
                  {item}
                </div>
              ))}
            </div>
            <Button href="/signup" className="mt-8 w-full">
              <Sparkles className="mr-2 h-4 w-4" />
              Choose {plan.name}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
