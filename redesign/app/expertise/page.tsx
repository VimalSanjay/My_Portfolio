import { Intro, Closing } from "@/components/Editorial";
import { SkillGroups } from "@/components/SkillGroups";
export const metadata = { title: "Expertise" };
export default function Expertise() {
  return (
    <>
      <div className="wrap page">
        <Intro
          label="Expertise"
          title="A connected skill set."
          description="Explore the methods, tools and technologies I work with across three disciplines."
        />
        <SkillGroups />
      </div>
      <Closing />
    </>
  );
}
