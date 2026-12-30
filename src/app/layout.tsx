import type { Metadata, Viewport } from "next";
import "./styles/original/normalize.css";
import "./styles/original/locomotive-scroll.css";
import "./styles/original/styleguide.css";
import "./styles/original/components.css";
import "./styles/original/style-new.css";
import { SiteChrome } from "@/components/site/SiteChrome";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Muhammad Akhdaan is an AI Engineer based in Klaten, Indonesia, building machine learning systems, AI products and modern web experiences.",
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  keywords: [
    "Muhammad Akhdaan",
    "Akhdaan",
    "AI Engineer",
    "machine learning",
    "artificial intelligence",
    "AI",
    "web developer",
    "portfolio",
    "Klaten",
    "Indonesia",
  ],
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.role}`,
    description:
      "AI Engineer based in Klaten, Indonesia. Selected AI and web projects, approach and contact.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description:
      "AI Engineer based in Klaten, Indonesia. Selected AI and web projects, approach and contact.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c1d20",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
