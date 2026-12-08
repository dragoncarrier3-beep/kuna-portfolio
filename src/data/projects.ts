/**
 * Portfolio projects. Add, remove or reorder entries here.
 * `visual` picks the card artwork (see components/work/visuals.tsx).
 */
export type Category = "dating" | "live" | "betting" | "ai" | "web";

export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  meta: string;
  platforms: string;
  description: string;
  tags: string[];
  categories: Category[];
  links: ProjectLink[];
  visual: "zefy" | "kismat" | "wd" | "ravk" | "zunabet" | "spec";
  wide?: boolean;
  reverse?: boolean;
  gallery?: { src: string; caption: string }[];
};

export const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "dating", label: "Dating" },
  { id: "live", label: "Live & Social" },
  { id: "betting", label: "Betting" },
  { id: "ai", label: "AI" },
  { id: "web", label: "Web" },
];

export const projects: Project[] = [
  {
    id: "zefy",
    name: "Zefy",
    meta: "Dating · AI",
    platforms: "iOS · Android · Web",
    description:
      "International dating. Map-based discovery with “Teleport”, anonymous Blind Date chat, compatibility scoring, audio bios, voice & video calls and real-time translation of profiles and messages.",
    tags: ["Real-time translation", "Video calls", "Geo matching", "Moderation"],
    categories: ["dating", "ai"],
    visual: "zefy",
    links: [
      { label: "Website", href: "https://zefy.me/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/zefy-international-dating/id6749332383" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=me.zefy" },
    ],
  },
  {
    id: "kismat",
    name: "Kismat",
    meta: "Dating · Trust & Safety",
    platforms: "iOS · Android · Web",
    description:
      "Verified, intent-first dating built in the EU. Live selfie verification with anti-spoofing, AI photo moderation for nudity, weapons, drugs and AI-generated faces, and a GDPR-native backend.",
    tags: ["Liveness detection", "AI moderation", "Subscriptions", "GDPR / EU"],
    categories: ["dating", "ai"],
    visual: "kismat",
    links: [
      { label: "Website", href: "https://kismatdating.com/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/yux-safe-international-dating/id6757430183" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.nstar.match" },
    ],
  },
  {
    id: "wd",
    name: "WD Live",
    meta: "Live · Social audio · qk.live",
    platforms: "iOS · Android",
    description:
      "Voice rooms and live streaming for the Arab world. Low-latency 12-mic rooms, live video with guests, Room-vs-Room PK battles, a coins & gifting economy with cash-out, VIP tiers and full Arabic RTL.",
    tags: ["Real-time audio/video", "Virtual gifting", "Leaderboards", "RTL / i18n"],
    categories: ["live"],
    visual: "wd",
    links: [{ label: "Website", href: "https://qk.live/" }],
  },
  {
    id: "ravk",
    name: "RAVK",
    meta: "AI companion",
    platforms: "Web app",
    description:
      "A personal AI “Ravatar” that plans, debates ideas, drafts high-stakes emails and sends proactive briefings and reminders — a persistent, emotionally aware partner that remembers you.",
    tags: ["LLM chat", "Long-term memory", "Proactive agents", "PWA"],
    categories: ["ai", "web"],
    visual: "ravk",
    links: [{ label: "Website", href: "https://ravk.io/" }],
  },
  {
    id: "zunabet",
    name: "ZunaBet",
    meta: "05 · Betting · Casino & sportsbook",
    platforms: "Web",
    description:
      "A crypto-native casino and sportsbook: slots and live-casino lobby with provider filters, in-play betting across football, tennis, esports and more, a live match tracker with stats, a bet slip with combo multipliers and a bonus center.",
    tags: ["Live odds feed", "Match tracker", "Bet slip & combos", "Crypto payments", "Provider APIs"],
    categories: ["betting", "web"],
    visual: "zunabet",
    wide: true,
    links: [], // add { label: "Website", href: "https://..." } when the site is public
    gallery: [
      { src: "/assets/work/zunabet-sports.webp", caption: "Sportsbook home & bet slip" },
      { src: "/assets/work/zunabet-slots.webp", caption: "Casino slots with provider filters" },
      { src: "/assets/work/zunabet-tracker.webp", caption: "Live match tracker & stats" },
      { src: "/assets/work/zunabet-lobby.webp", caption: "Casino lobby" },
      { src: "/assets/work/zunabet-live.webp", caption: "In-play betting" },
    ],
  },
  {
    id: "spec",
    name: "SPEC Aviation",
    meta: "06 · More work · Web",
    platforms: "Web",
    description:
      "A premium private-jet charter site: aircraft and cabin specifications, empty-leg listings, a location map and WhatsApp chat for instant enquiries.",
    tags: ["Marketing site", "CMS", "Lead capture"],
    categories: ["web"],
    visual: "spec",
    wide: true,
    reverse: true,
    links: [],
    gallery: [
      { src: "/assets/work/spec-full.webp", caption: "Full homepage (scroll inside)" },
      { src: "/assets/work/spec-hero.webp", caption: "Hero & aircraft overview" },
      { src: "/assets/work/spec-specs.webp", caption: "Cabin specifications" },
    ],
  },
];
