import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { worlds, domainPath, techAreas } from "@/data/domains";
import { projects } from "@/data/catalog";
import { Intro, Closing } from "@/components/Editorial";
import { ProjectGrid } from "@/components/ProjectGrid";
export const dynamicParams = false;
export function generateStaticParams() {
  return worlds.map((w) => ({ domain: w.id }));
}
type Props = { params: Promise<{ domain: string }> };
export async function generateMetadata({ params }: Props) {
  const { domain } = await params;
  return { title: worlds.find((w) => w.id === domain)?.title };
}
export default async function World({ params }: Props) {
  const { domain } = await params,
    w = worlds.find((w) => w.id === domain);
  if (!w) notFound();
  return (
    <>
      <div className="wrap page">
        <Link className="breadcrumb" href="/work">
          Work archive
        </Link>
        <div style={{ borderTop: "3px solid " + w.color }}>
          <Intro
            label="Project world"
            title={w.title + "."}
            description={w.description}
          />
        </div>
        {w.id === "software-engineering" ? (
          <div className="areas">
            {w.categories.map((c) => (
              <Link key={c.slug} href={domainPath(w.id) + "/" + c.slug}>
                <div>
                  <h2>{c.name}</h2>
                  <p>{techAreas[c.slug].summary}</p>
                </div>
                <ArrowRight />
              </Link>
            ))}
          </div>
        ) : (
          <>
            {w.categories.length > 0 && (
              <div className="area-links">
                {w.categories.map((c) => (
                  <Link href={domainPath(w.id) + "/" + c.slug} key={c.slug}>
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
            <ProjectGrid items={projects.filter((p) => p.domain === domain)} />
          </>
        )}
      </div>
      <Closing />
    </>
  );
}
