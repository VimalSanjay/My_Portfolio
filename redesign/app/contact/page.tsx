import { Intro } from "@/components/Editorial";
import { contact, profile } from "@/data/profile";
import { Dots } from "@/components/Brand";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <div className="wrap page contact-page">
      <div data-connect>
        <Dots />
      </div>
      <Intro
        label="Contact"
        title="Let’s work together."
        description="Have an identity to build, an interface to rethink or a system to engineer? Tell me what you’re working on."
      />
      <div className="contact-layout">
        <div>
          <p className="eyebrow">Based in</p>
          <h2>{profile.location}</h2>
          <a className="button primary" href={contact[0].href}>
            Start a conversation <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="contact-links">
          {contact.map((c) => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer">
              {c.label}
              <ArrowUpRight size={21} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
