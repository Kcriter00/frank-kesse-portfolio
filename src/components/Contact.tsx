import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="card p-8 md:p-16">
          <SectionHeading label="04 / Contact" title="Have a good idea? Let’s build it." />
          <div className="flex flex-wrap gap-3">
            {profile.email && <a className="btn-secondary" href={`mailto:${profile.email}`}><Mail size={16} /> Email me</a>}
            <a className="btn-primary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn-secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
