import { gsap, ScrollTrigger } from "@/lib/gsap";
import LocomotiveScroll from "@/vendor/locomotive-scroll.min.js";
import { projects } from "@/lib/projects";
import { mailtoHref } from "@/lib/site";

type Cleanup = () => void;

type RouterLike = {
  push: (href: string) => void;
};

type Loco = InstanceType<typeof LocomotiveScroll>;

const HOME_WORDS = [
  "Hello",
  "Bonjour",
  "स्वागत है",
  "Ciao",
  "Olá",
  "おい",
  "Hallå",
  "Guten tag",
  "Hallo",
];

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector(selector) as T | null;

const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll(selector)) as T[];

let router: RouterLike | null = null;
let booted = false;
let busy = false;
let pendingNav = false;
let skipEnter = false;
let currentPath = "";
let scroll: Loco | null = null;
let refreshBound = false;
let scrollResizeCleanup: Cleanup | null = null;
let pageCleanups: Cleanup[] = [];

let cursorTween: gsap.core.Tween | null = null;
let cursorCleanup: Cleanup | null = null;

const MAGNET_BOUND = new WeakSet<Element>();
const HOVER_BOUND = new WeakSet<Element>();

function normalizePath(pathname: string) {
  const clean = (pathname || "/").split(/[?#]/)[0].replace(/\/+$/, "");
  return clean || "/";
}

function routeFor(pathname: string): { id: string; word: string } {
  const clean = normalizePath(pathname);
  if (clean === "/") return { id: "home", word: "Home" };
  if (clean === "/work") return { id: "work", word: "Work" };
  if (clean.startsWith("/work/")) {
    const slug = decodeURIComponent(clean.slice("/work/".length));
    const project = projects.find((item) => item.slug === slug);
    if (project) return { id: "work-single", word: project.title };
    return { id: "error", word: "Error" };
  }
  if (clean === "/about") return { id: "about", word: "About" };
  if (clean === "/contact") return { id: "contact", word: "Contact" };
  return { id: "error", word: "Error" };
}

export function routeIdFor(pathname: string) {
  return routeFor(pathname).id;
}

export { HOME_WORDS };

/* ------------------------------------------------------------------ */
/* Bootstrapping                                                       */
/* ------------------------------------------------------------------ */

export function bindRouter(nextRouter: RouterLike) {
  router = nextRouter;
}

export function bootSite(pathname: string) {
  if (booted) return;
  booted = true;
  currentPath = normalizePath(pathname);
  bindGlobalEvents();
  setVh();
  applyTouchClass();
  startCursorLoop();
  updateActiveNav(currentPath);
  initSmoothScroll();
  initScript();
  initCookieViews();
  setLoadingWord(routeFor(currentPath).word);
  gsap.set("html", { cursor: "wait" });
  if (routeFor(currentPath).id === "home") {
    initLoaderHome();
  } else {
    initLoader();
  }
}

export function notifyPathname(pathname: string) {
  if (!booted) return;
  const next = normalizePath(pathname);
  if (next === currentPath) return;
  currentPath = next;
  afterEnter();
}

function afterEnter() {
  pendingNav = false;
  busy = true;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  destroySmoothScroll();
  resetPageState();
  initSmoothScroll();
  initScript();
  initCookieViews();
  window.scrollTo(0, 0);
  updateActiveNav(currentPath);
  setLoadingWord(routeFor(currentPath).word);
  if (skipEnter) {
    skipEnter = false;
    scroll?.update();
    ScrollTrigger.refresh();
    scroll?.start();
    busy = false;
    return;
  }
  playPageTransitionOut();
  busy = false;
}

function navigate(href: string) {
  if (!booted || busy) return;
  const targetPath = normalizePath(href);
  const current = normalizePath(window.location.pathname + window.location.search + window.location.hash);
  const target = targetPath + (href.includes("#") ? `#${href.split("#")[1]}` : "");
  closeMenu();
  if (current === target || (targetPath === currentPath && !href.includes("#"))) return;
  if (!router) return;

  busy = true;
  pendingNav = true;
  resetHomeWordStyles();
  setLoadingWord(routeFor(targetPath).word);

  if (routeFor(targetPath).id === "home") {
    skipEnter = true;
    resetCursorState();
    router.push(target);
    window.setTimeout(() => {
      if (pendingNav) {
        pendingNav = false;
        busy = false;
        skipEnter = false;
      }
    }, 6000);
    return;
  }

  skipEnter = false;
  playPageTransitionIn(() => {
    router?.push(target);
  });
  window.setTimeout(() => {
    if (pendingNav) {
      pendingNav = false;
      busy = false;
      skipEnter = false;
    }
  }, 6000);
}

/* ------------------------------------------------------------------ */
/* Global events                                                       */
/* ------------------------------------------------------------------ */

function bindGlobalEvents() {
  document.addEventListener("click", (event) => {
    const target = event.target as Element | null;
    if (!target) return;

    const toggle = target.closest(".btn-hamburger, .btn-menu");
    if (toggle) {
      toggleMenu();
      return;
    }
    if (target.closest(".fixed-nav-back")) {
      closeMenu();
      return;
    }

    const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
    if (!anchor) return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;

    const rawHref = anchor.getAttribute("href");
    if (!rawHref) return;
    if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

    let url: URL;
    try {
      url = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) {
      return;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return;

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && $("main")?.classList.contains("nav-active")) {
      closeMenu();
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target as HTMLFormElement | null;
    if (!form || !form.classList || !form.classList.contains("form")) return;
    event.preventDefault();
    if (typeof form.reportValidity === "function" && !form.reportValidity()) return;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    if (get("tel")) return;
    const lines = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Organization: ${get("company")}`,
      `Services: ${get("service")}`,
      "",
      get("message"),
    ];
    window.location.href = mailtoHref(`Project inquiry from ${get("name") || "website"}`, lines.join("\n"));
  });

  document.addEventListener("mousedown", (event) => {
    const target = event.target as Element | null;
    if (!target || !target.closest("main")) return;
    $$(".mouse-pos-list-btn, .mouse-pos-list-span").forEach((el) => el.classList.add("pressed"));
  });
  document.addEventListener("mouseup", () => {
    $$(".mouse-pos-list-btn, .mouse-pos-list-span").forEach((el) => el.classList.remove("pressed"));
  });
  document.addEventListener("mouseleave", () => {
    $$(".mouse-pos-list-btn, .mouse-pos-list-span").forEach((el) => el.classList.remove("pressed"));
  });

  window.addEventListener("resize", () => {
    setVh();
    applyTouchClass();
  });
}

function setVh() {
  document.documentElement.style.setProperty("--vh", `${window.innerHeight * 0.01}px`);
}

function applyTouchClass() {
  const main = $("main");
  if (!main) return;
  const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
  main.classList.toggle("touch", isTouch);
  main.classList.toggle("no-touch", !isTouch);
}

/* ------------------------------------------------------------------ */
/* Menu                                                                */
/* ------------------------------------------------------------------ */

function toggleMenu() {
  const active = $(".btn-hamburger")?.classList.contains("active") ?? false;
  if (active) closeMenu();
  else openMenu();
  setVh();
}

function openMenu() {
  $$(".btn-hamburger, .btn-menu").forEach((el) => el.classList.add("active"));
  $("main")?.classList.add("nav-active");
  scroll?.stop();
}

function closeMenu() {
  const wasOpen = $("main")?.classList.contains("nav-active") ?? false;
  $$(".btn-hamburger, .btn-menu").forEach((el) => el.classList.remove("active"));
  $("main")?.classList.remove("nav-active");
  if (wasOpen) scroll?.start();
}

/* ------------------------------------------------------------------ */
/* Smooth scroll + ScrollTrigger proxy                                 */
/* ------------------------------------------------------------------ */

function initSmoothScroll() {
  const container = $(".main-wrap[data-scroll-container]");
  if (!container) return;
  scroll = new LocomotiveScroll({ el: container, smooth: true });

  const onResize = () => scroll?.update();
  window.addEventListener("resize", onResize);
  scrollResizeCleanup = () => window.removeEventListener("resize", onResize);

  scroll.on("scroll", () => ScrollTrigger.update());

  ScrollTrigger.scrollerProxy(container, {
    scrollTop(value?: number) {
      if (arguments.length) {
        scroll?.scrollTo(value as number, 0, 0);
      }
      return scroll?.scroll?.instance?.scroll?.y ?? 0;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: container.style.transform ? "transform" : "fixed",
  });

  ScrollTrigger.defaults({ scroller: container });

  const scrollbars = $$(".c-scrollbar");
  if (scrollbars.length > 1) scrollbars[0].remove();

  if (!refreshBound) {
    refreshBound = true;
    ScrollTrigger.addEventListener("refresh", () => scroll?.update());
  }

  ScrollTrigger.refresh();
}

function destroySmoothScroll() {
  if (scrollResizeCleanup) {
    scrollResizeCleanup();
    scrollResizeCleanup = null;
  }
  try {
    scroll?.destroy();
  } catch {
    /* already destroyed */
  }
  scroll = null;
  $$(".c-scrollbar").forEach((el) => el.remove());
}

/* ------------------------------------------------------------------ */
/* Page state helpers                                                  */
/* ------------------------------------------------------------------ */

function registerCleanup(cleanup: Cleanup) {
  pageCleanups.push(cleanup);
}

function runPageCleanups() {
  pageCleanups.forEach((cleanup) => {
    try {
      cleanup();
    } catch {
      /* ignore */
    }
  });
  pageCleanups = [];
}

function resetCursorState() {
  $(".mouse-pos-list-image")?.classList.remove("active");
  $(".mouse-pos-list-btn")?.classList.remove("active", "active-big", "pressed", "hover");
  $(".mouse-pos-list-span")?.classList.remove("active", "active-big", "pressed");
  $(".mouse-pos-list-span-big")?.classList.remove("active");
  $(".mouse-pos-list-image-bounce")?.classList.remove("active");
  const wrap = $(".float-image-wrap");
  if (wrap) gsap.set(wrap, { clearProps: "transform" });
}

function resetPageState() {
  runPageCleanups();
  $("main")?.classList.remove("scrolled");
  $("main")?.classList.remove("nav-active");
  $$(".btn-menu").forEach((el) => el.classList.remove("active"));
  resetCursorState();
}

function resetHomeWordStyles() {
  $$(".loading-words h2").forEach((heading) => {
    heading.style.removeProperty("display");
    heading.style.removeProperty("opacity");
    heading.style.removeProperty("transform");
  });
}

function setLoadingWord(word: string) {
  $$(".loading-words h2").forEach((heading) => {
    const label = (heading.textContent ?? "").trim();
    heading.classList.toggle("active", label === word);
  });
}

function updateActiveNav(pathname: string) {
  const clean = normalizePath(pathname);
  $$(".fixed-nav .nav-row .links-wrap .btn").forEach((li) => {
    const label = (li.querySelector(".btn-text-inner")?.textContent ?? "").trim();
    let match = false;
    if (label === "Home") match = clean === "/";
    else if (label === "Work") match = clean === "/work" || clean.startsWith("/work/");
    else if (label === "About") match = clean === "/about";
    else if (label === "Contact") match = clean === "/contact";
    li.classList.toggle("active", match);
  });
}

/* ------------------------------------------------------------------ */
/* Loader + page transitions (ported from index-new.js)                */
/* ------------------------------------------------------------------ */

function isNarrow() {
  return window.innerWidth <= 540;
}

function initLoaderHome() {
  const tl = gsap.timeline({ onComplete: () => { busy = false; } });

  tl.set(".loading-screen", { top: "0" });
  tl.set("main .once-in", { y: isNarrow() ? "10vh" : "50vh" });
  tl.set(".loading-words", { opacity: 0, y: -50 });
  tl.set(".loading-words .active", { display: "none" });
  tl.set(".loading-words .home-active, .loading-words .home-active-last", { display: "block", opacity: 0 });
  tl.set(".loading-words .home-active-first", { opacity: 1 });
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: isNarrow() ? "5vh" : "10vh" });
  tl.set("html", { cursor: "wait" });
  tl.call(() => {
    scroll?.stop();
  });

  tl.to(".loading-words", { duration: 0.8, opacity: 1, y: -50, ease: "power4.out", delay: 0.5 });

  const homeActive = () => {
    gsap.to(".loading-words .home-active", {
      duration: 0.01,
      opacity: 0,
      stagger: 0.15,
      ease: "none",
      delay: 0.15,
    });
  };

  tl.to(
    ".loading-words .home-active",
    { duration: 0.01, opacity: 1, stagger: 0.15, ease: "none", onStart: homeActive },
    "=-.4",
  );
  tl.to(".loading-words .home-active-last", { duration: 0.01, opacity: 1, delay: 0.15 });
  tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "power4.inOut", delay: 0.2 });
  tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 1, height: "0vh", ease: "power4.inOut" }, "=-.8");
  tl.to(".loading-words", { duration: 0.3, opacity: 0, ease: "linear" }, "=-.8");
  tl.set(".loading-screen", { top: "calc(-100%)" });
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });
  tl.to(
    "main .once-in",
    { duration: 1.5, y: "0vh", stagger: 0.07, ease: "expo.out", clearProps: "transform" },
    "=-.8",
  );
  tl.set("html", { cursor: "auto" }, "=-1.2");
  tl.call(() => {
    scroll?.start();
  });
}

function initLoader() {
  const tl = gsap.timeline({ onComplete: () => { busy = false; } });

  tl.set(".loading-screen", { top: "0" });
  tl.set("main .once-in", { y: isNarrow() ? "10vh" : "50vh" });
  tl.set(".loading-words", { opacity: 1, y: -50 });
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: isNarrow() ? "5vh" : "10vh" });
  tl.set("html", { cursor: "wait" });

  tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "power4.inOut", delay: 0.5 });
  tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 1, height: "0vh", ease: "power4.inOut" }, "=-.8");
  tl.to(".loading-words", { duration: 0.3, opacity: 0, ease: "linear" }, "=-.8");
  tl.set(".loading-screen", { top: "calc(-100%)" });
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: "0vh" });
  tl.to(
    "main .once-in",
    { duration: 1, y: "0vh", stagger: 0.05, ease: "expo.out", clearProps: "transform" },
    "=-.8",
  );
  tl.set("html", { cursor: "auto" }, "=-.8");
}

function playPageTransitionIn(onMidpoint: () => void) {
  const narrow = isNarrow();
  const tl = gsap.timeline({ onComplete: () => { busy = false; } });

  tl.call(() => {
    scroll?.stop();
  });
  tl.set(".loading-screen", { top: "100%" });
  tl.set(".loading-words", { opacity: 0, y: 0 });
  tl.set("html", { cursor: "wait" });
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: narrow ? "5vh" : "10vh" });

  tl.to(".loading-screen", { duration: 0.5, top: "0%", ease: "power4.in" });
  tl.to(".loading-screen .rounded-div-wrap.top", { duration: 0.4, height: "10vh", ease: "power4.in" }, "=-.5");
  tl.to(".loading-words", { duration: 0.8, opacity: 1, y: -50, ease: "power4.out", delay: 0.05 });
  tl.set(".loading-screen .rounded-div-wrap.top", { height: "0vh" });
  tl.to(".loading-screen", { duration: 0.8, top: "-100%", ease: "power3.inOut" }, "=-.2");
  tl.to(".loading-words", { duration: 0.6, opacity: 0, ease: "linear" }, "=-.8");
  tl.to(".loading-screen .rounded-div-wrap.bottom", { duration: 0.85, height: "0", ease: "power3.inOut" }, "=-.6");
  tl.set("html", { cursor: "auto" }, "=-0.6");
  tl.set(".loading-screen .rounded-div-wrap.bottom", { height: narrow ? "5vh" : "10vh" });
  tl.set(".loading-screen", { top: "100%" });
  tl.set(".loading-words", { opacity: 0 });

  window.setTimeout(onMidpoint, 495);
}

function playPageTransitionOut() {
  const tl = gsap.timeline();
  tl.set("main .once-in", { y: isNarrow() ? "20vh" : "50vh" });
  tl.call(() => {
    scroll?.start();
  });
  tl.to(
    "main .once-in",
    { duration: 1, y: "0vh", stagger: 0.05, ease: "expo.out", delay: 0.8, clearProps: "transform" },
  );
}

/* ------------------------------------------------------------------ */
/* Cursor                                                              */
/* ------------------------------------------------------------------ */

function startCursorLoop() {
  if (cursorTween) return;
  let mouseX = 0;
  let mouseY = 0;
  let posXImage = 0;
  let posYImage = 0;
  let posXBtn = 0;
  let posYBtn = 0;
  let posXSpan = 0;
  let posYSpan = 0;

  const onMove = (event: MouseEvent) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  };
  document.addEventListener("mousemove", onMove, { passive: true });

  cursorTween = gsap.to({}, {
    duration: 0.0083333333,
    repeat: -1,
    onRepeat: () => {
      const image = $(".mouse-pos-list-image");
      if (image) {
        posXImage += (mouseX - posXImage) / 12;
        posYImage += (mouseY - posYImage) / 12;
        image.style.left = `${posXImage}px`;
        image.style.top = `${posYImage}px`;
      }
      const btn = $(".mouse-pos-list-btn");
      if (btn) {
        posXBtn += (mouseX - posXBtn) / 7;
        posYBtn += (mouseY - posYBtn) / 7;
        btn.style.left = `${posXBtn}px`;
        btn.style.top = `${posYBtn}px`;
      }
      const span = $(".mouse-pos-list-span");
      if (span) {
        posXSpan += (mouseX - posXSpan) / 6;
        posYSpan += (mouseY - posYSpan) / 6;
        span.style.left = `${posXSpan}px`;
        span.style.top = `${posYSpan}px`;
      }
    },
  });

  cursorCleanup = () => document.removeEventListener("mousemove", onMove);
}

function bindCursorHoverPage() {
  const controller = new AbortController();
  const { signal } = controller;
  registerCleanup(() => controller.abort());

  const image = $(".mouse-pos-list-image");
  const btn = $(".mouse-pos-list-btn");
  const span = $(".mouse-pos-list-span");
  const spanBig = $(".mouse-pos-list-span-big");

  const toggle = (elements: Array<Element | null>, className: string, on: boolean) => {
    elements.forEach((element) => element?.classList.toggle(className, on));
  };

  $$(".mouse-pos-list-image-wrap a").forEach((anchor) => {
    anchor.addEventListener(
      "mouseenter",
      () => toggle([image, btn, span, spanBig], "active", true),
      { signal },
    );
    anchor.addEventListener(
      "mouseleave",
      () => toggle([image, btn, span, spanBig], "active", false),
      { signal },
    );
  });

  $$(".single-tile-wrap a, .mouse-pos-list-archive a, .next-case-btn").forEach((element) => {
    element.addEventListener("mouseenter", () => toggle([btn, span], "active-big", true), { signal });
    element.addEventListener("mouseleave", () => toggle([btn, span], "active-big", false), { signal });
  });

  $$(".mouse-pos-list-image-wrap li.visible").forEach((item) => {
    item.addEventListener(
      "mouseenter",
      () => {
        const visible = $$(".mouse-pos-list-image-wrap li.visible");
        const index = visible.indexOf(item);
        const count = $$(".mouse-pos-list-image li.visible").length || 1;
        const wrap = $(".float-image-wrap");
        if (wrap) {
          gsap.to(wrap, {
            y: `${(index * 100) / (count * -1)}%`,
            duration: 0.6,
            ease: "power2.inOut",
            overwrite: "auto",
          });
        }
        const bounce = $(".mouse-pos-list-image-bounce");
        if (bounce) {
          bounce.classList.add("active");
          const timer = window.setTimeout(() => bounce.classList.remove("active"), 400);
          registerCleanup(() => window.clearTimeout(timer));
        }
      },
      { signal },
    );
  });

  $$(".archive-work-grid li").forEach((item) => {
    item.addEventListener(
      "mouseenter",
      () => {
        const cursorBtn = $(".mouse-pos-list-btn");
        if (!cursorBtn) return;
        cursorBtn.classList.add("hover");
        const timer = window.setTimeout(() => cursorBtn.classList.remove("hover"), 100);
        registerCleanup(() => window.clearTimeout(timer));
      },
      { signal },
    );
  });
}

/* ------------------------------------------------------------------ */
/* Magnetic buttons + hover states                                     */
/* ------------------------------------------------------------------ */

function moveMagnet(event: MouseEvent) {
  const magnet = event.currentTarget as HTMLElement;
  const bounding = magnet.getBoundingClientRect();
  const strength = Number(magnet.getAttribute("data-strength") ?? 0);
  const strengthText = Number(magnet.getAttribute("data-strength-text") ?? 0);
  const text = magnet.querySelector<HTMLElement>(".btn-text");

  gsap.to(magnet, {
    duration: 1.5,
    x: ((event.clientX - bounding.left) / magnet.offsetWidth - 0.5) * strength,
    y: ((event.clientY - bounding.top) / magnet.offsetHeight - 0.5) * strength,
    rotate: "0.001deg",
    ease: "power4.out",
  });
  if (text) {
    gsap.to(text, {
      duration: 1.5,
      x: ((event.clientX - bounding.left) / magnet.offsetWidth - 0.5) * strengthText,
      y: ((event.clientY - bounding.top) / magnet.offsetHeight - 0.5) * strengthText,
      rotate: "0.001deg",
      ease: "power4.out",
    });
  }
}

function leaveMagnet(event: MouseEvent) {
  const magnet = event.currentTarget as HTMLElement;
  const text = magnet.querySelector<HTMLElement>(".btn-text");
  gsap.to(magnet, { duration: 1.5, x: 0, y: 0, ease: "elastic.out(1, 0.3)" });
  if (text) {
    gsap.to(text, { duration: 1.5, x: 0, y: 0, ease: "elastic.out(1, 0.3)" });
  }
}

function bindMagnetic() {
  if (window.innerWidth > 540) {
    $$(".magnetic").forEach((magnet) => {
      if (MAGNET_BOUND.has(magnet)) return;
      MAGNET_BOUND.add(magnet);
      magnet.addEventListener("mousemove", moveMagnet);
      magnet.addEventListener("mouseleave", leaveMagnet);
    });
  }

  $$(".btn-click.magnetic").forEach((button) => {
    if (HOVER_BOUND.has(button)) return;
    HOVER_BOUND.add(button);

    button.addEventListener("mouseenter", () => {
      const fill = button.querySelector<HTMLElement>(".btn-fill");
      const text = button.querySelector<HTMLElement>(".btn-text-inner.change");
      if (fill) {
        gsap.fromTo(fill, { y: "76%" }, { y: "0%", duration: 0.6, ease: "power2.inOut", overwrite: "auto" });
      }
      if (text) {
        gsap.fromTo(
          text,
          { color: "#1C1D20" },
          { color: "#FFFFFF", duration: 0.3, ease: "power3.in", overwrite: "auto" },
        );
      }
      button.parentElement?.classList.remove("not-active");
    });

    button.addEventListener("mouseleave", () => {
      const fill = button.querySelector<HTMLElement>(".btn-fill");
      const text = button.querySelector<HTMLElement>(".btn-text-inner.change");
      if (fill) {
        gsap.to(fill, { y: "-76%", duration: 0.6, ease: "power2.inOut", overwrite: "auto" });
      }
      if (text) {
        gsap.to(text, {
          color: "#1C1D20",
          duration: 0.3,
          ease: "power3.out",
          delay: 0.3,
          overwrite: "auto",
        });
      }
      button.parentElement?.classList.remove("not-active");
    });
  });
}

/* ------------------------------------------------------------------ */
/* Visual filter + grid view                                           */
/* ------------------------------------------------------------------ */

function bindVisualFilter() {
  const controller = new AbortController();
  const { signal } = controller;
  registerCleanup(() => controller.abort());

  const timers: number[] = [];
  registerCleanup(() => timers.forEach((id) => window.clearTimeout(id)));
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
  };

  $$(".toggle-row .btn").forEach((button) => {
    button.addEventListener(
      "click",
      () => {
        if (button.classList.contains("active")) return;
        $$(".work-tiles li, .work-items li").forEach((el) => el.classList.add("tile-fade-out"));
        scroll?.stop();
        later(() => {
          $$(".work-tiles li, .work-items li").forEach((el) => {
            el.classList.remove("tile-fade-out");
            el.classList.add("tile-fade-in");
          });
          scroll?.scrollTo("top", {
            offset: 0,
            duration: 700,
            easing: [0.7, 0, 0.35, 1],
            disableLerp: true,
          });
        }, 300);
        later(() => {
          $$(".work-tiles li, .work-items li").forEach((el) => el.classList.remove("tile-fade-in"));
          scroll?.update();
          ScrollTrigger.refresh();
          scroll?.start();
        }, 700);
        later(() => {
          scroll?.update();
        }, 1000);
      },
      { signal },
    );
  });

  const filters: Array<[string, string | null]> = [
    [".all-btn", null],
    [".ai-btn", "ai"],
    [".web-btn", "web"],
    [".tools-btn", "tools"],
  ];

  filters.forEach(([selector, category]) => {
    const button = $(selector);
    if (!button) return;
    button.addEventListener(
      "click",
      () => {
        if (button.classList.contains("active")) return;
        $$(".toggle-row .btn-normal").forEach((el) => {
          el.classList.remove("active");
          el.classList.add("not-active");
        });
        button.classList.add("active");
        button.classList.remove("not-active");
        later(() => {
          const all = $$(".mouse-pos-list-image li, .mouse-pos-list-image-wrap li, .work-tiles li");
          if (!category) {
            all.forEach((el) => el.classList.add("visible"));
          } else {
            all.forEach((el) => el.classList.remove("visible"));
            $$(
              `.mouse-pos-list-image li.${category}, .mouse-pos-list-image-wrap li.${category}, .work-tiles li.${category}`,
            ).forEach((el) => el.classList.add("visible"));
          }
        }, 300);
      },
      { signal },
    );
  });

  $$(".grid-row .btn").forEach((button) => {
    button.addEventListener(
      "click",
      () => {
        if (button.classList.contains("active")) return;
        $$(".grid-fade").forEach((el) => el.classList.add("grid-fade-out"));
        scroll?.stop();
        scroll?.scrollTo("top", {
          offset: 0,
          duration: 700,
          easing: [0.7, 0, 0.35, 1],
          disableLerp: true,
        });
        later(() => {
          $$(".grid-fade").forEach((el) => {
            el.classList.remove("grid-fade-out");
            el.classList.add("grid-fade-in");
          });
        }, 300);
        later(() => {
          $$(".grid-fade").forEach((el) => el.classList.remove("grid-fade-in"));
          scroll?.update();
          ScrollTrigger.refresh();
          scroll?.start();
        }, 700);
      },
      { signal },
    );
  });

  const setStoredView = (value: string) => {
    try {
      window.localStorage.setItem("view", value);
    } catch {
      /* storage unavailable */
    }
  };

  const rowsButton = $(".grid-row .rows-btn");
  rowsButton?.addEventListener(
    "click",
    () => {
      if (rowsButton.classList.contains("active")) return;
      $$(".grid-row .btn-normal").forEach((el) => {
        el.classList.remove("active");
        el.classList.add("not-active");
      });
      setStoredView("rows");
      rowsButton.classList.add("active");
      rowsButton.classList.remove("not-active");
      later(() => {
        $$(".grid-columns-part").forEach((el) => el.classList.remove("visible"));
        $$(".grid-rows-part").forEach((el) => el.classList.add("visible"));
      }, 300);
    },
    { signal },
  );

  const columnsButton = $(".grid-row .columns-btn");
  columnsButton?.addEventListener(
    "click",
    () => {
      if (columnsButton.classList.contains("active")) return;
      $$(".grid-row .btn-normal").forEach((el) => {
        el.classList.remove("active");
        el.classList.add("not-active");
      });
      setStoredView("columns");
      columnsButton.classList.add("active");
      columnsButton.classList.remove("not-active");
      later(() => {
        $$(".grid-rows-part").forEach((el) => el.classList.remove("visible"));
        $$(".grid-columns-part").forEach((el) => el.classList.add("visible"));
      }, 300);
    },
    { signal },
  );
}

function initCookieViews() {
  let view: string | null = null;
  try {
    view = window.localStorage.getItem("view");
  } catch {
    view = null;
  }
  if (view !== "columns") return;
  if (!$("#work")) return;
  $(".grid-row .rows-btn")?.classList.remove("active");
  $(".grid-row .columns-btn")?.classList.add("active");
  $$("#work .grid-rows-part").forEach((el) => el.classList.remove("visible"));
  $$("#work .grid-columns-part").forEach((el) => el.classList.add("visible"));
  scroll?.update();
  ScrollTrigger.refresh();
}

/* ------------------------------------------------------------------ */
/* Scrolltrigger nav (hamburger visibility)                            */
/* ------------------------------------------------------------------ */

function initScrolltriggerNav() {
  const main = $("main");
  const container = $(".main-wrap[data-scroll-container]");
  if (!container) return;
  ScrollTrigger.create({
    trigger: container,
    start: "top -30%",
    onUpdate: () => {
      main?.classList.add("scrolled");
    },
    onLeaveBack: () => {
      main?.classList.remove("scrolled");
    },
  });
}

/* ------------------------------------------------------------------ */
/* Rolling letters + text splitting                                    */
/* ------------------------------------------------------------------ */

function roll(targets: string, vars: gsap.TweenVars, reverse = false) {
  const elements = $$(targets);
  if (!elements.length) return null;

  vars = vars || {};
  vars.ease = vars.ease || "none";

  const tl = gsap.timeline({
    repeat: -1,
    onReverseComplete(this: gsap.core.Timeline) {
      this.totalTime(this.rawTime() + this.duration() * 10);
    },
  });

  const clones = elements.map((el) => {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.setAttribute("aria-hidden", "true");
    el.parentNode?.appendChild(clone);
    return clone;
  });

  const positionClones = () => {
    elements.forEach((el, index) => {
      gsap.set(clones[index], {
        position: "absolute",
        overwrite: false,
        top: el.offsetTop,
        left: el.offsetLeft + (reverse ? -el.offsetWidth : el.offsetWidth),
      });
    });
  };
  positionClones();

  elements.forEach((el, index) => {
    tl.to([el, clones[index]], { xPercent: reverse ? 100 : -100, ...vars }, 0);
  });

  const onResize = () => {
    const time = tl.totalTime();
    tl.totalTime(0);
    positionClones();
    tl.totalTime(time);
  };
  window.addEventListener("resize", onResize);

  registerCleanup(() => {
    window.removeEventListener("resize", onResize);
    tl.kill();
    clones.forEach((clone) => clone.remove());
  });

  return tl;
}

function initScrollLetters() {
  let direction = 1;
  const roll1 = roll(".big-name .name-wrap", { duration: 18 });
  const roll2 = roll(".rollingText02", { duration: 10 }, true);
  if (!roll1 && !roll2) return;
  const trigger = $("[data-scroll-container]");
  if (!trigger) return;
  const timers = [roll1, roll2].filter(Boolean) as gsap.core.Timeline[];
  ScrollTrigger.create({
    trigger,
    onUpdate: (self) => {
      if (self.direction !== direction) {
        direction *= -1;
        gsap.to(timers, { timeScale: direction, overwrite: true });
      }
    },
  });
}

function initTricksWords() {
  const words = $$(".span-lines");
  words.forEach((wordWrap) => {
    if (wordWrap.dataset.split === "1") return;
    wordWrap.dataset.split = "1";
    wordWrap.innerHTML = wordWrap.innerHTML.replace(
      /(^|<\/?[^>]+>|\s+)([^\s<]+)/g,
      '$1<span class="span-line"><span class="span-line-inner">$2</span></span>',
    );
  });
}

/* ------------------------------------------------------------------ */
/* Contact form helpers + live time                                    */
/* ------------------------------------------------------------------ */

function initContactForm() {
  const fields = $$(".field");
  const update = (field: HTMLInputElement | HTMLTextAreaElement) => {
    field.parentElement?.classList.toggle("not-empty", field.value.trim().length > 0);
  };
  fields.forEach((field) => {
    const input = field as HTMLInputElement | HTMLTextAreaElement;
    if (input.dataset.fieldBound === "1") return;
    input.dataset.fieldBound = "1";
    const onInput = () => update(input);
    input.addEventListener("input", onInput);
    input.addEventListener("focusout", onInput);
    update(input);
  });
}

function initTimeZone() {
  const timeSpan = $("#timeSpan");
  if (!timeSpan) return;
  const formatter = new Intl.DateTimeFormat([], {
    timeZone: "Asia/Jakarta",
    timeZoneName: "short",
    hour: "2-digit",
    hour12: true,
    minute: "numeric",
  });
  const updateTime = () => {
    timeSpan.textContent = formatter.format(new Date());
  };
  updateTime();
  const interval = window.setInterval(updateTime, 1000);
  registerCleanup(() => window.clearInterval(interval));
}

/* ------------------------------------------------------------------ */
/* Scrolltrigger animations                                            */
/* ------------------------------------------------------------------ */

function initScrolltriggerAnimations() {
  const footerWraps = $$(".footer-wrap");
  if (footerWraps.length) {
    const hamburger = $(".btn-hamburger .btn-click");
    if (hamburger) {
      footerWraps.forEach((triggerElement) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "50% 100%",
            end: "100% 120%",
            scrub: 0,
          },
        });
        tl.from(hamburger, { boxShadow: "0px 0px 0px 0px rgb(0, 0, 0)", ease: "none" });
      });
    }
  }

  const spanLines = $$(".span-lines.animate");
  if (spanLines.length) {
    spanLines.forEach((triggerElement) => {
      const targets = $$(".span-lines.animate .span-line-inner");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          toggleActions: "play none none reset",
          start: "0% 100%",
          end: "100% 0%",
        },
      });
      if (targets.length) {
        tl.from(targets, { y: "100%", stagger: 0.01, ease: "power3.out", duration: 1, delay: 0 });
      }
    });
  }

  const fadeIns = $$(".fade-in.animate");
  if (fadeIns.length) {
    fadeIns.forEach((triggerElement) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          toggleActions: "play none none reset",
          start: "0% 110%",
          end: "100% 0%",
        },
      });
      tl.from(triggerElement, { y: "2em", opacity: 0, ease: "expo.out", duration: 1.75, delay: 0 });
    });
  }

  const badges = $$(".awwwards-badge");
  if (badges.length) {
    badges.forEach((triggerElement) => {
      const target = $(".awwwards-badge svg:nth-child(1)");
      if (!target) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 100%",
          end: "100% 0%",
          scrub: 0,
        },
      });
      tl.to(target, { rotate: -90, ease: "none" });
    });
  }

  const mm = gsap.matchMedia();
  registerCleanup(() => mm.revert());

  mm.add("(min-width: 721px)", () => {
    const homeHeader = $(".home-header");
    const headerArrow = $(".home-header .arrow");
    if (homeHeader && headerArrow) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: homeHeader,
          start: "100% 100%",
          end: "100% 0%",
          scrub: 0,
        },
      });
      tl.to(headerArrow, { rotate: 90, ease: "none" }, 0);
    }

    const footerFooter = $(".footer-footer-wrap");
    if (footerFooter) {
      const round = $(".footer-rounded-div .rounded-div-wrap");
      const arrow = $("footer .arrow");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerFooter,
          start: "0% 100%",
          end: "100% 100%",
          scrub: 0,
        },
      });
      if (round) tl.to(round, { height: 0, ease: "none" }, 0);
      if (arrow) tl.from(arrow, { rotate: 15, ease: "none" }, 0);
    }

    const footerCase = $(".footer-case-wrap");
    if (footerCase) {
      const round = $(".footer-rounded-div .rounded-div-wrap");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerCase,
          start: "0% 100%",
          end: "100% 100%",
          scrub: 0,
        },
      });
      if (round) tl.to(round, { height: 0, ease: "none" }, 0);
    }

    const aboutImage = $(".about-image .single-about-image");
    if (aboutImage) {
      const arrow = $(".about-image .arrow");
      if (arrow) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutImage,
            start: "15% 100%",
            end: "100% 0%",
            scrub: 0,
          },
        });
        tl.to(arrow, { rotate: 60, ease: "none" }, 0);
      }
    }

    const aboutServices = $(".about-services");
    if (aboutServices) {
      const targets = $$(".about-header, .line-globe, .about-image, .about-services");
      if (targets.length) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutServices,
            start: "-25% 100%",
            end: "100% 100%",
            scrub: 0,
          },
        });
        tl.set(targets, { backgroundColor: "#FFFFFF" });
        tl.to(targets, { backgroundColor: "#E9EAEB", ease: "none" });
      }
    }

    const globe = $(".digital-ball .globe");
    const main = $("main");
    if (globe && main) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: main,
          start: "100% 100%",
          end: "100% 0%",
          scrub: 0,
        },
      });
      tl.to(globe, { ease: "none", rotate: 90 });
    }
  });

  mm.add("(max-width: 720px)", () => {
    $$(".footer-wrap").forEach((triggerElement) => {
      const round = $(".footer-rounded-div .rounded-div-wrap");
      if (!round) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 100%",
          end: "100% 100%",
          scrub: 0,
        },
      });
      tl.to(round, { height: 0, ease: "none" }, 0);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Init script (runs on boot and after every page enter)               */
/* ------------------------------------------------------------------ */

function initScript() {
  document.body.classList.remove("is-loading");
  setVh();
  applyTouchClass();
  bindMagnetic();
  bindCursorHoverPage();
  bindVisualFilter();
  initScrolltriggerNav();
  initScrollLetters();
  initTricksWords();
  initContactForm();
  initTimeZone();
  initScrolltriggerAnimations();
}

export function teardownSite() {
  if (!booted) return;
  runPageCleanups();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  destroySmoothScroll();
  cursorTween?.kill();
  cursorTween = null;
  cursorCleanup?.();
  cursorCleanup = null;
  booted = false;
  busy = false;
  pendingNav = false;
}
