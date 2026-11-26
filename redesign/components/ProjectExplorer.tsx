"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { worlds, domainPath, type Domain } from "@/data/domains";
import type { Project } from "@/data/catalog";
import { ProjectGrid } from "./ProjectGrid";
import { useMotion } from "./Motion";
export function ProjectExplorer({
  items,
  compact = false,
}: {
  items: Project[];
  compact?: boolean;
}) {
  const [domain, setDomain] = useState<Domain | "all">(
      compact ? "graphic-design" : "all",
    ),
    [category, setCategory] = useState("all");
  const list = useRef<HTMLDivElement>(null),
    state = useRef<Flip.FlipState | null>(null),
    { paused } = useMotion();
  function choose(d: Domain | "all", c = "all") {
    if (list.current && !paused)
      state.current = Flip.getState(list.current.querySelectorAll("article"));
    setDomain(d);
    setCategory(c);
  }
  useEffect(() => {
    if (!list.current || paused || !state.current) return;
    const ctx = gsap.context(() => {
      Flip.from(state.current!, {
        targets: list.current!.querySelectorAll("article"),
        duration: 0.3,
        absolute: false,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.33 },
          ),
      });
    }, list);
    state.current = null;
    return () => ctx.revert();
  }, [domain, category, paused]);
  const active = worlds.find((w) => w.id === domain);
  let matches = items.filter(
    (p) =>
      (domain === "all" || p.domain === domain) &&
      (category === "all" || category === p.category),
  );
  if (compact) matches = matches.slice(0, 2);
  return (
    <div className="explorer">
      <div className="filters" aria-label="Filter by discipline">
        {!compact && (
          <button onClick={() => choose("all")} aria-pressed={domain === "all"}>
            All work
          </button>
        )}
        {worlds.map((w) => (
          <button
            onClick={() => choose(w.id)}
            key={w.id}
            aria-pressed={domain === w.id}
            style={{ "--domain": w.color } as CSSProperties}
          >
            <i />
            {w.title}
          </button>
        ))}
      </div>
      {domain === "graphic-design" && (
        <div className="subfilters" aria-label="Filter graphic design projects">
          {[
            ["all", "All graphic work"],
            ["branding", "Branding"],
            ["digital-creatives", "Digital creatives"],
          ].map(([v, label]) => (
            <button
              key={v}
              aria-pressed={category === v}
              onClick={() => choose(domain, v)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div ref={list} aria-live="polite">
        {matches.length ? (
          <ProjectGrid items={matches} />
        ) : (
          active && (
            <div className="engineering-entry">
              <h3>Engineering practice</h3>
              <p>
                Explore the systems, tools and design decisions behind each area
                of practice.
              </p>
              <div className="area-links">
                {active.categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={domainPath(active.id) + "/" + c.slug}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
