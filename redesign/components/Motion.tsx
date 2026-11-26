"use client";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { Pause, Play } from "lucide-react";
import { Dots } from "./Brand";
import { timing } from "./motion-tokens";

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, MotionPathPlugin, SplitText);
const MotionContext = createContext({ paused: true, toggle: () => {} });
export const useMotion = () => useContext(MotionContext);
export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname(),
    root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () =>
      setPaused(
        q.matches || localStorage.getItem("portfolio-motion") === "off",
      );
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "active";
    if (paused) return;
    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      duration: 0.82,
      prevent: (el) => !!el.closest("dialog,.menu-panel"),
    });
    const tick = (sec: number) => lenis.raf(sec * 1000);
    gsap.ticker.add(tick);
    lenis.on("scroll", ScrollTrigger.update);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [paused]);
  useGSAP(
    () => {
      if (paused) return;
      const domain =
        document.querySelector<HTMLElement>("[data-project-domain]")?.dataset
          .projectDomain || pathname;
      const routeColor = domain.includes("product-design")
        ? "#8254EF"
        : domain.includes("software-engineering")
          ? "#00B5A5"
          : "#2454FF";
      const accent = domain.includes("product-design")
        ? 1
        : domain.includes("software-engineering")
          ? 2
          : 0;
      const signature =
        root.current?.querySelectorAll<HTMLElement>(".nav-dots i");
      if (signature?.length) {
        const active = signature[accent];
        gsap.fromTo(
          active,
          { scale: 0.55 },
          {
            scale: 1.65,
            duration: 0.28,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          },
        );
      }
      const trail =
        root.current?.querySelector<SVGCircleElement>(".route-traveler");
      if (trail) {
        gsap
          .timeline()
          .set(trail, { attr: { fill: routeColor }, opacity: 0 })
          .to(trail, { opacity: 1, duration: 0.11 })
          .to(
            trail,
            {
              motionPath: { path: "M 0,5 C 200,6 700,2 1000,5" },
              duration: 0.6,
              ease: "power2.inOut",
            },
            0,
          )
          .to(trail, { opacity: 0, duration: 0.12 }, 0.5);
      }
      document
        .querySelectorAll<HTMLElement>(".journey > div > i")
        .forEach((dot, index) => {
          gsap.from(dot, {
            scale: 0.3,
            x: ((index % 3) - 1) * 22,
            duration: 0.55,
            scrollTrigger: { trigger: dot, start: "top 92%", once: true },
          });
        });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 23,
          opacity: 0,
          duration: timing.reveal,
          ease: timing.ease,
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });
      document.querySelectorAll<HTMLElement>("[data-connect]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll("i"),
          { x: (i: number) => (i - 1) * 54 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              end: "center 76%",
              scrub: true,
            },
          },
        );
      });
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [pathname, paused], revertOnUpdate: true },
  );
  const toggle = () => {
    localStorage.setItem("portfolio-motion", paused ? "on" : "off");
    setPaused(!paused);
  };
  return (
    <MotionContext.Provider value={{ paused, toggle }}>
      <div ref={root}>
        <svg
          className="route-trail"
          viewBox="0 0 1000 10"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <circle className="route-traveler" r="3.6" opacity="0" />
        </svg>
        <div className="intro-dots" aria-hidden="true">
          <Dots />
        </div>
        {children}
      </div>
    </MotionContext.Provider>
  );
}
export function MotionButton() {
  const { paused, toggle } = useMotion();
  return (
    <button
      type="button"
      className="motion-button"
      onClick={toggle}
      aria-label={paused ? "Play animations" : "Pause animations"}
      title={paused ? "Play animations" : "Pause animations"}
    >
      {paused ? <Play size={13} /> : <Pause size={13} />}
      <span>Motion {paused ? "off" : "on"}</span>
    </button>
  );
}
export function RouteFocus() {
  const pathname = usePathname(),
    prior = useRef(pathname);
  useLayoutEffect(() => {
    if (prior.current !== pathname) {
      document
        .querySelector<HTMLElement>("#content")
        ?.focus({ preventScroll: true });
      prior.current = pathname;
    }
  }, [pathname]);
  return null;
}
