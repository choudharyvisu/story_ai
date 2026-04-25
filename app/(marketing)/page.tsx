"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Film, Languages, PlayCircle, WandSparkles } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { templateCatalog } from "@/lib/mock-data";

const steps = [
  "Drop in text, a script, a link, or a file",
  "Let AI turn it into hooks, scenes, visuals, captions, and voiceover",
  "Edit scene-by-scene and render in creator-ready formats",
];

const features = [
  {
    title: "From raw idea to storyboard",
    description: "Auto-hooks, retention rewrites, scene splits, captions, thumbnail ideas, and template recommendations.",
    icon: WandSparkles,
  },
  {
    title: "Built for creator workflows",
    description: "Shorts, Reels, TikToks, YouTube, explainers, stories, ads, and faceless channel production.",
    icon: Film,
  },
  {
    title: "Voice and language flexibility",
    description: "English, Hindi, Hinglish-ready voice suggestions with human-like pacing and multilingual story structure.",
    icon: Languages,
  },
];

const useCases = [
  "Faceless YouTube channels publishing fast vertical and long-form videos",
  "Marketers turning blogs and landing page copy into ad creatives and explainers",
  "Educators converting lessons into multilingual, easy-to-follow visual stories",
  "Founders and agencies creating launch videos without spending hours editing",
];

const pricing = [
  {
    name: "Starter",
    price: "$24",
    description: "For solo creators testing fast workflows.",
    perks: ["120 monthly credits", "HD exports", "4 brand templates", "Subtitle packs"],
  },
  {
    name: "Growth",
    price: "$79",
    description: "For serious creators and marketers shipping weekly.",
    perks: ["420 monthly credits", "Priority render queue", "Team workspace ready", "Premium voices"],
  },
  {
    name: "Scale",
    price: "$199",
    description: "For agencies, studios, and multi-brand teams.",
    perks: ["1200 monthly credits", "Admin controls", "Custom template libraries", "Priority support"],
  },
];

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "Faceless YouTube Operator",
    quote: "What used to take me half a day now takes one focused coffee break. The storyboard editor feels like an actual product, not a toy.",
  },
  {
    name: "Emily Porter",
    role: "Growth Marketer",
    quote: "We paste a blog post, tighten the hook, and send ads to the render queue. It feels built for speed and conversion.",
  },
  {
    name: "Ritika Saini",
    role: "Course Creator",
    quote: "Hindi voice suggestions and smart caption styling made this instantly useful for my audience.",
  },
];

const faq = [
  {
    question: "Is this only for short-form content?",
    answer: "No. The workflow supports short vertical content and longer YouTube or explainer formats, with ratio-aware templates and pacing.",
  },
  {
    question: "Can I build faceless videos?",
    answer: "Yes. Faceless mode is a first-class flow with stock media, AI-image prompts, caption-led storytelling, and voiceover support.",
  },
  {
    question: "Do I need editing skills?",
    answer: "Not to get started. The product creates the structure automatically, then gives you scene-level controls only where they matter.",
  },
];

export default function LandingPage() {
  return (
    <div className="pb-20">
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <Badge>Premium creator workflow</Badge>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-tight md:text-6xl">
            Turn text, scripts, blogs, and raw ideas into publish-ready videos in minutes.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Text-to-Video Studio helps creators, marketers, educators, and faceless channel owners go from blank page
            to storyboard to final render with minimal editing friction.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/signup">
              Start building videos
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/app" variant="secondary">
              Explore the studio
            </Button>
          </div>
          <div className="mt-10 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            {steps.map((step) => (
              <div key={step} className="rounded-2xl border bg-card/70 px-4 py-4">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <p className="mt-3">{step}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Card className="overflow-hidden border-white/50 bg-gradient-to-br from-card via-card to-secondary p-6">
            <div className="grid-fade rounded-[28px] border bg-background/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">AI storyboard engine</p>
                  <h2 className="mt-2 text-2xl font-semibold">Campaign launch in 7 scenes</h2>
                </div>
                <div className="rounded-full bg-primary/10 p-3 text-primary">
                  <PlayCircle className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {["Hook", "Scenes", "Voiceover", "Captions"].map((item, index) => (
                  <div key={item} className="rounded-3xl border bg-card p-4 shadow-soft">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Layer {index + 1}</p>
                    <p className="mt-3 text-base font-semibold">{item}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {index === 0 && "Lead with the pain point, then reveal the faster path."}
                      {index === 1 && "Scene-by-scene beats with timing, keywords, and visual prompts."}
                      {index === 2 && "Emotion-aware voice style suggestions for Hindi and English."}
                      {index === 3 && "Smart caption styling adapted for social formats and explainers."}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="How It Works"
          title="A clean workflow that keeps creators moving"
          description="The product focuses on high-value decisions, not endless timeline micromanagement."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.08 }}
              >
                <Card className="h-full p-6">
                  <div className="rounded-2xl bg-secondary p-3 text-primary w-fit">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="templates" className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Templates"
          title="Formats designed for the way creators actually publish"
          description="Every template is tuned for pacing, layout, and caption rhythm across different destinations."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {templateCatalog.map((template) => (
            <Card key={template.id} className="overflow-hidden p-0">
              <div className={`h-28 bg-gradient-to-br ${template.accent}`} />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{template.name}</h3>
                  <Badge>{template.aspectRatio}</Badge>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{template.description}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted-foreground">{template.previewLabel}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Use Cases"
          title="Built for speed across creator and commercial teams"
          description="The same workflow adapts to faceless channels, ad teams, educators, and founder-led marketing."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {useCases.map((item) => (
            <Card key={item} className="p-6">
              <p className="text-lg font-medium">{item}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Pricing"
          title="Credit-based plans that scale with output"
          description="Start lean, then grow into heavier render volume and team visibility as the channel expands."
          action={<Button href="/pricing">See full pricing</Button>}
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <Card key={plan.name} className="p-6">
              <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">{plan.name}</p>
              <p className="mt-4 font-display text-5xl">{plan.price}</p>
              <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 space-y-3 text-sm">
                {plan.perks.map((perk) => (
                  <div key={perk} className="flex items-center gap-3">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    {perk}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="Loved By Creators"
          title="The experience feels fast because the workflow is opinionated"
          description="Creators do not need more controls. They need the right controls in the right order."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-6">
              <p className="text-base leading-7">“{testimonial.quote}”</p>
              <p className="mt-6 font-semibold">{testimonial.name}</p>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions founders, creators, and operators ask before switching"
          description="The first version is mock-powered behind the scenes, but the user experience is fully shaped like a real product."
        />
        <div className="mt-10 space-y-4">
          {faq.map((item) => (
            <Card key={item.question} className="p-6">
              <h3 className="text-lg font-semibold">{item.question}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-8">
        <Card className="overflow-hidden bg-gradient-to-br from-orange-500/15 via-card to-emerald-400/10 p-10 md:p-14">
          <Badge>Final CTA</Badge>
          <h2 className="mt-5 max-w-3xl font-display text-4xl md:text-5xl">
            Create faster videos without settling for a toy editor.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            Start with storyboards, captions, voice suggestions, and render-ready scenes that already feel like a
            commercial product.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/signup">Start free</Button>
            <Button href="/app" variant="secondary">
              View product demo
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
