import { ACTION_COSTS } from "@/lib/constants";
import type {
  CreditLedger,
  ExportAsset,
  Project,
  Scene,
  StudioState,
  Template,
  VoiceOption,
} from "@/lib/types";

const now = new Date("2026-04-25T10:00:00.000Z");

function iso(minutesOffset: number) {
  return new Date(now.getTime() + minutesOffset * 60_000).toISOString();
}

function buildScenes(seed: string[], projectId: string): Scene[] {
  return seed.map((line, index) => ({
    id: `${projectId}-scene-${index + 1}`,
    index,
    title: line,
    beat: `Beat ${index + 1}`,
    caption: line,
    voiceover: `${line}. Keep the pacing human and confident so the viewer stays with the story.`,
    visualPrompt: `Premium cinematic B-roll for "${line}" with creator-first composition, clean lighting, soft parallax, and editorial framing.`,
    durationSeconds: 5 + (index % 3),
    keywords: line
      .split(" ")
      .slice(0, 3)
      .map((word) => word.toLowerCase()),
    musicCue: index === 0 ? "Slow build with warm synth pulse" : "Light percussion undercurrent",
    visualType: index % 2 === 0 ? "stock" : "ai-image",
  }));
}

export const templateCatalog: Template[] = [
  {
    id: "template-shorts-surge",
    name: "Shorts Surge",
    category: "shorts",
    description: "Fast hooks, bold captions, quick punch-ins, and retention pacing tuned for vertical discovery.",
    duration: "15-45 sec",
    aspectRatio: "9:16",
    accent: "from-orange-400 via-rose-300 to-amber-200",
    bestFor: ["faceless channels", "daily uploads", "viral cuts"],
    previewLabel: "High-retention short form",
  },
  {
    id: "template-youtube-sage",
    name: "YouTube Sage",
    category: "youtube",
    description: "Longer structure with chapter pacing, elegant lower thirds, and calmer scene transitions.",
    duration: "3-10 min",
    aspectRatio: "16:9",
    accent: "from-sky-400 via-cyan-300 to-emerald-200",
    bestFor: ["faceless explainers", "education", "reviews"],
    previewLabel: "Long-form clarity",
  },
  {
    id: "template-ad-snap",
    name: "Ad Snap",
    category: "ads",
    description: "Conversion-focused visual rhythm designed for product and service promotions.",
    duration: "20-60 sec",
    aspectRatio: "1:1",
    accent: "from-fuchsia-400 via-rose-300 to-orange-200",
    bestFor: ["performance ads", "founder launches", "offers"],
    previewLabel: "Commercial intent",
  },
  {
    id: "template-explainer-lumen",
    name: "Explainer Lumen",
    category: "explainers",
    description: "Balanced graphics, knowledge pacing, and calm guidance for tutorial and explainer content.",
    duration: "45-120 sec",
    aspectRatio: "16:9",
    accent: "from-emerald-400 via-lime-300 to-amber-200",
    bestFor: ["product explainers", "classes", "how-to videos"],
    previewLabel: "Teaching-first motion",
  },
  {
    id: "template-motivation-flare",
    name: "Motivation Flare",
    category: "motivation",
    description: "Punchy text treatments, cinematic pauses, and emotionally driven beat structure.",
    duration: "30-90 sec",
    aspectRatio: "9:16",
    accent: "from-red-500 via-orange-400 to-yellow-300",
    bestFor: ["quotes", "mindset pages", "fitness creators"],
    previewLabel: "Emotional momentum",
  },
  {
    id: "template-story-satin",
    name: "Story Satin",
    category: "stories",
    description: "Narrative-led visual storytelling with soft transitions and editorial scene cards.",
    duration: "30-75 sec",
    aspectRatio: "9:16",
    accent: "from-violet-400 via-indigo-300 to-sky-200",
    bestFor: ["brand stories", "creator diaries", "launch recaps"],
    previewLabel: "Narrative polish",
  },
];

export const voiceCatalog: VoiceOption[] = [
  {
    id: "voice-aria",
    name: "Aria",
    language: "en-US",
    style: "warm",
    gender: "female",
    paceSample: "Natural pacing with subtle pauses",
    description: "Feels human, calm, and polished for creators who want trust quickly.",
  },
  {
    id: "voice-kabir",
    name: "Kabir",
    language: "hi-IN",
    style: "authoritative",
    gender: "male",
    paceSample: "Hindi delivery with strong emphasis",
    description: "Great for explainers, motivation, and Hindi-first YouTube channels.",
  },
  {
    id: "voice-jia",
    name: "Jia",
    language: "hinglish",
    style: "energetic",
    gender: "female",
    paceSample: "Fast creator-style cadence",
    description: "Perfect when the script needs modern creator energy without sounding robotic.",
  },
  {
    id: "voice-owen",
    name: "Owen",
    language: "en-GB",
    style: "cinematic",
    gender: "male",
    paceSample: "Measured cinematic narration",
    description: "Works well for premium faceless storytelling and launch films.",
  },
];

const initialLedger: CreditLedger[] = [
  {
    id: "ledger-1",
    action: "generate-project",
    amount: ACTION_COSTS["generate-project"],
    createdAt: iso(-540),
    description: "Generated storyboard for Weekly Fitness Myth Busting",
    projectId: "project-fitness",
  },
  {
    id: "ledger-2",
    action: "render-hd",
    amount: ACTION_COSTS["render-hd"],
    createdAt: iso(-500),
    description: "Rendered HD export for AI Marketing Angles",
    projectId: "project-marketing",
  },
];

