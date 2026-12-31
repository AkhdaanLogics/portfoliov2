export type ProjectCategory = "AI" | "Web" | "Tools";

export type Project = {
  slug: string;
  title: string;
  year: string;
  type: string;
  services: string;
  categories: ProjectCategory[];
  summary: string;
  intro: string;
  credits: string;
  cover: string;
  gallery: [string, string];
  accent: string;
  featured?: boolean;
  archived?: boolean;
};

type ProjectSeed = Omit<Project, "summary" | "intro" | "credits" | "accent"> & {
  summary?: string;
  intro?: string;
  credits?: string;
};

const ACCENTS = [
  "#C0CAC9",
  "#D8D3CB",
  "#CFD6CE",
  "#D9D2CA",
  "#C8CDD4",
  "#D6D0C4",
  "#CBD2D6",
  "#D4CBC6",
];

const seeds: ProjectSeed[] = [
  {
    slug: "vangrove",
    title: "Vangrove",
    year: "2026",
    type: "AI Agriculture Platform",
    services: "AI Engineering",
    categories: ["AI", "Web"],
    cover: "/media/project-vangrove-1.png",
    gallery: [
      "/media/project-vangrove-2.png",
      "/media/project-vangrove-3.png",
    ],
    featured: true,
    credits: "AI Engineer: Akhdaan",
    summary:
      "AI-powered smart agriculture platform integrating Computer Vision, Machine Learning, and GIS for early plant disease detection and agricultural monitoring.",
    intro:
      "Vangrove is an AI-powered smart agriculture platform that combines Computer Vision, Machine Learning and Geographic Information Systems to support early plant disease detection and agricultural monitoring. As AI Engineer, I contributed to image-classification-based plant disease detection, built and integrated FastAPI AI services into the web ecosystem, and prepared Docker and Railway deployments with Python, TensorFlow and the Gemini API alongside Data Scientists and Full-Stack Developers.",
  },
  {
    slug: "kerjainmas",
    title: "KerjainMas",
    year: "2026",
    type: "Web Platform",
    services: "Full-Stack Development",
    categories: ["Web"],
    cover: "/media/project-kerjainmas-1.png",
    gallery: [
      "/media/project-kerjainmas-2.png",
      "/media/project-kerjainmas-3.png",
    ],
    featured: true,
    summary:
      "Task-jockey and document checking platform with queue tracking, admin operations, voucher system, and real-time status updates.",
    intro:
      "KerjainMas is a production-ready academic service platform built to handle two core workflows in one system: an order flow for assignment support with queue management and jockey assignment, and a checks flow for AI/plagiarism document checks with payment validation and admin review. Built with Next.js 16, Supabase and TypeScript, it stays free-tier friendly without compromising architecture.",
  },
  {
    slug: "intelektro",
    title: "Intelektro",
    year: "2026",
    type: "AI Chatbot",
    services: "AI Engineering",
    categories: ["AI", "Web"],
    cover: "/media/project-intelektro-1.png",
    gallery: [
      "/media/project-intelektro-2.png",
      "/media/project-intelektro-3.png",
    ],
    featured: true,
    summary:
      "AI chatbot focused on contextual conversations, user profile management, and interactive experiences with location data and captcha security.",
    intro:
      "Intelektro is an AI chatbot that helps users get fast, personalized answers with location data and a consistent conversation flow. It pairs Firebase authentication with Groq-powered inference, CountryStateCity context and Cloudflare Turnstile protection, while keeping onboarding light and responses on-topic.",
  },
  {
    slug: "scrap-aja",
    title: "Scrap Aja",
    year: "2026",
    type: "Browser Tool",
    services: "Web Development",
    categories: ["Web", "Tools"],
    cover: "/media/project-scrap-aja-1.png",
    gallery: [
      "/media/project-scrap-aja-2.png",
      "/media/project-scrap-aja-1.png",
    ],
    summary:
      "Lightweight, browser-based scraping to summarize page structure, meta, headings, links, and text previews.",
    intro:
      "Scrap Aja is a no-backend scraping app that runs entirely in the browser. Paste a single URL or a whole list and get a concise summary of meta, heading structure, key links and text previews — powered by Playwright with no server required.",
  },
  {
    slug: "amikom-tools",
    title: "AMIKOM Tools",
    year: "2026",
    type: "Web App",
    services: "Web App Development",
    categories: ["Web", "Tools"],
    cover: "/media/project-amikom-tools-1.png",
    gallery: [
      "/media/project-amikom-tools-2.png",
      "/media/project-amikom-tools-3.png",
    ],
    featured: true,
    summary:
      "Free student platform with various tools to support academic productivity including GPA calculator, QR generator, and more.",
    intro:
      "AMIKOM Tools is a free platform built to help students manage their academic needs in one place — a real-time GPA calculator, QR code generator, report templates, question bank, lecturer info and a PDF merger. Calculations run client-side, so data stays private in the browser.",
  },
  {
    slug: "trackgold",
    title: "Gold Tracker & Predictor",
    year: "2026",
    type: "AI Web App",
    services: "AI & Machine Learning",
    categories: ["AI", "Web"],
    cover: "/media/project-trackgold-1.png",
    gallery: [
      "/media/project-trackgold-2.png",
      "/media/project-trackgold-1.png",
    ],
    featured: true,
    summary:
      "Real-time gold price tracking and AI-powered price prediction using machine learning models.",
    intro:
      "A comprehensive web application for real-time gold price tracking and AI-powered price predictions. Live prices update every minute, while machine learning models built with TensorFlow and Scikit-learn forecast future trends, backed by historical charts, smart alerts and portfolio tools.",
  },
  {
    slug: "balitrips",
    title: "Bali Trips",
    year: "2025",
    type: "Travel Platform",
    services: "Frontend Development",
    categories: ["Web"],
    cover: "/media/project-balitrips-1.png",
    gallery: [
      "/media/project-balitrips-2.png",
      "/media/project-balitrips-3.png",
    ],
    summary:
      "Modern travel booking platform showcasing Bali destinations with interactive UI, booking management, and seamless user experience.",
    intro:
      "A frontend travel booking platform for Bali tour packages, with a destination catalog, smart filtering, cart and multi-step checkout. Every detail — from the Explore the Magic of Bali hero to dynamic pricing — is built for a smooth, visual browsing experience.",
  },
  {
    slug: "mynotetify",
    title: "My Notetify",
    year: "2025",
    type: "Web App",
    services: "Frontend Development",
    categories: ["Web", "Tools"],
    cover: "/media/project-mynotetify-1.png",
    gallery: [
      "/media/project-mynotetify-2.png",
      "/media/project-mynotetify-1.png",
    ],
    summary:
      "A creative web app that transforms your top Spotify songs into beautiful note-style receipts with a unique visual design.",
    intro:
      "My Notetify connects to your Spotify account and turns your top songs into elegant, shareable receipts. Pick a time range, see your most-played tracks with album art, and get a nostalgic music-store receipt ready for social media.",
  },
  {
    slug: "sulaptugas",
    title: "Sulap Tugas",
    year: "2025",
    type: "Landing Page",
    services: "Web Design",
    categories: ["Web"],
    cover: "/media/project-sulaptugas-1.png",
    gallery: [
      "/media/project-sulaptugas-2.png",
      "/media/project-sulaptugas-3.png",
    ],
    summary:
      "A modern landing page for assignment assistance services with clean design and user-friendly interface.",
    intro:
      "SulapTugas is a clean, conversion-focused landing page for an assignment assistance service. It presents services, pricing packages, testimonials and FAQs with a straightforward flow that guides students from interest to inquiry.",
  },
];

export const projects: Project[] = seeds.map((project, index) => ({
  ...project,
  accent: ACCENTS[index % ACCENTS.length],
  summary:
    project.summary ??
    `A ${project.categories.join(" & ").toLowerCase()} project with a clear point of view and room for the work to breathe.`,
  intro:
    project.intro ??
    `A study in clarity and character. The project brings together a considered typographic system, confident imagery and a small set of interactions that make the experience feel lived-in rather than over-designed.`,
  credits: project.credits ?? "Design & development: Akhdaan",
}));

export const activeProjects = projects.filter((project) => !project.archived);
export const archivedProjects = projects.filter((project) => project.archived);
export const featuredProjects = activeProjects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = activeProjects.findIndex((project) => project.slug === slug);
  if (index === -1) return activeProjects[0];
  return activeProjects[(index + 1) % activeProjects.length];
}

export function countByCategory(category: ProjectCategory) {
  return activeProjects.filter((project) => project.categories.includes(category)).length;
}

export function categoryClass(project: Project) {
  return project.categories.map((category) => category.toLowerCase()).join(" ");
}
