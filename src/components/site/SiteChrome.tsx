"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { activeProjects, categoryClass, featuredProjects, getProject, projects } from "@/lib/projects";
import { site } from "@/lib/site";

const HOME_WORDS: Array<{ text: string; className: string }> = [
  { text: "Hello", className: "home-active home-active-first" },
  { text: "Bonjour", className: "home-active" },
  { text: "स्वागत है", className: "home-active" },
  { text: "Ciao", className: "home-active" },
  { text: "Olá", className: "home-active" },
  { text: "おい", className: "home-active jap" },
  { text: "Hallå", className: "home-active" },
  { text: "Guten tag", className: "home-active" },
  { text: "Hallo", className: "home-active-last" },
];

const FIXED_NAV = [{ label: "Home", href: "/" }, ...site.nav];

function normalize(pathname: string) {
  const clean = (pathname || "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return clean || "/";
}

function mainIdFor(clean: string) {
  if (clean === "/") return "home";
  if (clean === "/work") return "work";
  if (clean.startsWith("/work/")) {
    const slug = decodeURIComponent(clean.slice("/work/".length));
    return getProject(slug) ? "work-single" : "error";
  }
  if (clean === "/about") return "about";
  if (clean === "/contact") return "contact";
  return "error";
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const rawPathname = usePathname();
  const pathname = rawPathname || "/";
  const startedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    import("@/lib/runtime/site-runtime")
      .then((runtime) => {
        if (cancelled) return;
        runtime.bindRouter({ push: (href) => router.push(href) });
        if (!startedRef.current) {
          startedRef.current = true;
          runtime.bootSite(pathname);
        } else {
          runtime.notifyPathname(pathname);
        }
      })
      .catch((error) => {
        console.error(error);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  const clean = normalize(pathname);
  const isHome = clean === "/";
  const isWork = clean === "/work";
  const project = clean.startsWith("/work/") ? getProject(decodeURIComponent(clean.slice("/work/".length))) : undefined;
  const isProject = Boolean(project);
  const showCursor = isHome || isWork || isProject;
  const cursorProjects = isHome ? featuredProjects : isWork ? activeProjects : [];

  return (
    <>
      <div className="no-scroll-overlay"></div>
      <div className="loading-container">
        <div className="loading-screen">
          <div className="rounded-div-wrap top">
            <div className="rounded-div"></div>
          </div>
          <div className="loading-words">
            {HOME_WORDS.map((word) => (
              <h2 key={word.text} className={word.className}>
                {word.text}
                <div className="dot"></div>
              </h2>
            ))}
            <h2>
              Home<div className="dot"></div>
            </h2>
            <h2>
              Work<div className="dot"></div>
            </h2>
            {projects.map((item) => (
              <h2 key={item.slug}>
                {item.title}
                <div className="dot"></div>
              </h2>
            ))}
            <h2>
              About<div className="dot"></div>
            </h2>
            <h2>
              Contact<div className="dot"></div>
            </h2>
            <h2>
              Success<div className="dot"></div>
            </h2>
            <h2>
              Archive<div className="dot"></div>
            </h2>
            <h2>
              Error<div className="dot"></div>
            </h2>
            <h2>
              Styleguide<div className="dot"></div>
            </h2>
          </div>
          <div className="rounded-div-wrap bottom">
            <div className="rounded-div"></div>
          </div>
        </div>
      </div>
      <main className="main" id={mainIdFor(clean)}>
        {showCursor ? (
          <>
            <div className="mouse-pos-list-image no-select">
              <div className="mouse-pos-list-image-bounce overlay">
                <div className="float-image-wrap">
                  {cursorProjects.map((item) => (
                    <li
                      key={item.slug}
                      className={`mouse-pos-list-image-inner ${categoryClass(item)} visible`}
                    >
                      <div
                        className="overlay overlay-image lazy"
                        style={{
                          backgroundColor: item.accent,
                          backgroundImage: `url(${item.cover})`,
                          backgroundPosition: "center center",
                          backgroundRepeat: "no-repeat",
                          backgroundSize: "contain",
                        }}
                      ></div>
                    </li>
                  ))}
                </div>
              </div>
            </div>
            <div className="mouse-pos-list-btn no-select"></div>
            <div className="mouse-pos-list-span no-select">
              <p>{isProject ? "Next case" : "View"}</p>
            </div>
          </>
        ) : null}
        <div className="btn btn-hamburger">
          <div className="btn-click magnetic" data-strength="50" data-strength-text="25">
            <div className="btn-fill"></div>
            <div className="btn-text">
              <div className="btn-bars"></div>
              <span className="btn-text-inner">Menu</span>
            </div>
          </div>
        </div>
        <div className="overlay fixed-nav-back"></div>
        <div className="fixed-nav theme-dark">
          <div className="fixed-nav-rounded-div">
            <div className="rounded-div-wrap">
              <div className="rounded-div"></div>
            </div>
          </div>
          <div className="fixed-nav-inner">
            <div className="row nav-row">
              <h5>Navigation</h5>
              <div className="stripe"></div>
              <ul className="links-wrap">
                {FIXED_NAV.map((item) => (
                  <li className="btn btn-link" key={item.href}>
                    <a href={item.href} className="btn-click magnetic" data-strength="24" data-strength-text="12">
                      <span className="btn-text">
                        <span className="btn-text-inner">{item.label}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="row social-row">
              <div className="stripe"></div>
              <div className="socials">
                <h5>Socials</h5>
                <ul>
                  {site.socials.map((social) => (
                    <li className="btn btn-link btn-link-external" key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-click magnetic"
                        data-strength="20"
                        data-strength-text="10"
                      >
                        <span className="btn-text">
                          <span className="btn-text-inner">{social.label}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="main-wrap" data-scroll-container="">
          {children}
        </div>
      </main>
    </>
  );
}
