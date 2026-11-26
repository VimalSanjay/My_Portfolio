import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import { worlds, domainPath } from "@/data/domains";
import { projects, casePath } from "@/data/catalog";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { SectionHeading, Journey, Closing } from "@/components/Editorial";
import { Dots } from "@/components/Brand";
import { SkillGroups } from "@/components/SkillGroups";
export default function Home() {
  const feature = projects.find((p) => p.slug === "salvehrms")!;
  return (
    <>
      <Hero
        portrait={existsSync(join(process.cwd(), "public/brand/portrait.png"))}
      />
      <section className="section wrap">
        <SectionHeading
          label="About the practice"
          title="One mind, three disciplines."
          href="/about"
          action="About Vimal"
        />
        <div className="disciplines">
          {worlds.map((w) => (
            <Link key={w.id} href={domainPath(w.id)} data-reveal>
              <span className="domain-label">
                <i style={{ background: w.color }} />
                {w.title}
              </span>
              <h3>{w.verb}</h3>
              <p>{w.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="section archive-section">
        <div className="wrap">
          <SectionHeading
            label="Project archive"
            title="Selected work."
            href="/work"
            action="View all projects"
          />
          <ProjectExplorer compact items={projects} />
        </div>
      </section>
      <section className="section wrap">
        <SectionHeading label="Featured case study" title="Inside SalveHRMS." />
        <Link className="feature-case" href={casePath(feature)}>
          <div className="feature-art">
            <img
              src={feature.cover.src}
              width={feature.cover.width}
              height={feature.cover.height}
              alt={feature.cover.alt}
              loading="lazy"
            />
          </div>
          <div className="feature-copy">
            <p className="domain-label">
              <i style={{ background: "#8254ef" }} />
              Product Design
            </p>
            <h3>
              Enterprise HR,
              <br />
              on screen.
            </h3>
            <p>{feature.description}</p>
            <span className="text-link">
              View case study <ArrowUpRight size={17} />
            </span>
          </div>
        </Link>
      </section>
      <section className="section wrap section-top">
        <SectionHeading
          label="Expertise"
          title="Creative and technical range."
          href="/expertise"
          action="Explore expertise"
        />
        <SkillGroups />
      </section>
      <section className="section archive-section">
        <div className="wrap">
          <SectionHeading
            label="Professional journey"
            title="Experience & education."
            href="/experience"
            action="Full experience"
          />
          <Journey />
        </div>
      </section>
      <section className="philosophy wrap" data-reveal>
        <div data-connect>
          <Dots />
        </div>
        <p className="eyebrow">Philosophy</p>
        <h2>
          A brand gives an idea a voice.
          <br />A product gives it a shape.
          <br />
          <em>Engineering brings it to life.</em>
        </h2>
      </section>
      <Closing />
    </>
  );
}
