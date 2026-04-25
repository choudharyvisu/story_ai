import { Mail, MessageCircleQuestion } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const faqs = [
  {
    question: "What input types are supported?",
    answer: "Text, full scripts, article URLs, and file-driven workflows are part of the new project wizard.",
  },
  {
    question: "Can I edit scene timing and captions?",
    answer: "Yes. Each scene includes editable caption, visual prompt, voiceover copy, beat notes, and timing.",
  },
  {
    question: "Does the app support version history?",
    answer: "Yes. Projects carry draft history and can branch through duplicate project flows for new creative variants.",
  },
  {
    question: "Will this connect to real AI providers later?",
    answer: "Yes. The codebase keeps generation, voice, media, and rendering behind replaceable service interfaces for later integrations.",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Help & FAQ"
        title="Answers for your first sessions in the studio"
        description="This build is designed to be intuitive, but we still keep the common product and workflow questions easy to scan."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-4">
          {faqs.map((item) => (
            <Card key={item.question} className="p-6">
              <h2 className="text-lg font-semibold">{item.question}</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
            </Card>
          ))}
        </div>
        <Card className="p-6">
          <div className="rounded-2xl bg-secondary p-3 text-primary w-fit">
            <MessageCircleQuestion className="h-5 w-5" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold">Need product help?</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Reach out if you want onboarding help, creator workflow recommendations, or pricing guidance for a team.
          </p>
          <Button className="mt-6 w-full" variant="secondary">
            <Mail className="mr-2 h-4 w-4" />
            support@texttovideo.studio
          </Button>
        </Card>
      </div>
    </div>
  );
}
