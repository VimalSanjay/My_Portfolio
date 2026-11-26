import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, experience, contact } from "@/data/profile";
import { worlds } from "@/data/domains";
import { Dots } from "./Brand";
import { MotionButton } from "./Motion";
export function SectionHeading({
  label,
  title,
  href,
  action,
}: {
  label: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {action}
          <ArrowUpRight size={17} />
        </Link>
      )}
    </div>
  );
}
export function Intro({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro">
      <p className="eyebrow rule">{label}</p>
      <h1>{title}</h1>
      {description && <p className="intro-description">{description}</p>}
      {children}
    </header>
  );
}
export function Journey() {
  return (
    <div className="journey">
      {experience.map((e) => (
        <div key={e.organization} data-reveal>
          <i
            style={{
              background: worlds.find((w) => w.id === e.discipline)?.color,
            }}
          />
          <strong>{e.organization}</strong>
          <p>{e.summary}</p>
          {e.period && <small>{e.period}</small>}
        </div>
      ))}
      <div data-reveal>
        <i />
        <strong>{profile.education.college}</strong>
        <p>{profile.education.degree}</p>
        <small>
          {profile.education.date} · CGPA {profile.education.grade}
        </small>
      </div>
    </div>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <div className="wrap">
        <div data-connect>
          <Dots />
        </div>
        <p className="eyebrow">Contact</p>
        <h2>
          Let’s make
          <br />
          <em>something together.</em>
        </h2>
        <Link className="button light" href="/contact">
          Let’s Connect <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Link className="foot-name" href="/">
            Vimal Sanjay <Dots />
          </Link>
          <span>Dindigul, Tamil Nadu, India</span>
          <MotionButton />
        </div>
        <div className="footer-bottom">
          <div>
            {[
              ["Work", "/work"],
              ["Experience", "/experience"],
              ["Resume Centre", "/resume"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <Link key={l} href={h}>
                {l}
              </Link>
            ))}
          </div>
          <div>
            {contact
              .filter((c) => ["GitHub", "LinkedIn"].includes(c.label))
              .map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer">
                  {c.label} <ArrowUpRight size={12} />
                </a>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
export function TextAction({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
