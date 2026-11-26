import { Intro, Journey, TextAction } from "@/components/Editorial";
export const metadata = { title: "Experience" };
export default function Experience() {
  return (
    <div className="wrap page">
      <Intro
        label="Professional journey"
        title="Experience & education."
        description="Selected studio, freelance and academic work across visual design and computing."
      />
      <Journey />
      <TextAction href="/resume">Resume Centre</TextAction>
    </div>
  );
}
