import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { projects, casePath } from "@/data/catalog";
import { worlds, domainPath } from "@/data/domains";
import { Intro } from "@/components/Editorial";
import { Gallery } from "@/components/Gallery";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  return {
    title: p?.title,
    description: p?.description,
    openGraph: {
      title: p?.title,
      description: p?.description,
      images: p ? [{ url: p.cover.src, alt: p.cover.alt }] : [],
    },
  };
}
export default async function Case({ params }: Props) {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const w = worlds.find((d) => d.id === p.domain)!;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap page" data-project-domain={p.domain}>
      <Link className="breadcrumb" href={domainPath(w.id)}>
        <i style={{ background: w.color }} />
        {w.title}
      </Link>
      <Intro
        label={p.category.replace("-", " ")}
        title={p.title}
        description={p.description}
      />
      <div className="case-info">
        {p.role && (
          <span>
            Role <b>{p.role}</b>
          </span>
        )}
        <span>
          Collection{" "}
          <b>
            {p.gallery.length} {p.gallery.length === 1 ? "artwork" : "artworks"}
          </b>
        </span>
        {p.stack.length > 0 && (
          <span>
            Tools <b>{p.stack.join(", ")}</b>
          </span>
        )}
      </div>
      <div className="case-notes">
        {p.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>
      <Gallery art={p.gallery} title={p.title} />
      {p.links.map((l) => (
        <a className="text-link" href={l.href} key={l.href}>
          {l.label}
        </a>
      ))}
      <Link className="next-case" href={casePath(next)}>
        <span>
          <small>Next project</small>
          {next.title}
        </span>
        <ArrowRight />
      </Link>
    </article>
  );
}
