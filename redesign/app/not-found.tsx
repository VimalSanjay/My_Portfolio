import { Intro, TextAction } from "@/components/Editorial";
export default function NotFound() {
  return (
    <div className="wrap page">
      <Intro label="404" title="Page not found." />
      <TextAction href="/work">Return to the project archive</TextAction>
    </div>
  );
}
