export const site = {
  name: "Muhammad Akhdaan",
  shortName: "Akhdaan",
  initials: "MA",
  role: "AI Engineer",
  heroRoleLines: ["AI Engineer", "& Developer"],
  location: "Klaten",
  located: ["Located", "in", "Klaten"] as const,
  email: "makhdaan7@gmail.com",
  phone: "+62 877 5228 4753",
  phoneHref: "tel:+6287752284753",
  linkedin: "https://www.linkedin.com/in/makhdaan",
  github: "https://github.com/AkhdaanLogics",
  socials: [
    { label: "GitHub", href: "https://github.com/AkhdaanLogics" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/makhdaan" },
  ],
  year: "2026",
  timeZone: "Asia/Jakarta",
  city: "Klaten, Indonesia",
  intro:
    "Turning bold ideas into intelligent products. Machine learning, AI and modern web experiences, built with clarity, character and intent.",
  introLines: [
    "Turning bold ideas into",
    "intelligent products. Machine",
    "learning, AI and modern web.",
  ],
  introSide:
    "Machine learning, full-stack development and interaction — three disciplines with one point of view. I build intelligent products that feel as considered as they look.",
  aboutHeadline: ["Helping brands thrive", "in the AI era"],
  aboutIntro:
    "I help companies around the world with tailor-made AI and web solutions. With each project, I push my work to new horizons, always putting quality first.",
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function mailtoHref(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}
