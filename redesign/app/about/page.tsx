import {
  Intro,
  SectionHeading,
  Closing,
  TextAction,
} from "@/components/Editorial";
import { Sculpture } from "@/components/Sculpture";
import { profile } from "@/data/profile";
import { worlds } from "@/data/domains";
export const metadata = { title: "About" };
export default function About() {
  return (
    <>
      <div className="wrap page">
        <Intro label="About Vimal" title="One mind, three disciplines." />
        <section className="about-split">
          <div>
            <h2>{profile.name}</h2>
            <p className="lead">{profile.title}</p>
            <p>{profile.location}</p>
            <p>
              I work across the mark people remember, the interface they use and
              the systems underneath it. My practice brings visual identity,
              product design and software engineering into the same
              conversation.
            </p>
            <TextAction href="/experience">Professional journey</TextAction>
          </div>
          <Sculpture />
        </section>
        <SectionHeading label="Approach" title="Three ways into a problem." />
        <div className="journey">
          {worlds.map((w) => (
            <div key={w.id} data-reveal>
              <i style={{ background: w.color }} />
              <strong>{w.verb}</strong>
              <p>{w.description}</p>
            </div>
          ))}
        </div>
      </div>
      <Closing />
    </>
  );
}
