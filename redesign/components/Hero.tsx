"use client";
import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { worlds, domainPath } from "@/data/domains";
import { DomainIcon } from "./Brand";
import { useMotion, MotionButton } from "./Motion";
import { timing } from "./motion-tokens";
const colors = worlds.map((w) => w.color);
// Equal spacing along an oblique ellipse keeps the front and rear passes visually distinct.
const phases = [
  Math.PI + 0.14,
  Math.PI + 0.14 + (2 * Math.PI) / 3,
  Math.PI + 0.14 + (4 * Math.PI) / 3,
];
function orbit(angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return { x: 50 + 35 * c, y: 49 + 27 * s - 12 * c, depth: s };
}
export default function Hero({ portrait }: { portrait: boolean }) {
  const ref = useRef<HTMLElement>(null),
    scene = useRef<HTMLDivElement>(null),
    hover = useRef(false),
    focus = useRef(false);
  const { paused } = useMotion();
  useGSAP(
    () => {
      if (paused || !scene.current) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 961px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(
            ".orbit-card",
            scene.current,
          ),
          markers = gsap.utils.toArray<SVGCircleElement>(
            ".orbital-dot",
            scene.current,
          );
        const stage = scene.current!,
          state = { a: 0 };
        let visible = true;
        let width = stage.clientWidth,
          height = stage.clientHeight;
        const resize = new ResizeObserver(() => {
          width = stage.clientWidth;
          height = stage.clientHeight;
        });
        resize.observe(stage);
        const obs = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
        });
        obs.observe(stage);
        const draw = () =>
          cards.forEach((card, i) => {
            const dest = orbit(phases[i] + state.a),
              start = orbit(phases[i]);
            gsap.set(card, {
              x: ((dest.x - start.x) * width) / 100,
              y: ((dest.y - start.y) * height) / 100,
              scale: 1 + 0.035 * dest.depth,
              zIndex:
                focus.current || hover.current ? 5 : dest.depth < -0.38 ? 2 : 5,
            });
            const dot = orbit(phases[i] + state.a + 0.68);
            markers[i].setAttribute("cx", String(dot.x));
            markers[i].setAttribute("cy", String(dot.y));
          });
        const tick = (_: number, delta: number) => {
          if (!visible || hover.current || focus.current || document.hidden)
            return;
          state.a +=
            (Math.min(delta, 50) * Math.PI * 2) / (timing.orbit * 1000);
          draw();
        };
        gsap.ticker.add(tick);
        const parallax = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const r = stage.getBoundingClientRect();
          gsap.to(".planes", {
            x: 12 * ((e.clientX - r.left) / r.width - 0.5),
            y: 10 * ((e.clientY - r.top) / r.height - 0.5),
            duration: 0.65,
            overwrite: true,
          });
        };
        stage.addEventListener("pointermove", parallax);
        return () => {
          gsap.ticker.remove(tick);
          resize.disconnect();
          obs.disconnect();
          stage.removeEventListener("pointermove", parallax);
          cards.forEach((c) => gsap.set(c, { clearProps: "transform,zIndex" }));
          markers.forEach((m, i) => {
            const p = orbit(phases[i] + 0.68);
            m.setAttribute("cx", String(p.x));
            m.setAttribute("cy", String(p.y));
          });
        };
      });
      const heading = ref.current?.querySelector("h1");
      let split: SplitText | undefined;
      if (heading) {
        split = SplitText.create(heading, { type: "words", aria: "auto" });
        gsap.from(split.words, {
          y: 18,
          opacity: 0,
          stagger: 0.085,
          duration: 0.7,
          ease: timing.ease,
        });
      }
      gsap.from(".planes", {
        opacity: 0,
        scale: 1.035,
        duration: 0.72,
        ease: timing.ease,
      });
      gsap.from(".orbit-links", { opacity: 0, duration: 0.6, delay: 0.25 });
      gsap.to(".planes", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".hero-object", {
        y: 15,
        opacity: 0,
        duration: 0.8,
        ease: timing.ease,
      });
      gsap.from(".stage-ring", {
        strokeDasharray: "0 1000",
        duration: 1.1,
        ease: timing.ease,
      });
      return () => {
        media.revert();
        split?.revert();
      };
    },
    { scope: ref, dependencies: [paused], revertOnUpdate: true },
  );
  const orbitPath =
    Array.from({ length: 121 }, (_, i) => {
      const p = orbit((i * 2 * Math.PI) / 120);
      return (i ? "L" : "M") + p.x.toFixed(2) + " " + p.y.toFixed(2);
    }).join(" ") + "Z";
  return (
    <section className="hero" ref={ref} aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div className="eyebrow rule">Interactive identity</div>
        <h1 id="hero-heading">
          One Mind.
          <br />
          <em>Three Dimensions.</em>
        </h1>
        <p className="hero-lede">
          I design brands, craft products, and engineer intelligent digital
          solutions.
        </p>
        <p className="hero-detail">
          Multidisciplinary designer and software engineer working across
          graphic design, product design, AI, RAG, application development and
          data systems.
        </p>
        <div className="hero-actions">
          <Link className="button primary" href="/work">
            View Work <ArrowRight size={19} />
          </Link>
          <Link className="button" href="/contact">
            Let’s Connect <ArrowUpRight size={18} />
          </Link>
        </div>
        <p className="manifesto">
          Creative by nature.
          <br />
          Strategic by design.
          <br />
          Technical by expertise.
        </p>
      </div>
      <div
        className={"hero-scene " + (portrait ? "has-portrait" : "has-fold")}
        ref={scene}
      >
        <div className="planes" aria-hidden="true">
          <i />
          <b />
          <span />
        </div>
        <div className="blue-plane" aria-hidden="true" />
        <div className="violet-plane" aria-hidden="true" />
        <div className="teal-plane" aria-hidden="true" />
        <svg
          className="orbit-map"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="stage-ring"
            d={orbitPath}
            fill="none"
            stroke="#8479dc"
            strokeOpacity=".68"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <img
          className="hero-object"
          src={portrait ? "/brand/portrait.png" : "/brand/fold.svg"}
          width={portrait ? 1105 : 590}
          height={portrait ? 1423 : 660}
          alt={portrait ? "Vimal Sanjay" : ""}
          fetchPriority="high"
        />
        <svg
          className="front-orbit"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={Array.from({ length: 59 }, (_, i) => {
              const p = orbit(0.02 + (i * Math.PI) / 60);
              return (i ? "L" : "M") + p.x + " " + p.y;
            }).join(" ")}
            stroke="white"
            strokeWidth="1.5"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          {phases.map((a, i) => {
            const p = orbit(a + 0.68);
            return (
              <circle
                key={i}
                className="orbital-dot"
                fill={colors[i]}
                cx={p.x}
                cy={p.y}
                r=".65"
              />
            );
          })}
        </svg>
        <div className="orbit-links">
          {worlds.map((w, i) => {
            const p = orbit(phases[i]);
            return (
              <Link
                key={w.id}
                className={"orbit-card card-" + i}
                style={
                  {
                    "--domain": w.color,
                    "--px": p.x + "%",
                    "--py": p.y + "%",
                  } as CSSProperties
                }
                href={domainPath(w.id)}
                onMouseEnter={() => (hover.current = true)}
                onMouseLeave={() => (hover.current = false)}
                onFocus={() => (focus.current = true)}
                onBlur={() => (focus.current = false)}
              >
                <DomainIcon id={w.id} />
                <span className="card-title">
                  {w.title}
                  <ArrowRight size={16} />
                </span>
                <span className="card-desc">{w.card}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="hero-motion">
        <MotionButton />
      </div>
    </section>
  );
}
