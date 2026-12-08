/**
 * Global site settings — edit here, everything else reads from this file.
 * Empty profile links are hidden automatically.
 */
export const site = {
  name: "Kuna",
  role: "AI Full-Stack Developer",
  domain: "kuna94.site",
  url: "https://www.kuna94.site",
  email: "fiftykversion94@gmail.com",
  phone: "+1 (205) 615-6540",
  phoneHref: "tel:+12056156540",
  availability: "Open to new projects · Remote, worldwide",
  links: {
    upwork: "", // e.g. "https://www.upwork.com/freelancers/~0123456789abcdef"
    github: "", // e.g. "https://github.com/yourname"
    linkedin: "", // e.g. "https://www.linkedin.com/in/yourname"
  },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "AI", href: "#ai" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

export const seo = {
  title: "Kuna — AI Full-Stack Developer for Dating, Live, Fitness & Betting Apps",
  description:
    "AI full-stack developer building dating, live streaming, fitness & wellness and betting apps — iOS, Android and web — with AI for matching, translation, verification and moderation.",
};
