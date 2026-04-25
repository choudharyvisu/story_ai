export const INPUT_TYPES = ["text", "script", "url", "file"] as const;
export const PROJECT_GOALS = [
  "story",
  "short",
  "ad",
  "explainer",
  "educational",
  "motivational",
] as const;
export const TONES = [
  "professional",
  "emotional",
  "exciting",
  "cinematic",
  "casual",
] as const;
export const LANGUAGES = ["en-US", "hi-IN", "en-GB", "hinglish"] as const;
export const ASPECT_RATIOS = ["9:16", "16:9", "1:1"] as const;
export const RENDER_STATUSES = [
  "draft",
  "queued",
  "rendering",
  "completed",
  "failed",
] as const;
export const EXPORT_STATUSES = ["pending", "ready", "published"] as const;
export const TEMPLATE_CATEGORIES = [
  "shorts",
  "reels",
  "tiktok",
  "youtube",
  "ads",
  "explainers",
  "stories",
  "motivation",
] as const;
export const VOICE_STYLES = [
  "warm",
  "energetic",
  "cinematic",
  "calm",
  "authoritative",
] as const;
export const USER_ROLES = ["creator", "admin"] as const;
export const CREDIT_ACTIONS = [
  "generate-project",
  "regenerate-storyboard",
  "voice-sync",
  "render-hd",
  "export",
] as const;

export const ACTION_COSTS = {
  "generate-project": 12,
  "regenerate-storyboard": 6,
  "voice-sync": 4,
  "render-hd": 18,
  export: 3,
} as const;
