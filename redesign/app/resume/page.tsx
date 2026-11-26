import { Intro } from "@/components/Editorial";
import { resumes, contact } from "@/data/profile";
import { worlds } from "@/data/domains";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Resume Centre" };
export default function Resume() {
  return (
    <div className="wrap page">
      <Intro
        label="Professional profile"
        title="Resume Centre."
        description="Choose the profile that fits your opportunity. Contact me for the current edition when a PDF is unavailable."
      />
      <div className="resume-list">
        {resumes.map((r) => (
          <div key={r.domain}>
            <i
              style={{
                background: worlds.find((w) => w.id === r.domain)?.color,
              }}
            />
            <h2>{r.title}</h2>
            {r.href ? (
              <a href={r.href} download>
                Download PDF
              </a>
            ) : (
              <a
                href={
                  contact[0].href +
                  "?text=" +
                  encodeURIComponent(
                    "Hi Vimal, could you share your " + r.title + " resume?",
                  )
                }
              >
                Request résumé <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
