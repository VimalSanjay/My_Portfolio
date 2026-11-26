import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { worlds, domainPath } from "@/data/domains";
import { skillGroups } from "@/data/profile";
import { DomainIcon } from "./Brand";
export function SkillGroups() {
  return (
    <div className="skill-groups">
      {worlds.map((w) => (
        <details key={w.id} className="skill-world">
          <summary>
            <span style={{ color: w.color }}>
              <DomainIcon id={w.id} />
            </span>
            <strong>{w.title}</strong>
            <Plus size={23} />
          </summary>
          <div className="skill-content">
            {skillGroups
              .filter((g) => g.domain === w.id)
              .map((g) => (
                <div key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.skills.join(" · ")}</p>
                </div>
              ))}
            <Link href={domainPath(w.id)}>
              Explore {w.title} <ArrowUpRight size={16} />
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}