const projects: Project[] = [
  {
    id: "project-marketing",
    title: "AI Marketing Angles That Still Feel Human",
    description: "A creator-facing explainer about turning bland copy into compelling short-form video hooks.",
    inputType: "url",
    goal: "educational",
    tone: "professional",
    language: "en-US",
    aspectRatio: "16:9",
    lengthSeconds: 120,
    status: "ready",
    facelessMode: true,
    sourceInput: "https://creatorgrowth.example.com/ai-marketing-angles",
    hook: "Most AI content fails because it sounds correct, not compelling.",
    retentionRewrite: "Lead with the tension, then reveal the repeatable process so viewers stay for the payoff.",
    visualStyle: "Editorial workspace shots with motion graphics overlays",
    captionStyle: "Bold top-left captions with soft highlight strokes",
    templateId: "template-explainer-lumen",
    voiceId: "voice-aria",
    musicSuggestion: "Focused electronic underscore with restrained percussion",
    thumbnailIdeas: [
      "Split-screen: bland script vs high-retention storyboard",
      "Laptop glow with title: AI hooks that finally convert",
    ],
    keywords: ["ai marketing", "retention", "creator workflow", "faceless video"],
    createdAt: iso(-640),
    updatedAt: iso(-520),
    lastRenderedAt: iso(-490),
    scenes: buildScenes(
      [
        "Most AI scripts sound polished but instantly forgettable",
        "Retention starts when the first line creates curiosity or tension",
        "Turn every paragraph into one clear visual promise",
        "Use pacing changes to reset attention every few seconds",
        "Close with one repeatable framework viewers can steal today",
      ],
      "project-marketing",
    ),
    versionHistory: [
      {
        id: "version-1",
        createdAt: iso(-625),
        label: "Initial generation",
        sceneCount: 5,
        notes: "Auto-built from article URL",
      },
      {
        id: "version-2",
        createdAt: iso(-520),
        label: "Retention tuned",
        sceneCount: 5,
        notes: "Adjusted hook and transitions for stronger first 15 seconds",
      },
    ],
  },
  {
    id: "project-fitness",
    title: "Weekly Fitness Myth Busting",
    description: "A faceless vertical short debunking common fat-loss myths for Hindi-speaking audiences.",
    inputType: "script",
    goal: "motivational",
    tone: "exciting",
    language: "hi-IN",
    aspectRatio: "9:16",
    lengthSeconds: 45,
    status: "rendering",
    facelessMode: true,
    sourceInput: "अगर आप रोज़ sweating कर रहे हैं, तो इसका मतलब ये नहीं कि fat loss हो रहा है...",
    hook: "Pasina proof nahi hota fat loss ka.",
    retentionRewrite: "Start with the myth, then break it with one sharp truth and a memorable final line.",
    visualStyle: "High-contrast gym motion with kinetic Hindi typography",
    captionStyle: "Stacked Hindi captions with amber emphasis bars",
    templateId: "template-motivation-flare",
    voiceId: "voice-kabir",
    musicSuggestion: "Energetic percussion with motivational rise",
    thumbnailIdeas: [
      "Bold Hindi text over blurred gym scene",
      "Scale icon with myth stamp crossing it out",
    ],
    keywords: ["fitness myths", "fat loss", "hindi short"],
    createdAt: iso(-580),
    updatedAt: iso(-180),
    scenes: buildScenes(
      [
        "Sweating is not the same as burning fat",
        "Your body loses water before it loses stored energy",
        "Food quality and consistency still matter more",
        "The right myth to kill can save months of frustration",
      ],
      "project-fitness",
    ),
    versionHistory: [
      {
        id: "version-3",
        createdAt: iso(-575),
        label: "Auto-generated draft",
        sceneCount: 4,
        notes: "Generated from pasted Hindi script",
      },
    ],
  },
];

const renderJobs = [
  {
    id: "render-1",
    projectId: "project-fitness",
    status: "rendering" as const,
    quality: "HD" as const,
    progress: 68,
    etaMinutes: 4,
    outputAspectRatio: "9:16" as const,
    startedAt: iso(-18),
  },
];

const exports: ExportAsset[] = [
  {
    id: "export-1",
    projectId: "project-marketing",
    label: "YouTube master",
    format: "MP4",
    resolution: "1080p",
    status: "ready",
    createdAt: iso(-490),
    downloadUrl: "/downloads/project-marketing-master.mp4",
  },
  {
    id: "export-2",
    projectId: "project-marketing",
    label: "Subtitle pack",
    format: "SRT",
    resolution: "720p",
    status: "ready",
    createdAt: iso(-488),
    downloadUrl: "/downloads/project-marketing-captions.srt",
  },
];

export function createSeedState(): StudioState {
  return {
    currentUser: {
      id: "user-1",
      name: "Kush Sharma",
      email: "kush@texttovideo.studio",
      avatarHue: "from-orange-500 to-rose-400",
      role: "admin",
      workspaceId: "workspace-1",
    },
    workspace: {
      id: "workspace-1",
      name: "Creator Ops Lab",
      plan: "Growth",
      seats: 8,
      usedSeats: 3,
    },
    projects,
    templates: templateCatalog,
    voices: voiceCatalog,
    renderJobs,
    exports,
    creditLedger: initialLedger,
    generationMoments: [
      "Your last 3 Shorts used 9:16 templates and outperformed long-form drafts by 22%.",
      "Creators switching to emotion-aware voice pacing saw stronger completion rates this week.",
      "Hindi faceless projects are trending in your workspace mix right now.",
    ],
  };
}
