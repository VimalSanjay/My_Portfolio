import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { casePath, type Project } from "@/data/catalog";
import { worlds } from "@/data/domains";
export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="project-grid">
      {items.map((p) => (
        <article key={p.id}>
          <Link href={casePath(p)} className="project-link">
            <div className={"project-mount " + p.category}>
              <img
                src={p.cover.preview ?? p.cover.src}
                alt={p.cover.alt}
                width={p.cover.width}
                height={p.cover.height}
                loading="lazy"
              />
            </div>
            <div className="project-caption">
              <div>
                <small>
                  <i
                    style={{
                      background: worlds.find((w) => w.id === p.domain)?.color,
                    }}
                  />
                  {p.category === "interfaces"
                    ? "Product interface"
                    : p.category.replace("-", " ")}
                </small>
                <h3>{p.title}</h3>
              </div>
              <ArrowUpRight size={22} />
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
