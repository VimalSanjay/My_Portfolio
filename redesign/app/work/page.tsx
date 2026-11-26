import { Intro, Closing } from "@/components/Editorial";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { projects } from "@/data/catalog";
export const metadata = { title: "Work" };
export default function Work() {
  return (
    <>
      <div className="wrap page">
        <Intro
          label="Project archive"
          title="The work."
          description="Identity marks, campaign artwork and product interfaces. Explore the archive by discipline."
        />
        <ProjectExplorer items={projects} />
      </div>
      <Closing />
    </>
  );
}
