/** Page copy that isn't a project. Edit freely. */

export const rotatingWords = ["social", "dating", "live", "fitness", "betting", "AI"];

export const heroChecks = ["Shipped on App Store", "Shipped on Google Play", "Real-time & AI in production"];

export const stats = [
  { value: 5, suffix: "+", label: "Live products — dating, live, AI & betting" },
  { value: 3, suffix: "", label: "Platforms — iOS, Android, Web" },
  { value: 100, suffix: "+", label: "Languages auto-translated in chat" },
  { value: 1, suffix: "", label: "Developer, end to end — design to store" },
];

export const liveProducts = [
  { name: "Zefy", note: "★ 4.5 App Store", icon: "/assets/apps/zefy/icon.webp", href: "https://zefy.me/" },
  { name: "Kismat", note: "iOS · Android", icon: "/assets/real/kismat/logo.webp", href: "https://kismatdating.com/" },
  { name: "WD Live", note: "Voice rooms", icon: "/assets/real/wd/icon.webp", href: "https://qk.live/" },
  { name: "RAVK", note: "AI partner", icon: "/assets/real/ravk/icon.webp", href: "https://ravk.io/" },
  { name: "ZunaBet", note: "Casino · Sportsbook", icon: "/assets/real/zunabet-mark.webp" },
  { name: "SPEC Aviation", note: "Jet charter", icon: "/assets/real/spec-logo.webp", contain: true },
];

export const marqueeBig = ["Dating Apps", "Live Streaming", "Voice Rooms", "Fitness & Wellness", "Sports Betting", "Crypto Casino", "AI Companions"];
export const marqueeSmall = ["Real-time translation", "Liveness verification", "AI moderation", "Video calls", "Gifting economies", "Live odds", "Subscriptions", "LLM agents"];

export const manifesto =
  "Most social apps lose their users in the first week. I build the parts that bring people back — instant matching, real-time conversations, live rooms that feel alive, and AI that keeps everyone safe.";

export const reasons = [
  { icon: "target", title: "Product-minded, not just code", text: "I think in onboarding, retention loops and monetization — the things that decide whether a social app survives." },
  { icon: "phoneDev", title: "Store-ready, end to end", text: "Design, backend, mobile, payments and App Store / Google Play review — one developer, one point of contact." },
  { icon: "shield", title: "Safety & scale built in", text: "Verification, moderation, real-time infrastructure and privacy from day one — what users and app stores judge you on." },
] as const;

export const services = [
  { icon: "heart", title: "Dating apps", text: "Swipe & match, geo discovery, chat, voice/video calls, verification, subscriptions and in-app purchases." },
  { icon: "mic", title: "Live & social audio", text: "Voice rooms, live streaming, gifting economies, leaderboards, stories, feeds and moderation tools." },
  { icon: "activity", title: "Fitness & wellness", text: "Workout and habit tracking, HealthKit / Health Connect and wearable sync, AI coaching and community challenges." },
  { icon: "trophy", title: "Betting & casino", text: "Sportsbooks with live odds, bet slips and trackers, casino lobbies, crypto wallets and bonus systems." },
  { icon: "sparkles", title: "AI features & agents", text: "LLM chat and companions, RAG, recommendations, translation, moderation and computer-vision checks." },
  { icon: "layers", title: "Full-stack & launch", text: "Web + mobile apps, scalable APIs, admin dashboards, payments, store submission and post-launch support." },
] as const;

export const aiFeatures = [
  { title: "Real-time translation in chat", app: "ZEFY" },
  { title: "Compatibility & match scoring", app: "ZEFY" },
  { title: "Live selfie & liveness verification", app: "KISMAT" },
  { title: "Image moderation & AI-face detection", app: "KISMAT" },
  { title: "LLM companion with memory & briefings", app: "RAVK" },
];

export const stack = [
  { group: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
  { group: "Web", items: ["Next.js", "React", "TypeScript", "Tailwind"] },
  { group: "Backend", items: ["Node.js", "Python", "PostgreSQL", "Redis", "Firebase"] },
  { group: "Real-time", items: ["WebSockets", "WebRTC", "Agora / LiveKit"] },
  { group: "AI", items: ["OpenAI", "Claude", "LangChain · RAG", "Vision & moderation"], dark: true },
];

export const steps = [
  { title: "Discover", text: "Goals, users and the core loop. Clear scope, timeline and fixed milestones." },
  { title: "Design", text: "Flows and UI for onboarding, matching, chat and payments — approved before code." },
  { title: "Build", text: "Weekly demos and test builds on TestFlight and Play Console. Progress you can tap." },
  { title: "Launch & scale", text: "Store submission, analytics, monitoring and iteration once real users arrive." },
];

export const faq = [
  { q: "Can you take over an existing app?", a: "Yes. I start with a code and infrastructure audit, fix what’s urgent, then ship new features on a clear roadmap." },
  { q: "Do you build both iOS and Android?", a: "Yes. Usually one shared codebase (React Native or Flutter) for both stores, with native Swift / Kotlin modules where it matters — calls, live audio, camera and payments. The web app and admin dashboard run on the same backend." },
  { q: "Can you add AI to my app?", a: "Yes — translation, match scoring, photo and chat moderation, selfie verification, recommendations and LLM chat or agents. I start with the AI feature that moves your key metric, not the one that sounds best in a pitch." },
  { q: "How do you price projects?", a: "Fixed-price milestones for a well-scoped MVP, or hourly for ongoing work and long-term support. You get a written scope, timeline and cost before any code is written." },
  { q: "Will I own the code?", a: "Yes, 100%. Code, designs and accounts are yours — repositories, App Store Connect, Google Play Console and cloud services are set up under your company." },
  { q: "Do you work with betting and casino projects?", a: "Yes — sportsbooks, casino lobbies, odds and game-provider integrations, crypto wallets and bonus engines. Licensing and compliance stay with the operator; I build to the requirements of your jurisdiction." },
];
