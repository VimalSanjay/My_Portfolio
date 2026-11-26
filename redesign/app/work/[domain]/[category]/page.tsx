import Link from "next/link";
import { notFound } from "next/navigation";
import { worlds, techAreas, domainPath } from "@/data/domains";
import { projects } from "@/data/catalog";
import { Intro, Closing } from "@/components/Editorial";
import { ProjectGrid } from "@/components/ProjectGrid";
export const dynamicParams = false;
export function generateStaticParams() {
  return worlds.flatMap((w) =>
    w.categories.map((c) => ({ domain: w.id, category: c.slug })),
  );
}
type Props = { params: Promise<{ domain: string; category: string }> };
export async function generateMetadata({ params }: Props) {
  const { domain, category } = await params;
  return {
    title: worlds
      .find((w) => w.id === domain)
      ?.categories.find((c) => c.slug === category)?.name,
  };
}
export default async function Category({ params }: Props) {
  const { domain, category } = await params,
    w = worlds.find((w) => w.id === domain),
    c = w?.categories.find((x) => x.slug === category);
  if (!w || !c) notFound();
  const area = techAreas[category];
  return (
    <>
      <div className="wrap page">
        <Link className="breadcrumb" href={domainPath(w.id)}>
          {w.title}
        </Link>
        <Intro
          label={w.title}
          title={c.name + "."}
          description={
            area?.summary ??
            (category === "branding"
              ? "Original identities, letterforms and marks, presented in their original proportions."
              : "Launch campaigns, print posters and digital artwork from the design archive.")
          }
        />
        {area ? (
          <>
            <div className="architecture">
              <div className="eyebrow">Reference flow</div>
              <ol>
                {area.flow.map((t) => (
                  <li key={t}>
                    <i />
                    {t}
                  </li>
                ))}
              </ol>
              <svg
                viewBox="0 0 1000 30"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 15H1000" stroke="#438f88" strokeWidth="1" />
                <path
                  className="flow-dash"
                  d="M0 15H1000"
                  stroke="#00b5a5"
                  strokeWidth="3"
                  strokeDasharray="16 84"
                />
              </svg>
            </div>
            <h2 className="subhead">Tools & practices</h2>
            <div className="tags">
              {area.topics.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <Link className="text-link" href="/expertise">
              Explore all engineering skills
            </Link>
          </>
        ) : (
          <ProjectGrid
            items={projects.filter(
              (p) => p.domain === domain && p.category === category,
            )}
          />
        )}
      </div>
      <Closing />
    </>
  );
}
